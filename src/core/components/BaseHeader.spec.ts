import { nextTick } from 'vue';
import { IonProgressBar } from '@ionic/vue';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import { setFirebaseCloud, type FirebaseCloudController } from '@/core/storage';
import BaseHeader from './BaseHeader.vue';

function createMockCloud(options: { withSyncState?: boolean } = {}) {
  let syncListener: ((syncing: boolean) => void) | null = null;
  let syncing = false;
  const unsubscribeSyncMock = vi.fn(() => {
    syncListener = null;
  });
  const subscribeSyncStateMock = vi.fn((listener: (isSyncing: boolean) => void) => {
    syncListener = listener;
    listener(syncing);
    return unsubscribeSyncMock;
  });

  const controller: FirebaseCloudController = {
    getCurrentUser: () => null,
    subscribeAuthState: () => () => {},
    signInWithGoogle: vi.fn().mockResolvedValue(null),
    signOut: vi.fn().mockResolvedValue(undefined),
    syncNow: vi.fn().mockResolvedValue({
      pulledCategories: 0,
      pulledTransactions: 0,
      pushedCategories: 0,
      pushedTransactions: 0,
    }),
    isSyncEnabled: () => true,
    resetCursors: vi.fn(),
    isSyncInFlight: () => syncing,
    ...(options.withSyncState !== false ? { subscribeSyncState: subscribeSyncStateMock } : {}),
  };

  return {
    controller,
    emitSync: (next: boolean) => {
      syncing = next;
      syncListener?.(next);
    },
  };
}

describe('BaseHeader.vue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    setFirebaseCloud(null);
  });

  afterEach(() => {
    setFirebaseCloud(null);
    vi.useRealTimers();
  });

  it('shows primary indeterminate progress bar when loading prop is true', async () => {
    const wrapper = mount(BaseHeader, { props: { title: 'Transactions', loading: false } });
    expect(wrapper.find('ion-progress-bar').exists()).toBe(false);

    await wrapper.setProps({ loading: true });
    const bar = wrapper.findComponent(IonProgressBar);
    expect(bar.exists()).toBe(true);
    expect(bar.props('type')).toBe('indeterminate');
    expect(bar.props('color')).toBe('primary');

    await wrapper.setProps({ loading: false });
    expect(wrapper.find('ion-progress-bar').exists()).toBe(false);
    wrapper.unmount();
  });

  it('does not show sync indicator when showSyncIndicator is false (default for modals)', async () => {
    const mockCloud = createMockCloud();
    setFirebaseCloud(mockCloud.controller);

    const wrapper = mount(BaseHeader, { props: { title: 'Backup & Sync' } });
    mockCloud.emitSync(true);
    await nextTick();

    expect(wrapper.find('ion-progress-bar').exists()).toBe(false);
    wrapper.unmount();
  });

  it('shows sync indicator for at least 300ms on fast sync and hides immediately on slow sync', async () => {
    const mockCloud = createMockCloud();
    setFirebaseCloud(mockCloud.controller);

    const wrapper = mount(BaseHeader, { props: { title: 'Transactions', showSyncIndicator: true } });
    expect(wrapper.find('ion-progress-bar').exists()).toBe(false);

    // Fast sync (50ms) stays visible until 300ms minimum duration elapses
    mockCloud.emitSync(true);
    await nextTick();
    expect(wrapper.find('ion-progress-bar').exists()).toBe(true);

    vi.advanceTimersByTime(50);
    mockCloud.emitSync(false);
    await nextTick();
    expect(wrapper.find('ion-progress-bar').exists()).toBe(true);

    vi.advanceTimersByTime(249);
    await nextTick();
    expect(wrapper.find('ion-progress-bar').exists()).toBe(true);

    vi.advanceTimersByTime(1);
    await nextTick();
    expect(wrapper.find('ion-progress-bar').exists()).toBe(false);

    // Slow sync (>= 300ms) hides immediately when sync finishes
    mockCloud.emitSync(true);
    await nextTick();
    expect(wrapper.find('ion-progress-bar').exists()).toBe(true);

    vi.advanceTimersByTime(500);
    mockCloud.emitSync(false);
    await nextTick();
    expect(wrapper.find('ion-progress-bar').exists()).toBe(false);

    wrapper.unmount();
  });

  it('cancels pending hide timer if a new sync starts during the 300ms tail', async () => {
    const mockCloud = createMockCloud();
    setFirebaseCloud(mockCloud.controller);

    const wrapper = mount(BaseHeader, { props: { title: 'Reports', showSyncIndicator: true } });

    mockCloud.emitSync(true);
    await nextTick();
    vi.advanceTimersByTime(50);
    mockCloud.emitSync(false);
    await nextTick();

    // New sync starts before the 250ms remaining tail expires
    vi.advanceTimersByTime(100);
    mockCloud.emitSync(true);
    await nextTick();

    // Original timer would have fired at +250ms; bar must remain visible
    vi.advanceTimersByTime(200);
    await nextTick();
    expect(wrapper.find('ion-progress-bar').exists()).toBe(true);

    mockCloud.emitSync(false);
    await nextTick();
    vi.advanceTimersByTime(300);
    await nextTick();
    expect(wrapper.find('ion-progress-bar').exists()).toBe(false);

    wrapper.unmount();
  });

  it('handles unmount cleanup and clouds without subscribeSyncState safely', async () => {
    const mockCloud = createMockCloud();
    setFirebaseCloud(mockCloud.controller);

    const activeWrapper = mount(BaseHeader, { props: { title: 'Transactions', showSyncIndicator: true } });
    mockCloud.emitSync(true);
    await nextTick();
    vi.advanceTimersByTime(50);
    mockCloud.emitSync(false);
    await nextTick();

    activeWrapper.unmount();
    expect(vi.getTimerCount()).toBe(0);

    const legacyCloud = createMockCloud({ withSyncState: false });
    setFirebaseCloud(legacyCloud.controller);

    const wrapper = mount(BaseHeader, { props: { title: 'New transaction', showSyncIndicator: true } });
    expect(wrapper.find('ion-progress-bar').exists()).toBe(false);
    wrapper.unmount();
  });

  it('receives sync updates when cloud controller is bound after mount', async () => {
    setFirebaseCloud(null);

    const wrapper = mount(BaseHeader, { props: { title: 'Transactions', showSyncIndicator: true } });
    expect(wrapper.find('ion-progress-bar').exists()).toBe(false);

    const mockCloud = createMockCloud();
    setFirebaseCloud(mockCloud.controller);
    mockCloud.emitSync(true);
    await nextTick();

    expect(wrapper.find('ion-progress-bar').exists()).toBe(true);
    wrapper.unmount();
  });
});
