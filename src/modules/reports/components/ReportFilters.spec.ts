import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createInMemoryStorage, setStorage, type Category } from '@/core/storage';
import { useReportStore } from '@/modules/reports';
import ReportFilters from './ReportFilters.vue';

const foodCategory: Category = { id: 'cat-food', title: 'Food', icon: 'food' };

describe('ReportFilters.vue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-15T12:00:00.000Z'));
    setActivePinia(createPinia());
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders all 4 period buttons with aria-pressed and "Current month" active by default without fetching on mount', () => {
    const getTransactionsByRangeSpy = vi.fn().mockResolvedValue([]);
    setStorage({
      ...createInMemoryStorage(),
      getTransactionsByRange: getTransactionsByRangeSpy,
    });

    const wrapper = mount(ReportFilters);
    const buttons = wrapper.findAll('button');

    expect(buttons).toHaveLength(4);
    expect(buttons.map((btn) => btn.text())).toEqual(['Last year', 'Current year', 'Last month', 'Current month']);
    expect(buttons.map((btn) => btn.attributes('data-testid'))).toEqual([
      'report-filter-lastYear',
      'report-filter-currentYear',
      'report-filter-lastMonth',
      'report-filter-currentMonth',
    ]);
    expect(buttons.map((btn) => btn.attributes('aria-pressed'))).toEqual(['false', 'false', 'false', 'true']);
    expect(getTransactionsByRangeSpy).not.toHaveBeenCalled();
  });

  it('updates selectedPeriod, aria-pressed state, and Category Reports when a period button is clicked', async () => {
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
        transactions: [
          {
            id: 'tx-last-month',
            name: 'September Grocery',
            value: 900,
            createdAt: '2026-09-15T12:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
          {
            id: 'tx-last-year',
            name: '2025 Feast',
            value: 2500,
            createdAt: '2025-05-10T12:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
        ],
      }),
    );

    const reportStore = useReportStore();
    const wrapper = mount(ReportFilters);
    const buttons = wrapper.findAll('button');

    // Click "Last month"
    await wrapper.find('[data-testid="report-filter-lastMonth"]').trigger('click');
    await flushPromises();

    expect(reportStore.selectedPeriod).toBe('lastMonth');
    expect(reportStore.totalAmount).toBe('900');
    expect(buttons.map((btn) => btn.attributes('aria-pressed'))).toEqual(['false', 'false', 'true', 'false']);

    // Click "Last year"
    await wrapper.find('[data-testid="report-filter-lastYear"]').trigger('click');
    await flushPromises();

    expect(reportStore.selectedPeriod).toBe('lastYear');
    expect(reportStore.totalAmount).toBe('2 500');
    expect(buttons.map((btn) => btn.attributes('aria-pressed'))).toEqual(['true', 'false', 'false', 'false']);
  });
});
