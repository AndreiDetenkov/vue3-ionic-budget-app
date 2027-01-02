import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createInMemoryStorage, setStorage, type Category, type DateRange, type Transaction } from '@/core/storage';
import TotalAmountCard from '@/core/components/TotalAmountCard.vue';
import UiCategoryAvatar from '@/core/components/ui/UiCategoryAvatar.vue';
import UiEmptyState from '@/core/components/ui/UiEmptyState.vue';
import UiMoney from '@/core/components/ui/UiMoney.vue';
import { useReportStore } from '@/modules/reports';
import ReportsPage from './ReportsPage.vue';

let ionViewWillEnterCallback: (() => void) | undefined;

vi.mock('@ionic/vue', async () => {
  const actual = await vi.importActual<typeof import('@ionic/vue')>('@ionic/vue');
  return {
    ...actual,
    onIonViewWillEnter: vi.fn((cb: () => void) => {
      ionViewWillEnterCallback = cb;
    }),
  };
});

const foodCategory: Category = { id: 'cat-food', title: 'Food', icon: 'food' };

describe('ReportsPage.vue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-15T12:00:00.000Z'));
    setActivePinia(createPinia());
    ionViewWillEnterCallback = undefined;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('refreshes Category Reports and totalAmount on onIonViewWillEnter when entering or returning to the Reports tab', async () => {
    const storage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [
        {
          id: 'tx-1',
          name: 'Coffee',
          value: 250,
          createdAt: '2026-10-10T10:00:00.000Z',
          categoryId: foodCategory.id,
          category: foodCategory,
        },
      ],
    });
    setStorage(storage);

    const reportStore = useReportStore();
    const wrapper = mount(ReportsPage, {
      global: {
        stubs: {
          ReportList: true,
        },
      },
    });

    expect(ionViewWillEnterCallback).toBeTypeOf('function');

    // Initial tab entry
    ionViewWillEnterCallback?.();
    await flushPromises();

    expect(reportStore.totalAmount).toBe('250');
    expect(wrapper.find('[data-testid="reports-total-amount"]').text()).toBe('250');

    // Simulate creating a transaction on another tab, then returning to Reports tab
    await storage.createTransaction({
      name: 'Groceries',
      value: 1250,
      categoryId: foodCategory.id,
    });

    ionViewWillEnterCallback?.();
    await flushPromises();

    expect(reportStore.totalAmount).toBe('1 500');
    expect(wrapper.find('[data-testid="reports-total-amount"]').text()).toBe('1 500');
  });

  it('renders shared TotalAmountCard and updates subtitle and period label when switching report periods', async () => {
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
        transactions: [
          {
            id: 'tx-cur-month',
            name: 'Coffee',
            value: 300,
            createdAt: '2026-10-10T10:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
          {
            id: 'tx-last-month',
            name: 'Lunch',
            value: 700,
            createdAt: '2026-09-12T10:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
          {
            id: 'tx-last-year',
            name: 'Flight',
            value: 5000,
            createdAt: '2025-05-10T10:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
        ],
      }),
    );

    const wrapper = mount(ReportsPage, {
      global: {
        stubs: {
          ReportList: true,
        },
      },
    });

    ionViewWillEnterCallback?.();
    await flushPromises();

    const card = wrapper.findComponent(TotalAmountCard);
    expect(card.exists()).toBe(true);
    expect(card.find('[data-testid="total-amount-subtitle"]').text()).toBe('monthly spending');
    expect(card.find('[data-testid="total-amount-period"]').text()).toBe('October 2026');
    expect(card.find('[data-testid="reports-total-amount"]').text()).toBe('300');

    await wrapper.find('[data-testid="report-filter-lastMonth"]').trigger('click');
    await flushPromises();
    expect(card.find('[data-testid="total-amount-subtitle"]').text()).toBe('monthly spending');
    expect(card.find('[data-testid="total-amount-period"]').text()).toBe('September 2026');
    expect(card.find('[data-testid="reports-total-amount"]').text()).toBe('700');

    await wrapper.find('[data-testid="report-filter-currentYear"]').trigger('click');
    await flushPromises();
    expect(card.find('[data-testid="total-amount-subtitle"]').text()).toBe('yearly spending');
    expect(card.find('[data-testid="total-amount-period"]').text()).toBe('2026');
    expect(card.find('[data-testid="reports-total-amount"]').text()).toBe('1 000');

    await wrapper.find('[data-testid="report-filter-lastYear"]').trigger('click');
    await flushPromises();
    expect(card.find('[data-testid="total-amount-subtitle"]').text()).toBe('yearly spending');
    expect(card.find('[data-testid="total-amount-period"]').text()).toBe('2025');
    expect(card.find('[data-testid="reports-total-amount"]').text()).toBe('5 000');
  });

  it('renders sorted category breakdown with avatar, share percentage, progress bar, and empty state when period has no expenses', async () => {
    const sportCategory: Category = { id: 'cat-sport', title: 'Sport', icon: 'sport' };
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory, sportCategory],
        transactions: [
          {
            id: 'tx-sport',
            name: 'Gym',
            value: 250,
            createdAt: '2026-10-12T10:00:00.000Z',
            categoryId: sportCategory.id,
            category: sportCategory,
          },
          {
            id: 'tx-food',
            name: 'Groceries',
            value: 750,
            createdAt: '2026-10-10T10:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
        ],
      }),
    );

    const wrapper = mount(ReportsPage);
    ionViewWillEnterCallback?.();
    await flushPromises();

    const accordions = wrapper.findAll('ion-accordion');
    expect(accordions).toHaveLength(2);
    expect(accordions.map((a) => a.attributes('data-testid'))).toEqual([
      'report-accordion-food',
      'report-accordion-sport',
    ]);

    const foodHeader = accordions[0].find('[data-testid="report-header"]');
    expect(foodHeader.findComponent(UiCategoryAvatar).props('size')).toBe('sm');
    expect(foodHeader.find('[data-testid="report-header-title"]').text()).toBe('Food');
    expect(foodHeader.find('[data-testid="report-header-amount"] [data-testid="ui-money-value"]').text()).toBe('750');
    expect(foodHeader.find('[data-testid="report-header-amount"] [data-testid="ui-money-currency"]').text()).toBe(
      'KGS',
    );
    expect(foodHeader.find('[data-testid="report-header-share"]').text()).toBe('75%');
    expect(foodHeader.find('[data-testid="report-header-progress"]').attributes('aria-valuenow')).toBe('75');

    const foodItem = accordions[0].find('[data-testid="report-item"]');
    expect(foodItem.find('[data-testid="report-item-title"]').text()).toBe('Groceries');
    expect(foodItem.findComponent(UiMoney).props('currency')).toBe(false);
    expect(foodItem.find('[data-testid="report-item-amount"]').text().trim()).toBe('750');

    // Switch to a period with no transactions -> UiEmptyState
    await wrapper.find('[data-testid="report-filter-lastYear"]').trigger('click');
    await flushPromises();

    expect(wrapper.findAll('ion-accordion')).toHaveLength(0);
    expect(wrapper.findComponent(UiEmptyState).exists()).toBe(true);
  });

  it('shows loading skeletons in TotalAmountCard and ReportList during initial fetch and period switch without flashing empty state', async () => {
    const baseStorage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [
        {
          id: 'tx-cur-month',
          name: 'Coffee',
          value: 450,
          createdAt: '2026-10-10T10:00:00.000Z',
          categoryId: foodCategory.id,
          category: foodCategory,
        },
      ],
    });

    const pendingResolvers: Array<() => void> = [];
    setStorage({
      ...baseStorage,
      getTransactionsByRange: vi.fn((range: DateRange) => {
        return new Promise<Transaction[]>((resolve) => {
          pendingResolvers.push(async () => {
            resolve(await baseStorage.getTransactionsByRange(range));
          });
        });
      }),
    });

    const wrapper = mount(ReportsPage);

    // 1. Initial load: loading skeletons visible, empty state NOT flashed
    ionViewWillEnterCallback?.();
    await wrapper.vm.$nextTick();

    expect(wrapper.find('[data-testid="header-progress-bar"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="reports-total-amount"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="reports-loading"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="reports-loading"]').attributes('role')).toBe('status');
    expect(wrapper.find('[data-testid="reports-loading"]').attributes('aria-busy')).toBe('true');
    expect(wrapper.find('[data-testid="reports-loading"]').attributes('aria-label')).toBe('Loading reports');
    expect(wrapper.findAll('[data-testid="reports-loading-card"]')).toHaveLength(3);
    expect(wrapper.find('[data-testid="reports-empty"]').exists()).toBe(false);

    // Resolve initial load
    pendingResolvers.shift()?.();
    await flushPromises();

    expect(wrapper.find('[data-testid="header-progress-bar"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="reports-loading"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="reports-total-amount"]').text()).toBe('450');
    expect(wrapper.findAll('[data-testid^="report-accordion-"]')).toHaveLength(1);

    // 2. Switch period while a fetch is pending: filters remain interactive and latest period wins
    await wrapper.find('[data-testid="report-filter-currentYear"]').trigger('click');
    await wrapper.find('[data-testid="report-filter-lastYear"]').trigger('click');

    expect(wrapper.find('[data-testid="header-progress-bar"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="reports-total-amount"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="reports-loading"]').exists()).toBe(true);
    expect(wrapper.findAll('[data-testid^="report-accordion-"]')).toHaveLength(0);
    expect(wrapper.find('[data-testid="reports-empty"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="total-amount-period"]').text()).toBe('2025');

    // Resolve stale first request (currentYear) -> loading must stay active
    pendingResolvers.shift()?.();
    await flushPromises();

    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="reports-loading"]').exists()).toBe(true);

    // Resolve latest request (lastYear, no expenses -> empty state)
    pendingResolvers.shift()?.();
    await flushPromises();

    expect(wrapper.find('[data-testid="header-progress-bar"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="reports-loading"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="reports-total-amount"]').text()).toBe('0');
    expect(wrapper.find('[data-testid="reports-empty"]').exists()).toBe(true);
  });
});
