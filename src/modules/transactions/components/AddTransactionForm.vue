<script setup lang="ts">
import { computed, ref } from 'vue';
import { loadingController } from '@ionic/vue';
import { useRouter } from 'vue-router';
import { storeToRefs } from 'pinia';

import { useToast } from '@/core/composables/useToast';
import { type FormValues, type CreateTransactionInput, useTransactionStore } from '@/modules/transactions';
import TransactionForm from './TransactionForm.vue';

const router = useRouter();
const transactionStore = useTransactionStore();
const { creating } = storeToRefs(transactionStore);
const { showErrorToast } = useToast();

const state = ref<FormValues>({
  transaction: '',
  amount: '',
  categoryId: '',
});

const notValidForm = computed(() => {
  const parsedAmount = parseInt(state.value.amount, 10);
  return (
    state.value.transaction.trim().length === 0 ||
    state.value.categoryId.length === 0 ||
    !Number.isFinite(parsedAmount) ||
    parsedAmount <= 0
  );
});

function createPayload(): CreateTransactionInput {
  const { transaction, categoryId, amount } = state.value;

  return {
    name: transaction.trim(),
    value: parseInt(amount, 10),
    categoryId,
  };
}

function clearState(): void {
  state.value.transaction = state.value.amount = state.value.categoryId = '';
}

async function onSubmitFormHandler(): Promise<void> {
  (document.activeElement as HTMLElement | null)?.blur();

  if (notValidForm.value) {
    await showErrorToast('There are fields that are not filled in!');
    return;
  }

  const loader = await loadingController.create({ message: 'Creating transaction...', spinner: 'lines' });
  await loader.present();

  const { success } = await transactionStore.createTransaction(createPayload()).finally(() => loader.dismiss());

  if (!success) {
    await showErrorToast('Oops! Something went wrong!');
    return;
  }

  router.push('/tabs/transactions').then(() => clearState());
}
</script>

<template>
  <TransactionForm
    v-model:amount="state.amount"
    v-model:category-id="state.categoryId"
    v-model:name="state.transaction"
    test-id-prefix="add"
    submit-label="Create transaction"
    :loading="creating"
    :submit-disabled="creating"
    @submit="onSubmitFormHandler"
  />
</template>
