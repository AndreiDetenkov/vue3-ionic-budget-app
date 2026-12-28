<script setup lang="ts">
import { computed } from 'vue';
import { IonAccordion, IonAccordionGroup, IonList } from '@ionic/vue';
import { pieChartOutline } from 'ionicons/icons';
import { type CategoryReport } from '@/modules/reports';
import UiEmptyState from '@/core/components/ui/UiEmptyState.vue';
import ReportListItem from '@/modules/reports/components/ReportListItem.vue';
import ReportListHeader from '@/modules/reports/components/ReportListHeader.vue';
import ReportListSkeleton from '@/modules/reports/components/ReportListSkeleton.vue';

const { reports, loading = false } = defineProps<{
  reports: CategoryReport[];
  loading?: boolean;
}>();

const totalValue = computed(() => reports.reduce((sum, report) => sum + report.value, 0));

const getShare = (value: number): number => (totalValue.value > 0 ? (value / totalValue.value) * 100 : 0);
</script>

<template>
  <section class="report-list">
    <h2 class="report-list__heading">Spend breakdown</h2>

    <ReportListSkeleton v-if="loading" />

    <ion-accordion-group v-else-if="reports.length" class="report-list__group">
      <ion-accordion
        v-for="report in reports"
        :key="report.name"
        :value="report.name"
        class="report-list__accordion"
        :data-testid="`report-accordion-${report.name.toLowerCase()}`"
      >
        <ReportListHeader
          :icon="report.icon"
          :name="report.name"
          :value="report.value"
          :share="getShare(report.value)"
        />

        <div slot="content" class="report-list__content">
          <ion-list lines="full" class="report-list__items">
            <ReportListItem v-for="transaction in report.transactions" :key="transaction.id" :item="transaction" />
          </ion-list>
        </div>
      </ion-accordion>
    </ion-accordion-group>

    <UiEmptyState
      v-else
      data-testid="reports-empty"
      :icon="pieChartOutline"
      title="No expenses in this period"
      description="Switch the period above or add a new expense to see your breakdown."
    />
  </section>
</template>

<style scoped>
.report-list {
  padding: var(--ds-space-2) var(--ds-gutter) var(--ds-space-6);
  background: var(--ds-bg-app);
}

.report-list__heading {
  margin: 0 0 var(--ds-space-3);
  font-size: var(--ds-type-title-size);
  line-height: var(--ds-type-title-line);
  font-weight: var(--ds-type-title-weight);
  color: var(--ds-text-heading);
}

.report-list__group {
  display: flex;
  flex-direction: column;
  gap: var(--ds-row-gap);
}

.report-list__accordion {
  background: var(--ds-bg-surface);
  border: var(--ds-border-width) solid var(--ds-border-default);
  border-radius: var(--ds-radius-md);
  overflow: hidden;
}

.report-list__content {
  border-top: var(--ds-border-width) solid var(--ds-border-default);
}

.report-list__items {
  padding: 0;
  background: var(--ds-bg-surface);
}
</style>
