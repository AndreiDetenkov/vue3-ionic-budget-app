<script setup lang="ts">
import { computed } from 'vue';
import { formatAmount } from '@/core/utils';

const {
  value,
  size = 'md',
  currency = true,
  tone = 'default',
} = defineProps<{
  value: number;
  size?: 'sm' | 'md' | 'lg' | 'display';
  currency?: boolean;
  tone?: 'default' | 'secondary' | 'on-brand';
}>();

const formattedValue = computed(() => formatAmount(value));
</script>

<template>
  <span class="ui-money" :class="[`ui-money--${size}`, `ui-money--${tone}`]">
    <span class="ui-money__value" data-testid="ui-money-value">{{ formattedValue }}</span>
    <span v-if="currency" class="ui-money__currency" data-testid="ui-money-currency">KGS</span>
  </span>
</template>

<style scoped>
.ui-money {
  display: inline-flex;
  align-items: baseline;
  gap: var(--ds-space-1);
  font-variant-numeric: var(--ds-font-numeric);
  color: var(--ds-text-primary);
  white-space: nowrap;
}

.ui-money--secondary {
  color: var(--ds-text-secondary);
}

.ui-money--on-brand {
  color: var(--ds-text-on-brand);
}

.ui-money__value {
  font-weight: var(--ds-type-body-lg-weight);
}

.ui-money__currency {
  font-size: var(--ds-type-caption-size);
  line-height: var(--ds-type-caption-line);
  font-weight: var(--ds-type-caption-weight);
  color: var(--ds-text-secondary);
}

.ui-money--on-brand .ui-money__currency {
  color: var(--ds-text-on-brand-muted);
}

.ui-money--sm {
  font-size: var(--ds-type-label-size);
  line-height: var(--ds-type-label-line);
}

.ui-money--md {
  font-size: var(--ds-type-body-lg-size);
  line-height: var(--ds-type-body-lg-line);
}

.ui-money--lg {
  font-size: var(--ds-type-title-size);
  line-height: var(--ds-type-title-line);
}

.ui-money--lg .ui-money__value {
  font-weight: var(--ds-type-title-weight);
}

.ui-money--display {
  font-size: var(--ds-type-display-size);
  line-height: var(--ds-type-display-line);
}

.ui-money--display .ui-money__value {
  font-weight: var(--ds-type-display-weight);
}

.ui-money--display .ui-money__currency {
  font-size: var(--ds-type-title-size);
}
</style>
