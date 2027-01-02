import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import {
  createInMemoryStorage,
  setFirebaseCloud,
  setStorage,
  type Category,
  type DateRange,
  type FirebaseCloudController,
  type Transaction,
} from '@/core/storage';
import { formatDate } from '@/core/utils/dates';
import AllTransactionsModal from '@/modules/transactions/components/AllTransactionsModal.vue';
import BackupModal from '@/core/components/BackupModal.vue';
import BaseRefresher from '@/core/components/BaseRefresher.vue';
import TotalAmountCard from '@/core/components/TotalAmountCard.vue';
import TransactionList from '@/modules/transactions/components/TransactionList.vue';
import { useCategoryStore } from '@/modules/categories';
import { useReportStore } from '@/modules/reports';
import { useTransactionStore } from '@/modules/transactions';
import TransactionsPage from './TransactionsPage.vue';

let ionViewWillEnterCallback: (() => void) | undefined;
const routerPushMock = vi.fn();

vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: routerPushMock,
  }),
}));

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

const IonModalStub = {
  name: 'IonModal',
  props: ['isOpen'],
  emits: ['didDismiss'],
  template: '<div class="ion-modal-stub" :data-is-open="String(Boolean(isOpen))"><slot v-if="isOpen" /></div>',
};

const createStubCloudController = (): FirebaseCloudController => ({
  getCurrentUser: () => null,
  subscribeAuthState: (listener) => {
    listener(null);
    return vi.fn();
  },
  signInWithGoogle: vi.fn().mockResolvedValue(null),
  signOut: vi.fn().mockResolvedValue(undefined),
  syncNow: vi.fn().mockResolvedValue({
    pulledCategories: 0,
    pulledTransactions: 0,
    pushedCategories: 0,
    pushedTransactions: 0,
  }),
  isSyncEnabled: () => false,
  resetCursors: vi.fn(),
});

