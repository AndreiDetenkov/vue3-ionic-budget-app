<script setup lang="ts">
import { computed } from 'vue';
import { IonPage, IonContent, onIonViewWillEnter } from '@ionic/vue';
import { formatDate, getDateRange } from '@/core/utils';
import { useReportStore, type ReportPeriod } from '@/modules/reports';
import ReportList from '@/modules/reports/components/ReportList.vue';
import BaseHeader from '@/core/components/BaseHeader.vue';
import TotalAmountCard from '@/core/components/TotalAmountCard.vue';
import ReportFilters from '@/modules/reports/components/ReportFilters.vue';

const PERIOD_META: Record<ReportPeriod, { subtitle: string; label: () => string }> = {
  currentMonth: {
    subtitle: 'monthly spending',
    label: () => formatDate(getDateRange('month').from, 'MMMM YYYY'),
  },
  lastMonth: {
    subtitle: 'monthly spending',
    label: () => formatDate(getDateRange('month', 1).from, 'MMMM YYYY'),
  },
  currentYear: {
    subtitle: 'yearly spending',
    label: () => formatDate(getDateRange('year').from, 'YYYY'),
  },
  lastYear: {
    subtitle: 'yearly spending',
    label: () => formatDate(getDateRange('year', 1).from, 'YYYY'),
  },
};

const reportStore = useReportStore();
const periodMeta = computed(() => PERIOD_META[reportStore.selectedPeriod]);
const periodLabel = computed(() => periodMeta.value.label());

onIonViewWillEnter(() => {
  reportStore.refreshReports();
});
</script>

<template>
  <ion-page>
    <BaseHeader title="Reports" :loading="reportStore.isLoading" show-sync-indicator />

    <ion-content fullscreen>
      <div class="ion-padding-horizontal ion-padding-top">
        <TotalAmountCard
          :amount="reportStore.totalAmount"
          :subtitle="periodMeta.subtitle"
          :period-label="periodLabel"
          :loading="reportStore.isLoading"
          amount-test-id="reports-total-amount"
        />
      </div>
      <ReportFilters />
      <ReportList :reports="reportStore.reportList" :loading="reportStore.isLoading" />
    </ion-content>
  </ion-page>
</template>

<style scoped>
ion-content {
  --background: var(--ds-bg-app);
}
</style>
