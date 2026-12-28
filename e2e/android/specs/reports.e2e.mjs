import assert from 'node:assert/strict';
import { buildValidBackupFixture } from '../lib/fixtures.mjs';
import { computeExpectedReports, formatAmount } from '../lib/helpers.mjs';

export const name = 'Category Report & Date Range filters + accordion drill-down';

export async function run(ctx) {
  const { device } = ctx;
  const deviceClock = device.getDeviceDate();
  const seedSnapshot = buildValidBackupFixture({
    now: deviceClock.date,
    tzOffsetMinutes: deviceClock.tzOffsetMinutes,
  });

  const cdp = await ctx.seedSnapshot(seedSnapshot);
  const storage = await cdp.readStorageState();
  const expected = computeExpectedReports(
    storage.snapshot.transactions,
    deviceClock.date,
    storage.snapshot.categories,
    deviceClock.tzOffsetMinutes,
  );

  await cdp.click('[data-testid="tab-reports"]');
  await cdp.waitForText('ion-title', 'Reports');

  const filters = [
    { label: 'Current month', key: 'currentMonth' },
    { label: 'Last month', key: 'lastMonth' },
    { label: 'Current year', key: 'currentYear' },
    { label: 'Last year', key: 'lastYear' },
  ];

  for (const filter of filters) {
    const expectedPeriod = expected[filter.key];
    await cdp.click(`[data-testid="report-filter-${filter.key}"]`);

    await cdp.waitFor(
      `(() => {
        const page = document.querySelector('ion-tabs ion-router-outlet > .ion-page:not(.ion-page-hidden)');
        if (!page || page.querySelector('ion-progress-bar')) return false;
        const amt = page.querySelector('[data-testid="reports-total-amount"]');
        return amt && (amt.textContent ?? '').trim() === ${JSON.stringify(expectedPeriod.totalAmount)};
      })()`,
      { timeoutMs: 10000, label: `Reports total for ${filter.label} === ${expectedPeriod.totalAmount}` },
    );

    const totalCard = await cdp.eval(`(() => {
      const page = document.querySelector('ion-tabs ion-router-outlet > .ion-page:not(.ion-page-hidden)');
      const amountEl = page?.querySelector('[data-testid="reports-total-amount"]');
      const card = amountEl?.closest('ion-card');
      const title = card?.querySelector('ion-card-title');
      const currencyEl = card?.querySelector('.currency');
      if (!card || !title || !currencyEl) return null;
      const rect = card.getBoundingClientRect();
      const titleRect = title.getBoundingClientRect();
      const amountRect = amountEl.getBoundingClientRect();
      const currencyRect = currencyEl.getBoundingClientRect();
      const style = window.getComputedStyle(card);
      return {
        visible: rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.display !== 'none',
        hasGradient: style.backgroundImage.includes('linear-gradient'),
        subtitle: (card.querySelector('ion-card-subtitle')?.textContent ?? '').trim(),
        amount: (amountEl.textContent ?? '').trim(),
        currency: (currencyEl.textContent ?? '').trim(),
        periodLabel: (card.querySelector('ion-card-content ion-chip')?.textContent ?? '').trim(),
        singleLine: amountRect.right <= currencyRect.left + 2 && Math.abs(amountRect.bottom - currencyRect.bottom) < 12,
        fitsInTitle: currencyRect.right <= titleRect.right + 1,
      };
    })()`);

    assert.ok(totalCard, `TotalAmountCard not found on ReportsPage for ${filter.label}`);
    assert.equal(totalCard.visible, true, `TotalAmountCard should be visible for ${filter.label}`);
    assert.equal(totalCard.hasGradient, true, `TotalAmountCard should render gradient background for ${filter.label}`);
    assert.equal(
      totalCard.singleLine,
      true,
      `TotalAmountCard amount and currency should stay on one line for ${filter.label}`,
    );
    assert.equal(
      totalCard.fitsInTitle,
      true,
      `TotalAmountCard amount and currency should fit within title width for ${filter.label}`,
    );
    assert.equal(
      totalCard.subtitle,
      expectedPeriod.subtitle,
      `Mismatch in TotalAmountCard subtitle for ${filter.label}`,
    );
    assert.equal(
      totalCard.amount,
      expectedPeriod.totalAmount,
      `Mismatch in TotalAmountCard amount for ${filter.label}`,
    );
    assert.equal(totalCard.currency, 'KGS', `Mismatch in TotalAmountCard currency for ${filter.label}`);
    assert.equal(
      totalCard.periodLabel,
      expectedPeriod.periodLabel,
      `Mismatch in TotalAmountCard period chip for ${filter.label}`,
    );

    const renderedGroups = await cdp.eval(`
      Array.from(document.querySelectorAll('ion-tabs ion-router-outlet > .ion-page:not(.ion-page-hidden) ion-accordion')).map((acc) => {
        const amountEl = acc.querySelector('[data-testid="report-header-amount"]');
        const valueText = (amountEl?.querySelector('[data-testid="ui-money-value"]')?.textContent ?? '').trim();
        const currencyText = (amountEl?.querySelector('[data-testid="ui-money-currency"]')?.textContent ?? '').trim();
        return {
          name: (acc.querySelector('[data-testid="report-header-title"]')?.textContent ?? '').trim(),
          amount: currencyText ? \`\${valueText} \${currencyText}\` : valueText,
        };
      })
    `);
    assert.deepEqual(
      renderedGroups,
      expectedPeriod.reports.map((r) => ({ name: r.name, amount: `${r.formattedValue} KGS` })),
      `Mismatch in category breakdown for ${filter.label}`,
    );

    if (expectedPeriod.reports.length > 0) {
      const firstReport = expectedPeriod.reports[0];
      const escapedId = `report-accordion-${firstReport.name.toLowerCase()}`.replace(/(["\\])/g, '\\$1');
      const accordionSel = `[data-testid="${escapedId}"]`;
      const isExpanded = await cdp.eval(
        `Boolean(document.querySelector(${JSON.stringify(accordionSel)})?.classList.contains('accordion-expanded'))`,
      );
      if (!isExpanded) {
        await cdp.click(`${accordionSel} [data-testid="report-header"]`);
      }
      await cdp.waitFor(
        `Boolean(document.querySelector(${JSON.stringify(`${accordionSel}.accordion-expanded div[slot="content"]`)}))`,
        { label: `accordion expansion for ${filter.label}` },
      );
      const renderedItems = await cdp.eval(`
        Array.from(document.querySelectorAll(${JSON.stringify(`${accordionSel} [data-testid="report-item"]`)})).map((item) => ({
          name: (item.querySelector('[data-testid="report-item-title"]')?.textContent ?? '').trim(),
          amount: (item.querySelector('[data-testid="report-item-amount"]')?.textContent ?? '').trim(),
        }))
      `);
      for (const tx of firstReport.transactions) {
        assert.ok(
          renderedItems.some((item) => item.name === tx.name && item.amount === formatAmount(tx.value)),
          `Expected expanded report for "${filter.label}" to include "${tx.name}" (${formatAmount(tx.value)})`,
        );
      }
    }
  }
}
