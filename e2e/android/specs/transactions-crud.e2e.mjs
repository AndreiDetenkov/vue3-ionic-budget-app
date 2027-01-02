import assert from 'node:assert/strict';
import { CATEGORY_ID_FOOD, buildSeedSnapshot } from '../lib/fixtures.mjs';
import { formatPeriodMeta, resolveClockContext } from '../lib/helpers.mjs';

export const name = 'Full Transaction CRUD, AllTransactionsModal, pull-to-refresh';

export async function run(ctx) {
  const { device } = ctx;
  const deviceClock = device.getDeviceDate();

  // Verify home skeleton loading state on fresh empty launch before seeding
  const initialCdp = ctx.cdp;
  await initialCdp.waitFor(
    `Boolean(document.querySelector('[data-testid="transactions-empty"]') && !document.querySelector('[data-testid="transactions-loading"]'))`,
    { timeoutMs: 10000, label: 'initial empty TransactionsPage state to settle' },
  );
  let homeLoadingObserved;
  try {
    await initialCdp.eval(`(() => {
      const page = document.querySelector('ion-tabs ion-router-outlet > .ion-page:not(.ion-page-hidden)');
      window.__homeLoadingObserved = null;
      window.__homeRefreshed = false;
      window.__homeLoadingObserver?.disconnect();
      if (!page) return;
      const refresher = page.querySelector('[data-testid="transactions-content"] ion-refresher');
      if (!refresher) throw new Error('Active ion-refresher not found on empty TransactionsPage');
      refresher.addEventListener('ionRefresh', () => { window.__homeRefreshed = true; }, { once: true });
      const checkLoading = () => {
        const progressBar = page.querySelector('[data-testid="header-progress-bar"]');
        const card = page.querySelector('[data-testid="total-amount-card"]');
        const amountSkeleton = page.querySelector('[data-testid="total-amount-skeleton"]');
        const listSkeleton = page.querySelector('[data-testid="transactions-loading"]');
        const emptyState = page.querySelector('[data-testid="transactions-empty"]');
        if (amountSkeleton && listSkeleton) {
          const amountRect = amountSkeleton.getBoundingClientRect();
          const listRect = listSkeleton.getBoundingClientRect();
          const snapshot = {
            hasProgressBar: Boolean(progressBar),
            cardAriaBusy: card?.getAttribute('aria-busy') ?? null,
            amountSkeletonVisible: amountRect.width > 0 && amountRect.height > 0,
            amountRect: { width: amountRect.width, height: amountRect.height },
            listSkeletonVisible: listRect.width > 0 && listRect.height > 0,
            listRect: { width: listRect.width, height: listRect.height },
            listRole: listSkeleton.getAttribute('role'),
            listAriaBusy: listSkeleton.getAttribute('aria-busy'),
            skeletonCardCount: listSkeleton.querySelectorAll('[data-testid="transactions-loading-card"]').length,
            emptyHidden: !emptyState,
          };
          window.__homeLoadingObserved = snapshot;
          if (snapshot.amountSkeletonVisible && snapshot.listSkeletonVisible) {
            window.__homeLoadingObserver?.disconnect();
          } else {
            Promise.resolve().then(checkLoading);
          }
        }
      };
      const observer = new MutationObserver(checkLoading);
      observer.observe(page, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      window.__homeLoadingObserver = observer;
    })()`);

    const initialContentBox = await initialCdp.getScreenBounds('[data-testid="transactions-content"]');
    device.swipe(
      initialContentBox.cx,
      Math.round(initialContentBox.top + initialContentBox.height * 0.3),
      initialContentBox.cx,
      Math.round(initialContentBox.top + initialContentBox.height * 0.85),
      500,
    );
    await initialCdp.waitFor('window.__homeRefreshed === true', {
      timeoutMs: 10000,
      label: 'empty home BaseRefresher ionRefresh event',
    });
    await initialCdp.waitFor(
      `(() => {
        const r = document.querySelector('[data-testid="transactions-content"] ion-refresher');
        const settled = Boolean(r && !r.classList.contains('refresher-refreshing') && !r.classList.contains('refresher-completing'));
        return settled && Boolean(document.querySelector('[data-testid="transactions-empty"]')) && !document.querySelector('[data-testid="transactions-loading"]');
      })()`,
      { timeoutMs: 10000, label: 'empty home pull-to-refresh completion' },
    );
    homeLoadingObserved = await initialCdp.eval('window.__homeLoadingObserved');
  } finally {
    await initialCdp.eval(`(() => {
      window.__homeLoadingObserver?.disconnect();
      window.__homeLoadingObserver = null;
    })()`);
  }
  assert.ok(homeLoadingObserved, 'Expected skeleton loading state on TransactionsPage during refresh when empty');
  assert.equal(homeLoadingObserved.hasProgressBar, true, 'Header progress bar should show while loading home');
  assert.equal(homeLoadingObserved.cardAriaBusy, 'true', 'TotalAmountCard should set aria-busy="true" while loading');
  assert.equal(
    homeLoadingObserved.amountSkeletonVisible,
    true,
    `Amount skeleton should be visible while loading: ${JSON.stringify(homeLoadingObserved)}`,
  );
  assert.equal(homeLoadingObserved.listSkeletonVisible, true, 'TransactionListSkeleton should be visible');
  assert.equal(homeLoadingObserved.listRole, 'status', 'TransactionListSkeleton should have role="status"');
  assert.equal(homeLoadingObserved.listAriaBusy, 'true', 'TransactionListSkeleton should set aria-busy="true"');
  assert.equal(homeLoadingObserved.skeletonCardCount, 4, 'TransactionListSkeleton should render 4 cards');
  assert.equal(homeLoadingObserved.emptyHidden, true, 'UiEmptyState should not flash while loading');

  const seedTs = deviceClock.date.toISOString();
  const olderDate = new Date(deviceClock.date);
  if (olderDate.getUTCDate() > 2) {
    olderDate.setUTCDate(olderDate.getUTCDate() - 2);
  }
  const olderTs = olderDate.toISOString();

  const cdp = await ctx.seedSnapshot(
    buildSeedSnapshot(
      [
        {
          id: 'e2e-tx-seed-persist',
          name: 'E2E Persist',
          value: 1000,
          createdAt: seedTs,
          updatedAt: seedTs,
          deletedAt: null,
          categoryId: CATEGORY_ID_FOOD,
        },
        {
          id: 'e2e-tx-seed-older',
          name: 'E2E Older',
          value: 500,
          createdAt: olderTs,
          updatedAt: olderTs,
          deletedAt: null,
          categoryId: CATEGORY_ID_FOOD,
        },
      ],
      deviceClock.date,
    ),
  );

  await cdp.waitForText('[data-testid="transaction-slide-item"] .title', 'E2E Persist');
  await cdp.waitForText('[data-testid="transactions-total-amount"]', '1 500');

  const expectedMonthMeta = formatPeriodMeta(
    'currentMonth',
    resolveClockContext(deviceClock.date, deviceClock.tzOffsetMinutes),
  );
  const txTotalCard = await cdp.eval(`(() => {
    const amountEl = document.querySelector('[data-testid="transactions-total-amount"]');
    const card = amountEl?.closest('ion-card');
    if (!card) return null;
    const rect = card.getBoundingClientRect();
    const style = window.getComputedStyle(card);
    return {
      visible: rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.display !== 'none',
      hasGradient: style.backgroundImage.includes('linear-gradient'),
      subtitle: (card.querySelector('ion-card-subtitle')?.textContent ?? '').trim(),
      amount: (amountEl.textContent ?? '').trim(),
      currency: (card.querySelector('.currency')?.textContent ?? '').trim(),
      periodLabel: (card.querySelector('[data-testid="total-amount-period"]')?.textContent ?? '').trim(),
      hasPeriodChip: Boolean(card.querySelector('ion-chip')),
    };
  })()`);
  assert.ok(txTotalCard, 'TotalAmountCard not found on TransactionsPage');
  assert.equal(txTotalCard.visible, true, 'TotalAmountCard should be visible on TransactionsPage');
  assert.equal(txTotalCard.hasGradient, true, 'TotalAmountCard should render gradient background on TransactionsPage');
  assert.equal(txTotalCard.subtitle, expectedMonthMeta.subtitle);
  assert.equal(txTotalCard.amount, '1 500');
  assert.equal(txTotalCard.currency, 'KGS');
  assert.equal(txTotalCard.periodLabel, expectedMonthMeta.periodLabel);
  assert.equal(txTotalCard.hasPeriodChip, false, 'TotalAmountCard should not render an ion-chip on TransactionsPage');

  // Validation on Add tab
  await cdp.click('[data-testid="tab-add"]');
  await cdp.waitForText('ion-title', 'New transaction');

  await cdp.clearToasts();
  await cdp.click('[data-testid="add-submit-btn"]');
  await cdp.waitForToast({ text: 'There are fields that are not filled in!', color: 'danger' });

  await cdp.clearToasts();
  await cdp.fillIonInput('[data-testid="add-amount-input"]', '500');
  await cdp.click('[data-testid="add-submit-btn"]');
  await cdp.waitForToast({ text: 'There are fields that are not filled in!', color: 'danger' });

  const afterInvalidStorage = await cdp.readStorageState();
  assert.equal(afterInvalidStorage.snapshot.transactions.length, 2);

  // Create Transaction
  await cdp.fillIonInput('[data-testid="add-amount-input"]', '1200');
  await cdp.click('[data-testid="category-card-food"]');
  await cdp.fillIonInput('[data-testid="add-name-input"]', 'E2E Coffee');
  await cdp.click('[data-testid="add-submit-btn"]');

  await cdp.waitForText('[data-testid="transaction-slide-item"] .title', 'E2E Coffee');
  await cdp.waitForText('[data-testid="transactions-total-amount"]', '2 700');

  // Swipe left-to-right -> Edit -> UpdateItemModal
  const editBox = await cdp.getScreenBounds('[data-testid="transaction-slide-item"]', 'E2E Coffee');
  device.swipe(
    editBox.left + Math.round(editBox.width * 0.15),
    editBox.cy,
    editBox.left + Math.round(editBox.width * 0.78),
    editBox.cy,
    300,
  );
  await cdp.click(
    '[data-testid="transaction-slide-item"].item-sliding-active-options-start [data-testid="transaction-edit-option"]',
  );
  await cdp.waitForModalOpen('Update transaction');

  // Verify validation disables submit on invalid amount
  await cdp.fillIonInput('[data-testid="update-amount-input"]', '0');
  await cdp.waitFor(
    `(() => {
      const btn = document.querySelector('[data-testid="update-submit-btn"]');
      return Boolean(btn && (btn.disabled || btn.hasAttribute('disabled')));
    })()`,
    { label: 'Update button disabled on zero amount' },
  );

  // Update name, amount, and category
  await cdp.fillIonInput('[data-testid="update-name-input"]', 'E2E Dinner');
  await cdp.fillIonInput('[data-testid="update-amount-input"]', '2500');
  await cdp.click('ion-modal.show-modal [data-testid="category-card-transportation"]');

  await cdp.clearToasts();
  await cdp.click('[data-testid="update-submit-btn"]');
  await cdp.waitForToast({ text: 'Successfully updated!', color: 'success' });
  await cdp.waitForModalsClosed();

  await cdp.waitForText('[data-testid="transaction-slide-item"] .title', 'E2E Dinner');
  await cdp.waitForText('[data-testid="transaction-slide-item"] .category', 'Transportation');
  await cdp.waitForText('[data-testid="transactions-total-amount"]', '4 000');

  // AllTransactionsModal: verify older transaction + swipe Edit & Remove inside modal
  await cdp.click('[data-testid="view-all-transactions-btn"]');
  await cdp.waitForModalOpen('Transaction List');
  await cdp.waitForText('[data-testid="all-transactions-modal"].show-modal .title', 'E2E Dinner');
  await cdp.waitForText('[data-testid="all-transactions-modal"].show-modal .title', 'E2E Persist');
  await cdp.waitForText('[data-testid="all-transactions-modal"].show-modal .title', 'E2E Older');

  // Swipe left-to-right -> Edit older transaction inside AllTransactionsModal
  const modalEditBox = await cdp.getScreenBounds(
    '[data-testid="all-transactions-modal"].show-modal [data-testid="transaction-slide-item"]',
    'E2E Older',
  );
  device.swipe(
    modalEditBox.left + Math.round(modalEditBox.width * 0.15),
    modalEditBox.cy,
    modalEditBox.left + Math.round(modalEditBox.width * 0.78),
    modalEditBox.cy,
    300,
  );
  await cdp.click(
    '[data-testid="all-transactions-modal"].show-modal [data-testid="transaction-slide-item"].item-sliding-active-options-start [data-testid="transaction-edit-option"]',
  );
  await cdp.waitForModalOpen('Update transaction');

  await cdp.fillIonInput('[data-testid="update-name-input"]', 'E2E Older Edited');
  await cdp.fillIonInput('[data-testid="update-amount-input"]', '800');
  await cdp.clearToasts();
  await cdp.click('[data-testid="update-submit-btn"]');
  await cdp.waitForToast({ text: 'Successfully updated!', color: 'success' });
  await cdp.waitFor(
    `document.querySelectorAll("ion-modal.show-modal").length === 1 && Boolean(document.querySelector('[data-testid="all-transactions-modal"].show-modal'))`,
    { timeoutMs: 10000, label: 'UpdateItemModal closes while AllTransactionsModal stays open' },
  );
  await cdp.waitForText('[data-testid="all-transactions-modal"].show-modal .title', 'E2E Older Edited');

  // Swipe right-to-left -> Remove older transaction inside AllTransactionsModal (Undo toast)
  const modalDeleteBox = await cdp.getScreenBounds(
    '[data-testid="all-transactions-modal"].show-modal [data-testid="transaction-slide-item"]',
    'E2E Older Edited',
  );
  await cdp.clearToasts();
  device.swipe(
    modalDeleteBox.right - Math.round(modalDeleteBox.width * 0.15),
    modalDeleteBox.cy,
    modalDeleteBox.left + Math.round(modalDeleteBox.width * 0.15),
    modalDeleteBox.cy,
    300,
  );
  await cdp.click(
    '[data-testid="all-transactions-modal"].show-modal [data-testid="transaction-slide-item"].item-sliding-active-options-end [data-testid="transaction-remove-option"]',
  );
  await cdp.waitFor(
    `!Array.from(document.querySelectorAll('[data-testid="all-transactions-modal"].show-modal [data-testid="transaction-slide-item"] .title')).some((el) => (el.textContent ?? '').trim() === 'E2E Older Edited')`,
    { label: 'E2E Older Edited optimistic removal from AllTransactionsModal' },
  );
  const hasAlertAfterModalRemove = await cdp.eval(`Boolean(document.querySelector('ion-alert'))`);
  assert.equal(hasAlertAfterModalRemove, false, 'Delete inside AllTransactionsModal must not open ion-alert');
  await cdp.waitForToast({ text: 'Transaction deleted' });
  await cdp.waitFor(`!document.querySelector('ion-toast.ds-toast-undo')`, {
    timeoutMs: 10000,
    label: 'Undo toast auto-dismiss after modal removal',
  });
  await cdp.waitFor(`Boolean(document.querySelector('[data-testid="all-transactions-modal"].show-modal'))`, {
    label: 'AllTransactionsModal remains open after removal',
  });

  let afterModalDeleteStorage;
  for (let i = 0; i < 20; i += 1) {
    afterModalDeleteStorage = await cdp.readStorageState();
    const rec = afterModalDeleteStorage.snapshot.transactions.find((t) => t.id === 'e2e-tx-seed-older');
    if (rec?.deletedAt) break;
    await new Promise((r) => setTimeout(r, 150));
  }
  const deletedOlderRecord = afterModalDeleteStorage.snapshot.transactions.find((t) => t.id === 'e2e-tx-seed-older');
  assert.ok(deletedOlderRecord, 'Removed older transaction should still exist in IndexedDB snapshot');
  assert.ok(deletedOlderRecord.deletedAt, 'Removed older transaction should have non-null deletedAt tombstone');

  await cdp.click('[data-testid="close-all-transactions-btn"]');
  await cdp.waitForModalsClosed();
  await cdp.waitForText('[data-testid="transactions-total-amount"]', '3 500');

  // Pull-to-refresh (BaseRefresher)
  await cdp.eval(`(async () => {
    window.__e2eRefreshed = false;
    const content = document.querySelector('[data-testid="transactions-content"]');
    await content?.scrollToTop?.(0);
    const refresher = document.querySelector('[data-testid="transactions-content"] ion-refresher');
    if (!refresher) throw new Error('Active ion-refresher not found');
    refresher.addEventListener('ionRefresh', () => { window.__e2eRefreshed = true; }, { once: true });
    return true;
  })()`);
  const contentBox = await cdp.getScreenBounds('[data-testid="transactions-content"]');
  device.swipe(
    contentBox.cx,
    Math.round(contentBox.top + contentBox.height * 0.3),
    contentBox.cx,
    Math.round(contentBox.top + contentBox.height * 0.85),
    500,
  );
  await cdp.waitFor('window.__e2eRefreshed === true', {
    timeoutMs: 10000,
    label: 'BaseRefresher ionRefresh event',
  });
  await cdp.waitFor(
    `(() => {
      const r = document.querySelector('[data-testid="transactions-content"] ion-refresher');
      return Boolean(r && !r.classList.contains('refresher-refreshing') && !r.classList.contains('refresher-completing'));
    })()`,
    { timeoutMs: 10000, label: 'BaseRefresher completion' },
  );
  await cdp.waitForText('[data-testid="transactions-total-amount"]', '3 500');

  // Swipe right-to-left -> Remove -> Undo restores transaction with no tombstone
  const undoDeleteBox = await cdp.getScreenBounds('[data-testid="transaction-slide-item"]', 'E2E Dinner');
  await cdp.clearToasts();
  device.swipe(
    undoDeleteBox.right - Math.round(undoDeleteBox.width * 0.15),
    undoDeleteBox.cy,
    undoDeleteBox.left + Math.round(undoDeleteBox.width * 0.15),
    undoDeleteBox.cy,
    300,
  );
  await cdp.click(
    '[data-testid="transaction-slide-item"].item-sliding-active-options-end [data-testid="transaction-remove-option"]',
  );
  const hasAlertOnRemove = await cdp.eval(`Boolean(document.querySelector('ion-alert'))`);
  assert.equal(hasAlertOnRemove, false, 'Delete on main list must not open ion-alert');

  await cdp.waitFor(
    `!Array.from(document.querySelectorAll('[data-testid="transaction-slide-item"] .title')).some((el) => (el.textContent ?? '').trim() === 'E2E Dinner')`,
    { label: 'E2E Dinner optimistic removal before undo' },
  );
  await cdp.waitForText('[data-testid="transactions-total-amount"]', '1 000');

  const undoToastInfo = await cdp.waitFor(
    `(() => {
      const toast = document.querySelector('ion-toast.ds-toast-undo');
      if (!toast?.shadowRoot) return null;
      const btn = toast.shadowRoot.querySelector('[data-testid="toast-undo-btn"], .toast-button-cancel');
      if (!btn) return null;
      const rect = btn.getBoundingClientRect();
      const msg = (toast.shadowRoot.querySelector('.toast-message')?.textContent ?? toast.message ?? '').trim();
      if (rect.width <= 0 || rect.height <= 0) return null;
      return { message: msg, buttonHeight: rect.height, buttonText: (btn.textContent ?? '').trim() };
    })()`,
    { timeoutMs: 5000, label: 'Undo toast and button metrics' },
  );
  assert.ok(undoToastInfo.message.includes('Transaction deleted'), 'Undo toast message mismatch');
  assert.equal(undoToastInfo.buttonText, 'Undo', 'Undo toast button label mismatch');
  assert.ok(
    undoToastInfo.buttonHeight >= 44,
    `Expected Undo button height >= 44px, got ${undoToastInfo.buttonHeight}px`,
  );

  await cdp.eval(`(() => {
    const toast = document.querySelector('ion-toast.ds-toast-undo');
    const btn = toast?.shadowRoot?.querySelector('[data-testid="toast-undo-btn"], .toast-button-cancel');
    if (!btn) throw new Error('Undo button not found');
    btn.click();
    return true;
  })()`);

  await cdp.waitForText('[data-testid="transaction-slide-item"] .title', 'E2E Dinner');
  await cdp.waitForText('[data-testid="transactions-total-amount"]', '3 500');
  await cdp.waitFor(`!document.querySelector('ion-toast.ds-toast-undo')`, {
    timeoutMs: 5000,
    label: 'Undo toast dismissal after Undo click',
  });

  const afterUndoStorage = await cdp.readStorageState();
  const restoredRecord = afterUndoStorage.snapshot.transactions.find((t) => t.name === 'E2E Dinner');
  assert.ok(restoredRecord, 'Undone transaction should still exist in IndexedDB snapshot');
  assert.equal(restoredRecord.deletedAt, null, 'Undone transaction must not have a deletedAt tombstone');

  // Swipe right-to-left -> Remove -> wait for toast auto-dismiss -> Tombstone in IDB
  const deleteBox = await cdp.getScreenBounds('[data-testid="transaction-slide-item"]', 'E2E Dinner');
  await cdp.clearToasts();
  device.swipe(
    deleteBox.right - Math.round(deleteBox.width * 0.15),
    deleteBox.cy,
    deleteBox.left + Math.round(deleteBox.width * 0.15),
    deleteBox.cy,
    300,
  );
  await cdp.click(
    '[data-testid="transaction-slide-item"].item-sliding-active-options-end [data-testid="transaction-remove-option"]',
  );

  await cdp.waitFor(
    `!Array.from(document.querySelectorAll('[data-testid="transaction-slide-item"] .title')).some((el) => (el.textContent ?? '').trim() === 'E2E Dinner')`,
    { label: 'E2E Dinner removal from list' },
  );
  await cdp.waitForText('[data-testid="transactions-total-amount"]', '1 000');
  await cdp.waitForToast({ text: 'Transaction deleted' });
  await cdp.waitFor(`!document.querySelector('ion-toast.ds-toast-undo')`, {
    timeoutMs: 10000,
    label: 'Undo toast auto-dismiss after final delete',
  });

  let afterDeleteStorage;
  for (let i = 0; i < 20; i += 1) {
    afterDeleteStorage = await cdp.readStorageState();
    const rec = afterDeleteStorage.snapshot.transactions.find((t) => t.name === 'E2E Dinner');
    if (rec?.deletedAt) break;
    await new Promise((r) => setTimeout(r, 150));
  }
  const deletedRecord = afterDeleteStorage.snapshot.transactions.find((t) => t.name === 'E2E Dinner');
  assert.ok(deletedRecord, 'Deleted transaction should still exist in IndexedDB snapshot');
  assert.ok(deletedRecord.deletedAt, 'Deleted transaction should have non-null deletedAt tombstone');
}
