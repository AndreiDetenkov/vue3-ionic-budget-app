<script setup lang="ts">
import { IonButton, IonIcon } from '@ionic/vue';

const { title, description, icon, actionLabel } = defineProps<{
  title: string;
  description?: string;
  icon?: string;
  actionLabel?: string;
}>();

const emit = defineEmits<{
  action: [];
}>();
</script>

<template>
  <div class="ui-empty-state">
    <div v-if="icon" class="ui-empty-state__icon" aria-hidden="true">
      <ion-icon :icon="icon" />
    </div>
    <h2 class="ui-empty-state__title">{{ title }}</h2>
    <p v-if="description" class="ui-empty-state__description">{{ description }}</p>
    <div v-if="$slots.action || actionLabel" class="ui-empty-state__actions">
      <slot name="action">
        <ion-button class="ui-empty-state__action" shape="round" @click="emit('action')">
          {{ actionLabel }}
        </ion-button>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.ui-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: var(--ds-space-8) var(--ds-space-4);
  gap: var(--ds-space-3);
}

.ui-empty-state__icon {
  display: inline-grid;
  place-items: center;
  width: var(--ds-control-height);
  height: var(--ds-control-height);
  border-radius: var(--ds-radius-pill);
  background: var(--ds-bg-selected);
  color: var(--ds-icon-brand);
  font-size: var(--ds-type-title-size);
}

.ui-empty-state__title {
  margin: 0;
  font-size: var(--ds-type-title-size);
  line-height: var(--ds-type-title-line);
  font-weight: var(--ds-type-title-weight);
  color: var(--ds-text-heading);
}

.ui-empty-state__description {
  margin: 0;
  max-width: 20rem;
  font-size: var(--ds-type-label-size);
  line-height: var(--ds-type-label-line);
  font-weight: var(--ds-type-label-weight);
  color: var(--ds-text-secondary);
}

.ui-empty-state__actions {
  margin-top: var(--ds-space-2);
}

.ui-empty-state__action {
  --background: var(--ds-bg-brand-gradient);
  --background-activated: var(--ds-bg-brand);
  --background-hover: var(--ds-bg-brand);
  --background-focused: var(--ds-bg-brand);
  --color: var(--ds-text-on-brand);
  --border-radius: var(--ds-radius-pill);
  --box-shadow: var(--ds-shadow-hero);
  min-height: var(--ds-tap-min);
  text-transform: none;
  font-size: var(--ds-type-body-size);
  font-weight: var(--ds-type-body-lg-weight);
}
</style>
