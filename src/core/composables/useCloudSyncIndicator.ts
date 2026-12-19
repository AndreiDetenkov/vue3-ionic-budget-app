import { shallowRef, toValue, watch, type MaybeRefOrGetter, type ShallowRef } from 'vue';
import { useFirebaseCloud } from '@/core/storage';

const MIN_SYNC_VISIBLE_MS = 300;

export function useCloudSyncIndicator(enabled: MaybeRefOrGetter<boolean> = true): Readonly<ShallowRef<boolean>> {
  const isVisible = shallowRef(false);
  let hideTimer: ReturnType<typeof setTimeout> | null = null;
  let shownAt = 0;

  function clearHideTimer(): void {
    if (hideTimer !== null) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
  }

  watch(
    () => toValue(enabled),
    (isEnabled, _prev, onCleanup) => {
      if (!isEnabled) {
        return;
      }

      const unsubscribe = useFirebaseCloud().subscribeSyncState?.((syncing) => {
        if (syncing) {
          clearHideTimer();
          if (!isVisible.value) {
            shownAt = Date.now();
            isVisible.value = true;
          }
          return;
        }

        if (!isVisible.value) {
          return;
        }

        const remaining = Math.min(MIN_SYNC_VISIBLE_MS, MIN_SYNC_VISIBLE_MS - (Date.now() - shownAt));
        if (remaining <= 0) {
          clearHideTimer();
          isVisible.value = false;
          return;
        }

        clearHideTimer();
        hideTimer = setTimeout(() => {
          hideTimer = null;
          isVisible.value = false;
        }, remaining);
      });

      onCleanup(() => {
        unsubscribe?.();
        clearHideTimer();
        isVisible.value = false;
      });
    },
    { immediate: true },
  );

  return isVisible;
}
