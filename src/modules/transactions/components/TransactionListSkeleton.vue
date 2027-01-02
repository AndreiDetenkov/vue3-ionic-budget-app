<script setup lang="ts">
import { IonSkeletonText } from '@ionic/vue';

const SKELETON_ROWS = 4;
</script>

<template>
  <div
    class="transaction-list-skeleton"
    role="status"
    aria-busy="true"
    aria-label="Loading transactions"
    data-testid="transactions-loading"
  >
    <div class="transaction-list-skeleton__header" aria-hidden="true">
      <ion-skeleton-text animated class="transaction-list-skeleton__heading" />
      <ion-skeleton-text animated class="transaction-list-skeleton__action" />
    </div>

    <div class="transaction-list-skeleton__divider" aria-hidden="true">
      <ion-skeleton-text animated class="transaction-list-skeleton__date" />
      <ion-skeleton-text animated class="transaction-list-skeleton__day-total" />
    </div>

    <div
      v-for="row in SKELETON_ROWS"
      :key="row"
      class="transaction-list-skeleton__card"
      data-testid="transactions-loading-card"
      aria-hidden="true"
    >
      <ion-skeleton-text animated class="transaction-list-skeleton__avatar" />
      <div class="transaction-list-skeleton__body">
        <ion-skeleton-text animated class="transaction-list-skeleton__title" />
        <ion-skeleton-text animated class="transaction-list-skeleton__category" />
      </div>
      <ion-skeleton-text animated class="transaction-list-skeleton__amount" />
    </div>
  </div>
</template>

<style scoped>
.transaction-list-skeleton {
  display: flex;
  flex-direction: column;
  padding-top: var(--ds-space-2);
}

.transaction-list-skeleton__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 45px;
  margin-bottom: var(--ds-space-2);
}

.transaction-list-skeleton__heading {
  width: 48%;
  height: calc(var(--ds-type-title-size) * var(--ds-type-title-line));
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.transaction-list-skeleton__action {
  width: 76px;
  height: 30px;
  flex: none;
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.transaction-list-skeleton__divider {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: var(--ds-space-3);
  margin-bottom: var(--ds-space-1);
  padding: var(--ds-space-2) 0;
}

.transaction-list-skeleton__date {
  width: 24%;
  height: calc(var(--ds-type-label-size) * var(--ds-type-label-line));
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.transaction-list-skeleton__day-total {
  width: 14%;
  height: calc(var(--ds-type-label-size) * var(--ds-type-label-line));
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.transaction-list-skeleton__card {
  display: flex;
  align-items: center;
  gap: var(--ds-space-3);
  margin-bottom: var(--ds-row-gap);
  padding: var(--ds-space-3);
  background: var(--ds-bg-surface);
  border: var(--ds-border-width) solid var(--ds-border-default);
  border-radius: var(--ds-radius-md);
  contain: layout paint;
}

.transaction-list-skeleton ion-skeleton-text {
  contain: strict;
}

.transaction-list-skeleton__avatar {
  width: var(--ds-avatar-md);
  height: var(--ds-avatar-md);
  flex: none;
  margin: 0;
  border-radius: var(--ds-radius-sm);
}

.transaction-list-skeleton__body {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-2);
  flex: 1;
  min-width: 0;
}

.transaction-list-skeleton__title {
  width: 60%;
  height: calc(var(--ds-type-body-lg-size) * var(--ds-type-body-lg-line));
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.transaction-list-skeleton__category {
  width: 36%;
  height: calc(var(--ds-type-label-size) * var(--ds-type-label-line));
  margin: 0;
  border-radius: var(--ds-radius-pill);
}

.transaction-list-skeleton__amount {
  width: 56px;
  height: calc(var(--ds-type-body-lg-size) * var(--ds-type-body-lg-line));
  flex: none;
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
