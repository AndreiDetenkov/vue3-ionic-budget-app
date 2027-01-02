import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mount, flushPromises } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { modalController } from '@ionic/vue';
import { createInMemoryStorage, setStorage, type Category, type Transaction } from '@/core/storage';
import { useTransactionStore } from '@/modules/transactions';
import SlideListItem from './SlideListItem.vue';
import UpdateItemModal from './UpdateItemModal.vue';

const showErrorToastMock = vi.fn();
const showUndoToastMock = vi.fn();

vi.mock('@/core/composables/useToast', () => ({
  useToast: () => ({
    showErrorToast: showErrorToastMock,
    showSuccessToast: vi.fn(),
    showUndoToast: showUndoToastMock,
  }),
}));

const foodCategory: Category = { id: 'cat-food', title: 'Food', icon: 'food' };

const sampleTransaction: Transaction = {
  id: 'tx-100',
  name: 'Grocery run',
  value: 85,
  createdAt: '2026-03-05T10:00:00Z',
  categoryId: foodCategory.id,
  category: foodCategory,
};

function createUndoToastHandle() {
  let resolveDismiss!: (detail: { role?: string }) => void;
  const dismissPromise = new Promise<{ role?: string }>((resolve) => {
    resolveDismiss = resolve;
  });
  const onDidDismiss = vi.fn(() => dismissPromise);
  showUndoToastMock.mockResolvedValueOnce({ onDidDismiss });
  return { resolveDismiss, onDidDismiss };
}

describe('SlideListItem.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();

    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
        transactions: [sampleTransaction],
      }),
    );
  });

  it('opens UpdateItemModal with transaction prop via modalController when edit option is clicked', async () => {
    const presentMock = vi.fn().mockResolvedValue(undefined);
    const createModalSpy = vi.spyOn(modalController, 'create').mockResolvedValue({
      present: presentMock,
    } as any);

    const wrapper = mount(SlideListItem, {
      props: {
        transaction: sampleTransaction,
      },
      global: {
        stubs: {
          TransactionListItem: true,
        },
      },
    });

    await wrapper.find('[data-testid="transaction-edit-option"]').trigger('click');
    await flushPromises();

    expect(createModalSpy).toHaveBeenCalledWith({
      component: UpdateItemModal,
      componentProps: {
        transaction: sampleTransaction,
      },
    });
    expect(presentMock).toHaveBeenCalled();
  });

  it('stages removal immediately, shows undo toast, and commits removal when toast times out', async () => {
    const toastHandle = createUndoToastHandle();
    const store = useTransactionStore();
    const stageSpy = vi.spyOn(store, 'stageTransactionRemoval');
    const commitSpy = vi.spyOn(store, 'commitTransactionRemoval');
    const undoSpy = vi.spyOn(store, 'undoTransactionRemoval');

    const wrapper = mount(SlideListItem, {
      props: {
        transaction: sampleTransaction,
      },
      global: {
        stubs: {
          TransactionListItem: true,
        },
      },
    });

    await wrapper.find('[data-testid="transaction-remove-option"]').trigger('click');
    await flushPromises();

    expect(stageSpy).toHaveBeenCalledWith('tx-100');
    expect(showUndoToastMock).toHaveBeenCalledWith('Transaction deleted');
    expect(commitSpy).not.toHaveBeenCalled();

    toastHandle.resolveDismiss({ role: 'timeout' });
    await flushPromises();

    expect(undoSpy).not.toHaveBeenCalled();
    expect(commitSpy).toHaveBeenCalledWith('tx-100');
    expect(showErrorToastMock).not.toHaveBeenCalled();
  });

  it('restores transaction without committing when undo toast is cancelled', async () => {
    const toastHandle = createUndoToastHandle();
    const store = useTransactionStore();
    const commitSpy = vi.spyOn(store, 'commitTransactionRemoval');
    const undoSpy = vi.spyOn(store, 'undoTransactionRemoval');

    const wrapper = mount(SlideListItem, {
      props: {
        transaction: sampleTransaction,
      },
      global: {
        stubs: {
          TransactionListItem: true,
        },
      },
    });

    await wrapper.find('[data-testid="transaction-remove-option"]').trigger('click');
    await flushPromises();

    toastHandle.resolveDismiss({ role: 'cancel' });
    await flushPromises();

    expect(undoSpy).toHaveBeenCalledWith('tx-100');
    expect(commitSpy).not.toHaveBeenCalled();
    expect(showErrorToastMock).not.toHaveBeenCalled();
  });

  it('shows error toast when commitTransactionRemoval returns { success: false }', async () => {
    const toastHandle = createUndoToastHandle();
    const store = useTransactionStore();
    vi.spyOn(store, 'commitTransactionRemoval').mockResolvedValue({ success: false });

    const wrapper = mount(SlideListItem, {
      props: {
        transaction: sampleTransaction,
      },
      global: {
        stubs: {
          TransactionListItem: true,
        },
      },
    });

    await wrapper.find('[data-testid="transaction-remove-option"]').trigger('click');
    await flushPromises();

    toastHandle.resolveDismiss({ role: 'timeout' });
    await flushPromises();

    expect(showErrorToastMock).toHaveBeenCalledWith('Could not delete transaction. Please try again.');
  });

  it('commits without undoing on flush role and undoes cleanly if showUndoToast rejects', async () => {
    const flushToast = createUndoToastHandle();
    const store = useTransactionStore();
    const commitSpy = vi.spyOn(store, 'commitTransactionRemoval');
    const undoSpy = vi.spyOn(store, 'undoTransactionRemoval');

    const wrapper = mount(SlideListItem, {
      props: { transaction: sampleTransaction },
      global: { stubs: { TransactionListItem: true } },
    });

    await wrapper.find('[data-testid="transaction-remove-option"]').trigger('click');
    await flushPromises();
    flushToast.resolveDismiss({ role: 'flush' });
    await flushPromises();

    expect(commitSpy).toHaveBeenCalledWith('tx-100');
    expect(undoSpy).not.toHaveBeenCalled();

    // If presenting the toast itself throws, undo immediately
    showUndoToastMock.mockRejectedValueOnce(new Error('Overlay unavailable'));
    await wrapper.find('[data-testid="transaction-remove-option"]').trigger('click');
    await flushPromises();
    expect(undoSpy).toHaveBeenCalledWith('tx-100');
  });
});
