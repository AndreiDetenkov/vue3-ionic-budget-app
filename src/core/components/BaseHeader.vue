<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue';
import { IonHeader, IonProgressBar, IonTitle, IonToolbar } from '@ionic/vue';
import { useFirebaseCloud } from '@/core/storage';

const MIN_SYNC_VISIBLE_MS = 300;

const props = withDefaults(
  defineProps<{
    title: string;
    loading?: boolean;
    showSyncIndicator?: boolean;
  }>(),
  {
    loading: false,
    showSyncIndicator: false,
  },
);

const isSyncVisible = shallowRef(false);
let hideTimer: ReturnType<typeof setTimeout> | null = null;
let syncShownAt = 0;

function clearHideTimer(): void {
  if (hideTimer !== null) {
    clearTimeout(hideTimer);
    hideTimer = null;
  }
}

watch(
  () => props.showSyncIndicator,
  (enabled, _prev, onCleanup) => {
    if (!enabled) {
      return;
    }

    const unsubscribe = useFirebaseCloud().subscribeSyncState?.((syncing) => {
      if (syncing) {
        clearHideTimer();
        if (!isSyncVisible.value) {
          syncShownAt = Date.now();
          isSyncVisible.value = true;
        }
        return;
      }

      if (!isSyncVisible.value) {
        return;
      }

      const remaining = Math.min(MIN_SYNC_VISIBLE_MS, MIN_SYNC_VISIBLE_MS - (Date.now() - syncShownAt));
      if (remaining <= 0) {
        clearHideTimer();
        isSyncVisible.value = false;
        return;
      }

      clearHideTimer();
      hideTimer = setTimeout(() => {
        hideTimer = null;
        isSyncVisible.value = false;
      }, remaining);
    });

    onCleanup(() => {
      unsubscribe?.();
      clearHideTimer();
      isSyncVisible.value = false;
    });
  },
  { immediate: true },
);

const isProgressVisible = computed(() => props.loading || isSyncVisible.value);
</script>

<template>
  <ion-header class="ion-no-border">
    <ion-toolbar>
      <ion-title>{{ title }}</ion-title>
      <slot name="buttons" />
      <slot />
    </ion-toolbar>
    <ion-progress-bar
      v-if="isProgressVisible"
      type="indeterminate"
      color="primary"
      class="header-progress-bar"
      data-testid="header-progress-bar"
    />
  </ion-header>
</template>

<style scoped>
ion-header {
  position: relative;
}

ion-toolbar {
  --background: var(--ion-color-bg-light-grey);
  --color: var(--ion-color-primary-tint);
  letter-spacing: 0;
}

ion-title {
  font-family: Roboto, sans-serif;
  font-size: 1.6rem;
  font-weight: bold;
}

.header-progress-bar {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;
  pointer-events: none;
}
</style>
