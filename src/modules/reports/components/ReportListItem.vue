<script setup lang="ts">
import { IonItem } from '@ionic/vue';
import { formatDate } from '@/core/utils/dates';
import type { Transaction } from '@/modules/transactions';
import UiMoney from '@/core/components/ui/UiMoney.vue';

type ItemProp = Pick<Transaction, 'name' | 'value' | 'createdAt'>;

defineProps<{ item: ItemProp }>();
</script>

<template>
  <ion-item class="report-item" data-testid="report-item">
    <div class="report-item__row">
      <span class="title" data-testid="report-item-title">{{ item.name }}</span>

      <div class="report-item__meta">
        <UiMoney :value="item.value" size="sm" :currency="false" class="amount" data-testid="report-item-amount" />
        <span class="date">{{ formatDate(item.createdAt) }}</span>
      </div>
    </div>
  </ion-item>
</template>

<style scoped>
.report-item {
  --background: var(--ds-bg-surface);
  --border-color: var(--ds-border-default);
  --padding-start: var(--ds-space-4);
  --inner-padding-end: var(--ds-space-4);
  --padding-top: var(--ds-space-2);
  --padding-bottom: var(--ds-space-2);
}

.report-item__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-3);
  width: 100%;
}

.title {
  font-size: var(--ds-type-body-size);
  line-height: var(--ds-type-body-line);
  font-weight: var(--ds-type-body-weight);
  color: var(--ds-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.report-item__meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--ds-space-1);
  flex: none;
}

.date {
  font-size: var(--ds-type-caption-size);
  line-height: var(--ds-type-caption-line);
  font-weight: var(--ds-type-caption-weight);
  color: var(--ds-text-secondary);
}
</style>
