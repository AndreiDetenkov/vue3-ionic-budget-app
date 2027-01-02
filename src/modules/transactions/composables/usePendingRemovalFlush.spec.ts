import { defineComponent } from 'vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import dayjs from 'dayjs';
import { createInMemoryStorage, setStorage, type Category } from '@/core/storage';
import { useTransactionStore } from '@/modules/transactions';
import { usePendingRemovalFlush } from './usePendingRemovalFlush';

const mocks = vi.hoisted(() => {
  let appStateCb: ((state: { isActive: boolean }) => void) | null = null;
  const removeMock = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);
  const addListenerMock = vi.fn(
    async (event: string, cb: (state: { isActive: boolean }) => void): Promise<{ remove: () => Promise<void> }> => {
      if (event === 'appStateChange') {
        appStateCb = cb;
      }
      return { remove: removeMock };
    },
  );
  const isNativePlatformMock = vi.fn(() => true);
  const dismissUndoToastsMock = vi.fn<() => Promise<void>>().mockResolvedValue(undefined);

  return {
    addListenerMock,
    removeMock,
    isNativePlatformMock,
    dismissUndoToastsMock,
    emitAppState: (isActive: boolean) => appStateCb?.({ isActive }),
    reset: () => {
      appStateCb = null;
      isNativePlatformMock.mockReturnValue(true);
    },
  };
});

vi.mock('@capacitor/app', () => ({
  App: {
    addListener: mocks.addListenerMock,
  },
}));

vi.mock('@capacitor/core', () => ({
  Capacitor: {
    isNativePlatform: mocks.isNativePlatformMock,
  },
}));

vi.mock('@/core/composables/useToast', () => ({
  dismissUndoToasts: mocks.dismissUndoToastsMock,
}));

const foodCategory: Category = { id: 'cat-food', title: 'Food', icon: 'food' };

function setVisibilityState(state: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', {
    configurable: true,
    value: state,
  });
}

function mountHost() {
  return mount(
    defineComponent({
      setup() {
        usePendingRemovalFlush();
        return () => null;
      },
    }),
  );
}

describe('usePendingRemovalFlush', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
    mocks.reset();
    setVisibilityState('visible');
  });

  afterEach(() => {
    setVisibilityState('visible');
    vi.restoreAllMocks();
  });

  it('flushes pending removals and dismisses undo toasts when native app moves to background', async () => {
    const todayIso = dayjs().hour(10).minute(0).second(0).millisecond(0).toISOString();
    const storage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [
        {
          id: 'tx-1',
          name: 'Coffee',
          value: 100,
          createdAt: todayIso,
          categoryId: foodCategory.id,
          category: foodCategory,
        },
      ],
    });
    const removeSpy = vi.spyOn(storage, 'removeTransaction');
    setStorage(storage);

    const store = useTransactionStore();
    await store.getTransactionsByRange('month');
    store.stageTransactionRemoval('tx-1');

    const wrapper = mountHost();
    await flushPromises();

    // Foreground event must not flush
    mocks.emitAppState(true);
    await flushPromises();
    expect(removeSpy).not.toHaveBeenCalled();
    expect(mocks.dismissUndoToastsMock).not.toHaveBeenCalled();

    // Background event flushes pending removals
    mocks.emitAppState(false);
    await flushPromises();
    expect(removeSpy).toHaveBeenCalledTimes(1);
    expect(removeSpy).toHaveBeenCalledWith('tx-1');
    expect(mocks.dismissUndoToastsMock).toHaveBeenCalledTimes(1);
    expect(store.pendingRemovalIds.size).toBe(0);

    wrapper.unmount();
    await flushPromises();
    expect(mocks.removeMock).toHaveBeenCalledTimes(1);
  });

  it('flushes pending removals when document visibility changes to hidden', async () => {
    mocks.isNativePlatformMock.mockReturnValue(false);
    const todayIso = dayjs().hour(10).minute(0).second(0).millisecond(0).toISOString();
    const storage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [
        {
          id: 'tx-2',
          name: 'Lunch',
          value: 200,
          createdAt: todayIso,
          categoryId: foodCategory.id,
          category: foodCategory,
        },
      ],
    });
    const removeSpy = vi.spyOn(storage, 'removeTransaction');
    setStorage(storage);

    const store = useTransactionStore();
    await store.getTransactionsByRange('month');
    store.stageTransactionRemoval('tx-2');

    const wrapper = mountHost();
    await flushPromises();

    setVisibilityState('visible');
    document.dispatchEvent(new Event('visibilitychange'));
    await flushPromises();
    expect(removeSpy).not.toHaveBeenCalled();

    setVisibilityState('hidden');
    document.dispatchEvent(new Event('visibilitychange'));
    await flushPromises();
    expect(removeSpy).toHaveBeenCalledWith('tx-2');
    expect(mocks.dismissUndoToastsMock).toHaveBeenCalledTimes(1);

    wrapper.unmount();
  });

  it('removes late-resolving Capacitor appStateChange listener if unmounted first', async () => {
    let resolveHandle!: (handle: { remove: () => Promise<void> }) => void;
    mocks.addListenerMock.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveHandle = resolve;
        }),
    );

    const wrapper = mountHost();
    wrapper.unmount();

    resolveHandle({ remove: mocks.removeMock });
    await flushPromises();

    expect(mocks.removeMock).toHaveBeenCalledTimes(1);
  });
});
