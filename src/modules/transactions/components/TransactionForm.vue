<script setup lang="ts">
import { useId, useTemplateRef } from 'vue';
import { IonButton, IonInput, IonSpinner } from '@ionic/vue';
import CategoriesForm from '@/modules/categories/components/CategoriesForm.vue';

const {
  testIdPrefix,
  submitLabel,
  loading = false,
  submitDisabled = false,
} = defineProps<{
  testIdPrefix: 'add' | 'update';
  submitLabel: string;
  loading?: boolean;
  submitDisabled?: boolean;
}>();

const emit = defineEmits<{
  submit: [];
}>();

const amount = defineModel<string>('amount', { required: true });
const categoryId = defineModel<string>('categoryId', { required: true });
const name = defineModel<string>('name', { required: true });

const baseId = useId();
const amountId = `${baseId}-amount`;
const amountLabelId = `${baseId}-amount-label`;
const nameId = `${baseId}-name`;
const nameLabelId = `${baseId}-name-label`;

type FocusableIonInput = { $el?: { setFocus?: () => Promise<void> } };
const amountInputRef = useTemplateRef<FocusableIonInput>('amountInputRef');
const nameInputRef = useTemplateRef<FocusableIonInput>('nameInputRef');
</script>

<template>
  <form class="transaction-form" @submit.prevent="emit('submit')">
    <div class="amount-section">
      <label :id="amountLabelId" :for="amountId" class="amount-label" @click="amountInputRef?.$el?.setFocus?.()">
        Enter Amount
      </label>
      <div class="amount-row">
        <ion-input
          :id="amountId"
          ref="amountInputRef"
          v-model="amount"
          type="number"
          inputmode="numeric"
          placeholder="0"
          :aria-labelledby="amountLabelId"
          class="amount-input"
          :data-testid="`${testIdPrefix}-amount-input`"
        />
        <span class="amount-currency" aria-hidden="true">KGS</span>
      </div>
    </div>

    <CategoriesForm v-model="categoryId" />

    <div class="name-section">
      <label :id="nameLabelId" :for="nameId" class="name-label" @click="nameInputRef?.$el?.setFocus?.()">
        What is this for?
      </label>
      <ion-input
        :id="nameId"
        ref="nameInputRef"
        v-model="name"
        autocapitalize="on"
        placeholder="e.g., Bazaar"
        :clear-input="true"
        :aria-labelledby="nameLabelId"
        class="name-input"
        :data-testid="`${testIdPrefix}-name-input`"
      />
    </div>

    <ion-button
      expand="block"
      type="submit"
      shape="round"
      :disabled="submitDisabled"
      :aria-label="loading ? submitLabel : undefined"
      class="submit-btn"
      :data-testid="`${testIdPrefix}-submit-btn`"
    >
      <ion-spinner v-if="loading" name="lines" aria-hidden="true" />
      <span v-else>{{ submitLabel }}</span>
    </ion-button>
  </form>
</template>

<style scoped>
.transaction-form {
  display: flex;
  flex-direction: column;
  gap: var(--ds-section-gap);
}

.amount-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--ds-space-2);
}

.amount-label {
  font-size: var(--ds-type-overline-size);
  font-weight: var(--ds-type-overline-weight);
  letter-spacing: var(--ds-type-overline-tracking);
  text-transform: uppercase;
  color: var(--ds-text-secondary);
}

.amount-row {
  display: grid;
  grid-template-columns: 1fr minmax(0, 12rem) 1fr;
  align-items: baseline;
  width: 100%;
}

ion-input.amount-input {
  grid-column: 2;
  width: 100%;
  border-radius: var(--ds-radius-sm);
  text-align: center;
  font-size: var(--ds-type-amount-input-size);
  font-weight: var(--ds-type-amount-input-weight);
  font-variant-numeric: var(--ds-font-numeric);
  color: var(--ds-text-primary);
  --placeholder-color: var(--ds-text-placeholder);
  --placeholder-opacity: 1;
  --placeholder-font-weight: var(--ds-type-amount-input-weight);
  --highlight-height: 0;
  --border-width: 0;
  --border-style: none;
}

ion-input.amount-input:focus-within {
  outline: 2px solid var(--ds-border-focus);
  outline-offset: 2px;
}

.amount-currency {
  grid-column: 3;
  justify-self: start;
  padding-left: var(--ds-space-2);
  font-size: var(--ds-type-body-size);
  font-weight: var(--ds-type-caption-weight);
  color: var(--ds-text-secondary);
}

.name-section {
  display: flex;
  flex-direction: column;
  gap: var(--ds-space-2);
}

.name-label {
  font-size: var(--ds-type-body-lg-size);
  line-height: var(--ds-type-body-lg-line);
  font-weight: var(--ds-type-body-lg-weight);
  color: var(--ds-text-primary);
  padding-left: var(--ds-space-1);
}

ion-input.name-input {
  background: var(--ds-bg-subtle);
  border: var(--ds-border-width) solid var(--ds-border-default);
  border-radius: var(--ds-radius-pill);
  overflow: hidden;
  min-height: var(--ds-control-height);
  font-size: var(--ds-type-body-size);
  font-weight: var(--ds-type-body-weight);
  color: var(--ds-text-primary);
  --padding-start: var(--ds-space-5);
  --padding-end: var(--ds-space-5);
  --padding-top: var(--ds-space-3);
  --padding-bottom: var(--ds-space-3);
  --placeholder-color: var(--ds-text-placeholder);
  --placeholder-opacity: 1;
  --highlight-height: 0;
  --border-width: 0;
  --border-style: none;
}

ion-input.name-input:focus-within {
  border-color: var(--ds-border-focus);
}

ion-button.submit-btn {
  margin: 0;
  min-height: var(--ds-control-height);
  --background: var(--ds-bg-brand-gradient);
  --background-activated: var(--ds-bg-brand);
  --color: var(--ds-text-on-brand);
  --border-radius: var(--ds-radius-pill);
  --box-shadow: var(--ds-shadow-hero);
  font-size: var(--ds-type-body-size);
  font-weight: var(--ds-type-body-lg-weight);
  text-transform: none;
  letter-spacing: 0;
}

ion-button.submit-btn[disabled] {
  --background: var(--ds-bg-subtle);
  --color: var(--ds-text-secondary);
  --box-shadow: var(--ds-shadow-none);
  opacity: 0.45;
}
</style>
