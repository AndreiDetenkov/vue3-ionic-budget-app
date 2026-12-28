<script setup lang="ts">
import { computed } from 'vue';
import { IonItem } from '@ionic/vue';
import { type CategoryReport } from '@/modules/reports';
import UiCategoryAvatar from '@/core/components/ui/UiCategoryAvatar.vue';
import UiMoney from '@/core/components/ui/UiMoney.vue';

interface Props {
  name: CategoryReport['name'];
  value: CategoryReport['value'];
  icon: CategoryReport['icon'];
  share?: number;
}

const { icon, name, value, share = 0 } = defineProps<Props>();

const clampedShare = computed(() => (Number.isFinite(share) ? Math.min(100, Math.max(0, Math.round(share))) : 0));
</script>

<template>
  <ion-item slot="header" lines="none" class="report-header" data-testid="report-header">
    <div class="report-header__row">
      <UiCategoryAvatar :icon="icon" size="sm" />

      <div class="report-header__body">
        <div class="report-header__top">
          <span class="title" data-testid="report-header-title">{{ name }}</span>
          <div class="report-header__values">
            <span class="report-header__share" data-testid="report-header-share">{{ clampedShare }}%</span>
            <UiMoney :value="value" size="md" class="amount" data-testid="report-header-amount" />
          </div>
        </div>

        <div
          class="report-header__bar"
          role="progressbar"
          data-testid="report-header-progress"
          :aria-valuenow="clampedShare"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-label="`${name} share`"
        >
          <div class="report-header__bar-fill" :style="{ width: `${clampedShare}%` }" />
        </div>
      </div>
    </div>
  </ion-item>
</template>

<style scoped>
.report-header {
  --background: var(--ds-bg-surface);
  --padding-start: var(--ds-space-3);
  --inner-padding-end: var(--ds-space-2);
  --padding-top: var(--ds-space-3);
  --padding-bottom: var(--ds-space-3);
  --min-height: var(--ds-tap-min);
}

.report-header__row {
  display: flex;
  align-items: center;
  gap: var(--ds-space-3);
  width: 100%;
  padding-right: var(--ds-space-2);
}

.report-header__body {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-2);
  flex: 1;
  min-width: 0;
}

.report-header__top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--ds-space-2);
}

.title {
  font-size: var(--ds-type-body-lg-size);
  line-height: var(--ds-type-body-lg-line);
  font-weight: var(--ds-type-body-lg-weight);
  color: var(--ds-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.report-header__values {
  display: inline-flex;
  align-items: baseline;
  gap: var(--ds-space-2);
  flex: none;
}

.report-header__share {
  font-size: var(--ds-type-caption-size);
  line-height: var(--ds-type-caption-line);
  font-weight: var(--ds-type-caption-weight);
  font-variant-numeric: var(--ds-font-numeric);
  color: var(--ds-text-secondary);
}

.report-header__bar {
  width: 100%;
  height: 6px;
  border-radius: var(--ds-radius-pill);
  background: var(--ds-bg-subtle);
  overflow: hidden;
}

.report-header__bar-fill {
  height: 100%;
  border-radius: var(--ds-radius-pill);
  background: var(--ds-green-600);
  transition: width var(--ds-duration-base) var(--ds-ease-standard);
}

@media (prefers-reduced-motion: reduce) {
  .report-header__bar-fill {
    transition: none;
  }
}
</style>