describe('TransactionsPage.vue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-15T12:00:00.000Z'));
    setActivePinia(createPinia());
    ionViewWillEnterCallback = undefined;
    routerPushMock.mockReset();
    setFirebaseCloud(createStubCloudController());
  });

  afterEach(() => {
    setFirebaseCloud(null);
    vi.useRealTimers();
  });

  it('formats current date when date parameter is omitted in formatDate', () => {
    expect(formatDate(undefined, 'MMMM YYYY')).toBe('October 2026');
    expect(formatDate()).toBe('15.10.2026');
    expect(formatDate('2026-10-14T15:00:00.000Z', 'DD.MM.YYYY dddd')).toBe('14.10.2026 Wednesday');
  });

  it('renders inline empty state when there are no Transactions for the current month', async () => {
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
        transactions: [],
      }),
    );

    const wrapper = mount(TransactionsPage, {
      global: {
        stubs: {
          IonModal: IonModalStub,
        },
      },
    });

    ionViewWillEnterCallback?.();
    await flushPromises();

    const emptyState = wrapper.find('[data-testid="transactions-empty"]');
    expect(emptyState.exists()).toBe(true);
    expect(emptyState.text()).toContain('No expenses yet');
    expect(wrapper.findComponent(TotalAmountCard).exists()).toBe(false);
    expect(wrapper.findComponent(TransactionList).exists()).toBe(false);

    await emptyState.find('ion-button').trigger('click');
    expect(routerPushMock).toHaveBeenCalledWith('/tabs/add');
  });

  it('loads Transactions on onIonViewWillEnter, renders TotalAmountCard and TransactionList, and opens AllTransactionsModal directly from TransactionList', async () => {
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
        transactions: [
          {
            id: 'tx-today',
            name: 'Coffee',
            value: 250,
            createdAt: '2026-10-15T10:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
          {
            id: 'tx-yesterday',
            name: 'Groceries',
            value: 1250,
            createdAt: '2026-10-14T15:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
          {
            id: 'tx-earlier-in-month',
            name: 'Bakery',
            value: 500,
            createdAt: '2026-10-05T09:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
        ],
      }),
    );

    const wrapper = mount(TransactionsPage, {
      global: {
        stubs: {
          IonModal: IonModalStub,
        },
      },
    });

    ionViewWillEnterCallback?.();
    await flushPromises();

    expect(wrapper.find('[data-testid="transactions-empty"]').exists()).toBe(false);

    const totalAmount = wrapper.findComponent(TotalAmountCard);
    expect(totalAmount.exists()).toBe(true);
    expect(totalAmount.find('[data-testid="transactions-total-amount"]').text()).toBe('2 000');
    expect(totalAmount.text()).toContain('October 2026');

    const transactionList = wrapper.findComponent(TransactionList);
    expect(transactionList.exists()).toBe(true);
    expect(transactionList.text()).toContain('Today');
    expect(transactionList.text()).toContain('Coffee');
    expect(transactionList.text()).toContain('Yesterday');
    expect(transactionList.text()).toContain('Groceries');
    expect(transactionList.text()).not.toContain('KGS');

    // AllTransactionsModal is owned by TransactionList, not passed props from TransactionsPage
    const modal = transactionList.findComponent(AllTransactionsModal);
    expect(modal.exists()).toBe(true);
    expect(modal.props('modelValue')).toBe(false);

    // Click "View All" button inside TransactionList
    const viewAllBtn = transactionList.find('[data-testid="view-all-transactions-btn"]');
    await viewAllBtn.trigger('click');
    await flushPromises();

    expect(modal.props('modelValue')).toBe(true);
    expect(modal.text()).toContain('Today');
    expect(modal.text()).toContain('Yesterday');
    expect(modal.text()).toContain('Mon, 5 Oct');
    expect(modal.text()).toContain('Bakery');
    expect(modal.text()).not.toContain('KGS');

    // Close modal via Close button inside AllTransactionsModal
    const closeBtn = modal.find('[data-testid="close-all-transactions-btn"]');
    await closeBtn.trigger('click');
    await flushPromises();

    expect(modal.props('modelValue')).toBe(false);
  });

  it('opens BackupModal when clicking the header backup button', async () => {
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
        transactions: [],
      }),
    );

    const wrapper = mount(TransactionsPage, {
      global: {
        stubs: {
          IonModal: IonModalStub,
        },
      },
    });

    ionViewWillEnterCallback?.();
    await flushPromises();

    const backupModal = wrapper.findComponent(BackupModal);
    expect(backupModal.exists()).toBe(true);
    expect(backupModal.props('modelValue')).toBe(false);

    const backupButton = wrapper.find('[aria-label="Backup and sync"]');
    expect(backupButton.exists()).toBe(true);

    await backupButton.trigger('click');
    await flushPromises();

    expect(backupModal.props('modelValue')).toBe(true);
    expect(backupModal.text()).toContain('Backup & Sync');

    const clothesCategory: Category = { id: 'cat-clothes', title: 'Clothes', icon: 'clothes' };
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory, clothesCategory],
        transactions: [
          {
            id: 'tx-restored',
            name: 'Restored Jacket',
            value: 3200,
            createdAt: '2026-10-15T10:00:00.000Z',
            categoryId: clothesCategory.id,
            category: clothesCategory,
          },
        ],
      }),
    );

    const onRestored = backupModal.props('onRestored') as (() => Promise<void>) | undefined;
    await onRestored?.();
    await flushPromises();

    const categoryStore = useCategoryStore();
    const transactionStore = useTransactionStore();
    expect(categoryStore.categories).toHaveLength(2);
    expect(transactionStore.transactions.map((t) => t.name)).toEqual(['Restored Jacket']);
  });

  it('syncs with Firebase on pull-to-refresh when signed in, updates all stores, and reloads local data on sync failure', async () => {
    const cloud = createStubCloudController();
    cloud.isSyncEnabled = () => true;
    const syncNowMock = vi.mocked(cloud.syncNow);
    setFirebaseCloud(cloud);

    const travelCategory: Category = { id: 'cat-travel', title: 'Travel', icon: 'travel' };
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
        transactions: [
          {
            id: 'tx-1',
            name: 'Lunch',
            value: 300,
            createdAt: '2026-10-15T10:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
        ],
      }),
    );

    const wrapper = mount(TransactionsPage, {
      global: {
        stubs: {
          IonModal: IonModalStub,
        },
      },
    });

    // Mutate storage inside syncNowMock to prove sync runs before store reloads
    syncNowMock.mockImplementationOnce(async () => {
      setStorage(
        createInMemoryStorage({
          categories: [foodCategory, travelCategory],
          transactions: [
            {
              id: 'tx-2',
              name: 'Remote Taxi',
              value: 600,
              createdAt: '2026-10-15T11:00:00.000Z',
              categoryId: travelCategory.id,
              category: travelCategory,
            },
          ],
        }),
      );
      return { pulledCategories: 1, pulledTransactions: 1, pushedCategories: 0, pushedTransactions: 0 };
    });

    const refresher = wrapper.findComponent(BaseRefresher);
    const completeMock = vi.fn();
    await refresher.find('ion-refresher').trigger('ionRefresh', { detail: { complete: completeMock } });
    await flushPromises();

    expect(syncNowMock).toHaveBeenCalledTimes(1);
    expect(completeMock).toHaveBeenCalledTimes(1);
    expect(useCategoryStore().categories).toHaveLength(2);
    expect(useTransactionStore().transactions.map((t) => t.name)).toEqual(['Remote Taxi']);
    expect(useReportStore().reportList.map((r) => r.name)).toEqual(['Travel']);

    // Offline error during pull-to-refresh still reloads updated local data and completes refresher
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
        transactions: [
          {
            id: 'tx-3',
            name: 'Dinner',
            value: 850,
            createdAt: '2026-10-15T18:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
        ],
      }),
    );
    syncNowMock.mockRejectedValueOnce(new Error('network error'));
    await refresher.find('ion-refresher').trigger('ionRefresh', { detail: { complete: completeMock } });
    await flushPromises();

    expect(syncNowMock).toHaveBeenCalledTimes(2);
    expect(completeMock).toHaveBeenCalledTimes(2);
    expect(useCategoryStore().categories).toHaveLength(1);
    expect(useTransactionStore().transactions.map((t) => t.name)).toEqual(['Dinner']);
    expect(useReportStore().reportList.map((r) => r.name)).toEqual(['Food']);
  });

  it('skips cloud sync on pull-to-refresh when signed out and still reloads local stores', async () => {
    const cloud = createStubCloudController();
    const syncNowMock = vi.mocked(cloud.syncNow);
    setFirebaseCloud(cloud);

    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
        transactions: [
          {
            id: 'tx-local',
            name: 'Local Bread',
            value: 120,
            createdAt: '2026-10-15T09:00:00.000Z',
            categoryId: foodCategory.id,
            category: foodCategory,
          },
        ],
      }),
    );

    const wrapper = mount(TransactionsPage, {
      global: {
        stubs: {
          IonModal: IonModalStub,
        },
      },
    });

    const refresher = wrapper.findComponent(BaseRefresher);
    const completeMock = vi.fn();
    await refresher.find('ion-refresher').trigger('ionRefresh', { detail: { complete: completeMock } });
    await flushPromises();

    expect(syncNowMock).not.toHaveBeenCalled();
    expect(completeMock).toHaveBeenCalledTimes(1);
    expect(useCategoryStore().categories).toHaveLength(1);
    expect(useTransactionStore().transactions.map((t) => t.name)).toEqual(['Local Bread']);
    expect(useReportStore().reportList.map((r) => r.name)).toEqual(['Food']);
  });

  it('shows loading skeletons on initial load without flashing UiEmptyState and switches to empty state when resolved empty', async () => {
    const baseStorage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [],
    });

    let resolveFetch!: () => void;
    setStorage({
      ...baseStorage,
      getTransactionsByRange: vi.fn(
        (range: DateRange) =>
          new Promise<Transaction[]>((resolve) => {
            resolveFetch = async () => resolve(await baseStorage.getTransactionsByRange(range));
          }),
      ),
    });

    const wrapper = mount(TransactionsPage, {
      global: {
        stubs: {
          IonModal: IonModalStub,
        },
      },
    });

    ionViewWillEnterCallback?.();
    await wrapper.vm.$nextTick();

    expect(wrapper.find('[data-testid="header-progress-bar"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="transactions-total-amount"]').exists()).toBe(false);
    const skeleton = wrapper.find('[data-testid="transactions-loading"]');
    expect(skeleton.exists()).toBe(true);
    expect(skeleton.attributes('role')).toBe('status');
    expect(skeleton.attributes('aria-busy')).toBe('true');
    expect(wrapper.findAll('[data-testid="transactions-loading-card"]')).toHaveLength(4);
    expect(wrapper.find('[data-testid="transactions-empty"]').exists()).toBe(false);

    resolveFetch();
    await flushPromises();

    expect(wrapper.find('[data-testid="header-progress-bar"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="transactions-loading"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="transactions-empty"]').exists()).toBe(true);
  });

  it('shows TotalAmountCard skeleton while keeping TransactionList visible during refresh when transactions exist', async () => {
    const baseStorage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [
        {
          id: 'tx-1',
          name: 'Coffee',
          value: 250,
          createdAt: '2026-10-15T10:00:00.000Z',
          categoryId: foodCategory.id,
          category: foodCategory,
        },
      ],
    });

    const pendingResolvers: Array<() => void> = [];
    let shouldDefer = false;
    setStorage({
      ...baseStorage,
      getTransactionsByRange: vi.fn((range: DateRange) => {
        if (!shouldDefer) {
          return baseStorage.getTransactionsByRange(range);
        }
        return new Promise<Transaction[]>((resolve) => {
          pendingResolvers.push(async () => resolve(await baseStorage.getTransactionsByRange(range)));
        });
      }),
    });

    const wrapper = mount(TransactionsPage, {
      global: {
        stubs: {
          IonModal: IonModalStub,
        },
      },
    });

    ionViewWillEnterCallback?.();
    await flushPromises();

    expect(wrapper.find('[data-testid="transactions-total-amount"]').text()).toBe('250');
    expect(wrapper.findComponent(TransactionList).exists()).toBe(true);

    shouldDefer = true;
    const refresher = wrapper.findComponent(BaseRefresher);
    const completeMock = vi.fn();
    await refresher.find('ion-refresher').trigger('ionRefresh', { detail: { complete: completeMock } });
    await wrapper.vm.$nextTick();

    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="transactions-loading"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="transactions-empty"]').exists()).toBe(false);
    expect(wrapper.findComponent(TransactionList).exists()).toBe(true);

    pendingResolvers.splice(0).forEach((resolve) => resolve());
    await flushPromises();

    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="transactions-total-amount"]').text()).toBe('250');
    expect(completeMock).toHaveBeenCalledTimes(1);
  });
});
