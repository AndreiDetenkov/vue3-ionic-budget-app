<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { IonButton, IonButtons, IonContent, IonItemGroup, IonList, IonModal } from '@ionic/vue';
import UiDateDivider from '@/core/components/ui/UiDateDivider.vue';
import BaseHeader from '@/core/components/BaseHeader.vue';
import { useTransactionStore } from '@/modules/transactions';
import type { Transaction } from '@/modules/transactions/types';
import SlideListItem from '@/modules/transactions/components/SlideTransaction/SlideListItem.vue';

const model = defineModel<boolean>({ default: false });

const transactionStore = useTransactionStore();
const { transactionsByDate } = storeToRefs(transactionStore);

const getDayTotal = (items: Transaction[]): number => items.reduce((sum, tx) => sum + tx.value, 0);

const closeModal = () => {
  model.value = false;
};
</script>

<template>
  <ion-modal :is-open="model" data-testid="all-transactions-modal" @didDismiss="closeModal">
    <BaseHeader title="Transaction List">
      <template #buttons>
        <ion-buttons slot="end">
          <ion-button fill="clear" class="close-btn" data-testid="close-all-transactions-btn" @click="closeModal">
            Close
          </ion-button>
        </ion-buttons>
      </template>
    </BaseHeader>

    <ion-content fullscreen>
      <ion-list lines="none" class="transactions-list">
        <ion-item-group v-for="(transactions, date) in transactionsByDate" :key="date" class="date-group">
          <UiDateDivider :date="String(date)" :total="getDayTotal(transactions)" sticky />

          <div class="group-items">
            <SlideListItem v-for="transaction in transactions" :key="transaction.id" :transaction="transaction" />
          </div>
        </ion-item-group>
      </ion-list>
    </ion-content>
  </ion-modal>
</template>

<style scoped>
ion-content {
  --background: var(--ds-bg-app);
}

.transactions-list {
  background: var(--ds-bg-app);
  padding: 0 var(--ds-gutter) var(--ds-space-4);
}

.close-btn {
  --color: var(--ds-text-brand);
  font-size: var(--ds-type-body-size);
  font-weight: var(--ds-type-body-lg-weight);
  text-transform: none;
  letter-spacing: 0;
}

.date-group + .date-group {
  margin-top: var(--ds-space-2);
}

.group-items {
  padding-top: var(--ds-space-1);
}
</style>
