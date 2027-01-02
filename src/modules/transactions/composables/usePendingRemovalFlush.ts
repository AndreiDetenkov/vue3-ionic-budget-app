import { onMounted, onUnmounted } from 'vue';
import { App } from '@capacitor/app';
import { Capacitor, type PluginListenerHandle } from '@capacitor/core';
import { dismissUndoToasts } from '@/core/composables/useToast';
import { useTransactionStore } from '@/modules/transactions';

export function usePendingRemovalFlush(): void {
  const transactionStore = useTransactionStore();

  let unmounted = false;
  let appStateHandle: PluginListenerHandle | null = null;

  function flush(): Promise<void> {
    if (transactionStore.pendingRemovalIds.size === 0) {
      return Promise.resolve();
    }

    const flushPromise = transactionStore.flushPendingRemovals();
    void dismissUndoToasts();
    return flushPromise;
  }

  const handleVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      void flush();
    }
  };

  onMounted(() => {
    // Register both appStateChange and visibilitychange on native Android for OEM WebView reliability.
    if (Capacitor.isNativePlatform()) {
      void App.addListener('appStateChange', ({ isActive }) => {
        if (!isActive && !unmounted) {
          void flush();
        }
      })
        .then((handle) => {
          if (unmounted) {
            return handle.remove();
          }
          appStateHandle = handle;
        })
        .catch(() => {
          // Ignore in environments where Capacitor App plugin is unavailable.
        });
    }

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', flush);
  });

  onUnmounted(() => {
    unmounted = true;
    if (appStateHandle) {
      void appStateHandle.remove().catch(() => {});
      appStateHandle = null;
    }
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('pagehide', flush);
  });
}
