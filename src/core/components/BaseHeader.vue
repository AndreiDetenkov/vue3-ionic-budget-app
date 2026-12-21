<script setup lang="ts">
import { computed } from 'vue';
import { IonHeader, IonProgressBar, IonTitle, IonToolbar } from '@ionic/vue';
import { useCloudSyncIndicator } from '@/core/composables/useCloudSyncIndicator';

const {
  title,
  loading = false,
  showSyncIndicator = false,
} = defineProps<{
  title: string;
  loading?: boolean;
  showSyncIndicator?: boolean;
}>();

const isSyncVisible = useCloudSyncIndicator(() => showSyncIndicator);
const isProgressVisible = computed(() => loading || isSyncVisible.value);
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
  --background: var(--ds-bg-app);
  --color: var(--ds-text-heading);
  letter-spacing: 0;
}

ion-title {
  font-size: var(--ds-type-title-lg-size);
  line-height: var(--ds-type-title-lg-line);
  font-weight: var(--ds-type-title-lg-weight);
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
