<script setup lang="ts">
import { computed } from 'vue';
import dayjs from 'dayjs';
import en from 'dayjs/locale/en';
import UiMoney from './UiMoney.vue';

const {
  date,
  total,
  sticky = false,
} = defineProps<{
  date: string | Date;
  total?: number;
  sticky?: boolean;
}>();

const label = computed(() => {
  const parsed = dayjs(date).locale(en);
  if (!parsed.isValid()) {
    return String(date);
  }

  const today = dayjs().startOf('day');
  if (parsed.isSame(today, 'day')) {
    return 'Today';
  }
  if (parsed.isSame(today.subtract(1, 'day'), 'day')) {
    return 'Yesterday';
  }
  return parsed.format('ddd, D MMM');
});
</script>

<template>
  <div class="ui-date-divider" :class="{ 'ui-date-divider--sticky': sticky }">
    <span class="ui-date-divider__label">{{ label }}</span>
    <UiMoney v-if="total !== undefined" :value="total" size="sm" :currency="false" tone="secondary" />
  </div>
</template>

<style scoped>
.ui-date-divider {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--ds-space-2);
  padding: var(--ds-space-2) 0;
  color: var(--ds-text-secondary);
}

.ui-date-divider--sticky {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--ds-bg-app);
}

.ui-date-divider__label {
  font-size: var(--ds-type-overline-size);
  font-weight: var(--ds-type-overline-weight);
  letter-spacing: var(--ds-type-overline-tracking);
  text-transform: uppercase;
}
</style>
