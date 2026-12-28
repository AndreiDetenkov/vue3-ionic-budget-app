<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue';
import { useReportStore, type ReportPeriod } from '@/modules/reports';

const reportStore = useReportStore();
const trackRef = useTemplateRef<HTMLElement>('trackRef');

const filters: { value: ReportPeriod; label: string }[] = [
  { value: 'lastYear', label: 'Last year' },
  { value: 'currentYear', label: 'Current year' },
  { value: 'lastMonth', label: 'Last month' },
  { value: 'currentMonth', label: 'Current month' },
];

onMounted(() => {
  trackRef.value?.querySelector<HTMLElement>('[aria-pressed="true"]')?.scrollIntoView?.({
    inline: 'nearest',
    block: 'nearest',
  });
});
</script>

<template>
  <div class="report-filters">
    <div ref="trackRef" class="report-filters__track" role="group" aria-label="Report period">
      <button
        v-for="filter in filters"
        :key="filter.value"
        type="button"
        class="report-filters__btn"
        :class="{ 'report-filters__btn--active': reportStore.selectedPeriod === filter.value }"
        :aria-pressed="reportStore.selectedPeriod === filter.value"
        :data-testid="`report-filter-${filter.value}`"
        @click="reportStore.setPeriod(filter.value)"
      >
        {{ filter.label }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.report-filters {
  padding: var(--ds-space-4) var(--ds-gutter) var(--ds-space-2);
}

.report-filters__track {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: var(--ds-space-1);
  padding: var(--ds-space-1);
  background: var(--ds-bg-subtle);
  border-radius: var(--ds-radius-pill);
  overflow-x: auto;
  scrollbar-width: none;
}

.report-filters__track::-webkit-scrollbar {
  display: none;
}

.report-filters__btn {
  flex: 1 0 auto;
  min-height: var(--ds-tap-min);
  padding: var(--ds-space-2);
  border: 0;
  border-radius: var(--ds-radius-pill);
  background: transparent;
  color: var(--ds-text-secondary);
  font-family: inherit;
  font-size: var(--ds-type-caption-size);
  line-height: var(--ds-type-caption-line);
  font-weight: var(--ds-type-caption-weight);
  white-space: nowrap;
  cursor: pointer;
  transition:
    background var(--ds-duration-fast) var(--ds-ease-standard),
    color var(--ds-duration-fast) var(--ds-ease-standard),
    box-shadow var(--ds-duration-fast) var(--ds-ease-standard);
}

.report-filters__btn--active {
  background: var(--ds-bg-surface);
  color: var(--ds-text-brand);
  box-shadow: var(--ds-shadow-sm);
}

.report-filters__btn:focus-visible {
  outline: 2px solid var(--ds-border-focus);
  outline-offset: -2px;
}

@media (prefers-reduced-motion: reduce) {
  .report-filters__btn {
    transition: none;
  }
}
</style>
