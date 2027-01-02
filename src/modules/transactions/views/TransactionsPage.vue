<script setup lang="ts">
import { computed, shallowRef } from 'vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';
import { IonButton, IonButtons, IonContent, IonIcon, IonPage, onIonViewWillEnter } from '@ionic/vue';
import { cloudUploadOutline, walletOutline } from 'ionicons/icons';
import { useCategoryStore } from '@/modules/categories';
import { useReportStore } from '@/modules/reports';
import { useTransactionStore } from '@/modules/transactions';
import { formatAmount, formatDate } from '@/core/utils';
import { useFirebaseCloud } from '@/core/storage';
import BackupModal from '@/core/components/BackupModal.vue';
import BaseRefresher from '@/core/components/BaseRefresher.vue';
import BaseHeader from '@/core/components/BaseHeader.vue';
import TotalAmountCard from '@/core/components/TotalAmountCard.vue';
import UiEmptyState from '@/core/components/ui/UiEmptyState.vue';
import TransactionList from '@/modules/transactions/components/TransactionList.vue';
import TransactionListSkeleton from '@/modules/transactions/components/TransactionListSkeleton.vue';

const router = useRouter();
const categoryStore = useCategoryStore();
const reportStore = useReportStore();
const transactionStore = useTransactionStore();
const { loading, transactions } = storeToRefs(transactionStore);
const { getTransactionsByRange } = transactionStore;
const isBackupModalOpen = shallowRef(false);
const formattedTotal = computed<string>(() => formatAmount(transactionStore.total));
const currentMonthLabel = computed<string>(() => formatDate(undefined, 'MMMM YYYY'));

onIonViewWillEnter(() => {
  if (!transactions.value.length && !transactionStore.pendingRemovalIds.size) {
    getTransactionsByRange('month');
  }
});

const reloadStores = () =>
  Promise.all([
    categoryStore.getCategoryList(true),
    getTransactionsByRange(transactionStore.transactionsUnit),
    reportStore.refreshReports(),
  ]);

const refreshContent = async () => {
  const cloud = useFirebaseCloud();
  if (cloud.isSyncEnabled()) {
    try {
      await cloud.syncNow();
    } catch {
      // Offline or auth error: still reload local data below.
    }
  }
  await reloadStores();
};

const handleBackupRestored = async () => {
  await reloadStores();

  if (categoryStore.error) {
    throw categoryStore.error;
  }
  if (transactionStore.error) {
    throw transactionStore.error;
  }
};
</script>

<template>
  <ion-page>
    <BaseHeader title="Transactions" :loading="loading" show-sync-indicator>
      <template #buttons>
        <ion-buttons slot="end">
          <ion-button aria-label="Backup and sync" data-testid="open-backup-btn" @click="isBackupModalOpen = true">
            <ion-icon slot="icon-only" :icon="cloudUploadOutline" />
          </ion-button>
        </ion-buttons>
      </template>
    </BaseHeader>

    <ion-content fullscreen class="ion-padding" data-testid="transactions-content">
      <BaseRefresher :on-refresh="refreshContent" />

      <template v-if="loading || transactions.length">
        <TotalAmountCard
          :amount="formattedTotal"
          subtitle="monthly spending"
          :period-label="currentMonthLabel"
          :loading="loading"
          amount-test-id="transactions-total-amount"
        />
        <TransactionListSkeleton v-if="!transactions.length" />
        <TransactionList v-else />
      </template>
      <UiEmptyState
        v-else
        data-testid="transactions-empty"
        :icon="walletOutline"
        title="No expenses yet"
        description="Add your first expense to start tracking your budget."
        action-label="Add expense"
        @action="router.push('/tabs/add')"
      />
    </ion-content>

    <BackupModal v-model="isBackupModalOpen" :on-restored="handleBackupRestored" />
  </ion-page>
</template>

<style scoped>
ion-content {
  --background: var(--ds-bg-app);
}
</style>
