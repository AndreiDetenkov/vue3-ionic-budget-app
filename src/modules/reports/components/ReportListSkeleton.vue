<script setup lang="ts">
import { IonSkeletonText } from '@ionic/vue';

const { rows = 3 } = defineProps<{
  rows?: number;
}>();
</script>

<template>
  <div
    class="report-list-skeleton"
    role="status"
    aria-busy="true"
    aria-label="Loading reports"
    data-testid="reports-loading"
  >
    <div v-for="row in rows" :key="row" class="report-list-skeleton__card" aria-hidden="true">
      <ion-skeleton-text animated class="report-list-skeleton__avatar" />
      <div class="report-list-skeleton__body">
        <div class="report-list-skeleton__top">
          <ion-skeleton-text animated class="report-list-skeleton__title" />
          <ion-skeleton-text animated class="report-list-skeleton__amount" />
        </div>
        <ion-skeleton-text animated class="report-list-skeleton__bar" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.report-list-skeleton {
  display: flex;
  flex-direction: column;
  gap: var(--ds-row-gap);
}

.report-list-skeleton__card {
  display: flex;
  align-items: center;
  gap: var(--ds-space-3);
  padding: var(--ds-space-3);
  background: var(--ds-bg-surface);
  border: var(--ds-border-width) solid var(--ds-border-default);
  border-radius: var(--ds-radius-md);
}

.report-list-skeleton__avatar {
  width: var(--ds-avatar-sm);
  height: var(--ds-avatar-sm);
  flex: none;
  margin: 0;
  border-radius: var(--ds-radius-sm);
}

.report-list-skeleton__body {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-2);
  flex: 1;
  min-width: 0;
}

.report-list-skeleton__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--ds-space-2);
}

.report-list-skeleton__title {
  width: 42%;
  height: var(--ds-type-body-size);
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.report-list-skeleton__amount {
  width: 24%;
  height: var(--ds-type-body-size);
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.report-list-skeleton__bar {
  width: 100%;
  height: 6px;
  margin: 0;
  border-radius: var(--ds-radius-pill);
}
</style>
