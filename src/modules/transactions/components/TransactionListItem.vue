<script setup lang="ts">
import { IonItem } from '@ionic/vue';
import UiCategoryAvatar from '@/core/components/ui/UiCategoryAvatar.vue';
import UiMoney from '@/core/components/ui/UiMoney.vue';
import { Transaction } from '@/modules/transactions/types';

defineProps<{
  transaction: Transaction;
}>();
</script>

<template>
  <ion-item lines="none">
    <div class="transaction-row">
      <UiCategoryAvatar :icon="transaction.category.icon ?? ''" />

      <div class="transaction-info">
        <div class="title">{{ transaction.name }}</div>
        <div class="category">{{ transaction.category.title }}</div>
      </div>

      <UiMoney :value="transaction.value" :currency="false" />
    </div>
  </ion-item>
</template>

<style scoped>
ion-item {
  --background: var(--ds-bg-surface);
  --background-activated: var(--ds-bg-subtle);
  --padding-start: var(--ds-space-3);
  --inner-padding-end: var(--ds-space-3);
  --padding-top: var(--ds-space-2);
  --padding-bottom: var(--ds-space-2);
}

.transaction-row {
  display: flex;
  align-items: center;
  gap: var(--ds-space-3);
  width: 100%;
  padding: var(--ds-space-1) 0;
}

.transaction-info {
  flex: 1;
  min-width: 0;
}

.title {
  color: var(--ds-text-primary);
  font-size: var(--ds-type-body-lg-size);
  line-height: var(--ds-type-body-lg-line);
  font-weight: var(--ds-type-body-lg-weight);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category {
  color: var(--ds-text-secondary);
  font-size: var(--ds-type-label-size);
  line-height: var(--ds-type-label-line);
  font-weight: var(--ds-type-label-weight);
}
</style>
