<script setup lang="ts">
import { IonSkeletonText } from '@ionic/vue';

const SKELETON_ROWS = 3;
</script>

<template>
  <div
    class="report-list-skeleton"
    role="status"
    aria-busy="true"
    aria-label="Loading reports"
    data-testid="reports-loading"
  >
    <div
      v-for="row in SKELETON_ROWS"
      :key="row"
      class="report-list-skeleton__card"
      data-testid="reports-loading-card"
      aria-hidden="true"
    >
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
  min-height: 74px;
  padding: var(--ds-space-3) var(--ds-space-10) var(--ds-space-3) var(--ds-space-3);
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
  height: calc(var(--ds-type-body-lg-size) * var(--ds-type-body-lg-line));
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.report-list-skeleton__amount {
  width: 24%;
  height: calc(var(--ds-type-body-lg-size) * var(--ds-type-body-lg-line));
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.report-list-skeleton__bar {
  width: 100%;
  height: 6px;
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

@media (prefers-reduced-motion: reduce) {
  ion-skeleton-text {
    animation: none;
    background: var(--ds-bg-subtle);
  }
}
</style>
