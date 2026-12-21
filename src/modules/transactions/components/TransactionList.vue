<script setup lang="ts">
import { computed, ref } from 'vue';
import { storeToRefs } from 'pinia';
import { IonButton, IonList, IonListHeader, IonTitle } from '@ionic/vue';
import UiDateDivider from '@/core/components/ui/UiDateDivider.vue';
import { useTransactionStore } from '@/modules/transactions';
import AllTransactionsModal from '@/modules/transactions/components/AllTransactionsModal.vue';
import SlideListItem from '@/modules/transactions/components/SlideTransaction/SlideListItem.vue';

const store = useTransactionStore();
const { recentTransactions } = storeToRefs(store);

const isModalOpen = ref(false);

const todayTotal = computed(() => recentTransactions.value.today.reduce((sum, tx) => sum + tx.value, 0));
const yesterdayTotal = computed(() => recentTransactions.value.yesterday.reduce((sum, tx) => sum + tx.value, 0));
</script>

<template>
  <ion-list lines="none">
    <ion-list-header>
      <ion-title>Recent Expenses</ion-title>
      <ion-button
        fill="outline"
        shape="round"
        size="small"
        class="view-all-btn"
        data-testid="view-all-transactions-btn"
        @click="isModalOpen = true"
      >
        View All
      </ion-button>
    </ion-list-header>

    <template v-if="recentTransactions.today.length">
      <UiDateDivider :date="recentTransactions.today[0].createdAt" :total="todayTotal" class="date-divider" />
      <slide-list-item
        v-for="transaction in recentTransactions.today"
        :key="transaction.id"
        :transaction="transaction"
      />
    </template>

    <template v-if="recentTransactions.yesterday.length">
      <UiDateDivider :date="recentTransactions.yesterday[0].createdAt" :total="yesterdayTotal" class="date-divider" />
      <slide-list-item
        v-for="transaction in recentTransactions.yesterday"
        :key="transaction.id"
        :transaction="transaction"
      />
    </template>
  </ion-list>

  <AllTransactionsModal v-model="isModalOpen" />
</template>

<style scoped>
ion-list {
  background: var(--ds-bg-app);
}

ion-list-header {
  align-items: center;
  margin-bottom: var(--ds-space-2);
  padding-left: 0;
}

ion-title {
  font-size: var(--ds-type-title-size);
  line-height: var(--ds-type-title-line);
  font-weight: var(--ds-type-title-weight);
  color: var(--ds-text-heading);
  padding-left: 0;
}

.view-all-btn {
  --border-color: var(--ds-border-strong);
  --border-width: var(--ds-border-width);
  --border-radius: var(--ds-radius-pill);
  --color: var(--ds-text-brand);
  --padding-start: var(--ds-space-3);
  --padding-end: var(--ds-space-3);
  font-size: var(--ds-type-label-size);
  font-weight: var(--ds-type-body-lg-weight);
  text-transform: none;
  letter-spacing: 0;
  margin: 0;
}

.date-divider {
  margin-top: var(--ds-space-3);
  margin-bottom: var(--ds-space-1);
}
</style>
