<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { IonContent, IonButtons, IonButton, modalController } from '@ionic/vue';
import { useTransactionStore } from '@/modules/transactions/store/transactionStore';
import { useCategoryStore } from '@/modules/categories/store/categoryStore';
import { useToast } from '@/core/composables/useToast';
import type { Transaction } from '@/core/storage';
import BaseHeader from '@/core/components/BaseHeader.vue';
import TransactionForm from '@/modules/transactions/components/TransactionForm.vue';

const props = defineProps<{
  transaction: Transaction;
}>();

const transactionStore = useTransactionStore();
const categoryStore = useCategoryStore();
const { showSuccessToast, showErrorToast } = useToast();

onMounted(async () => {
  await categoryStore.getCategoryList();
});

const draft = ref({
  name: props.transaction.name,
  value: String(props.transaction.value),
  categoryId: props.transaction.categoryId,
});

const isValid = computed(() => {
  const numericValue = Number(draft.value.value);
  return (
    draft.value.name.trim().length > 0 &&
    draft.value.categoryId.length > 0 &&
    Number.isFinite(numericValue) &&
    numericValue > 0
  );
});

const cancelHandler = async () => modalController.dismiss(null, 'cancel');

const confirmHandler = async () => {
  (document.activeElement as HTMLElement | null)?.blur();

  if (!isValid.value) {
    return;
  }

  const { success } = await transactionStore.updateTransaction({
    id: props.transaction.id,
    name: draft.value.name.trim(),
    value: Number(draft.value.value),
    categoryId: draft.value.categoryId,
  });

  if (success) {
    await showSuccessToast('Successfully updated!');
    await modalController.dismiss(true, 'confirm');
  } else {
    await showErrorToast('Oops...Something went wrong');
  }
};
</script>

<template>
  <BaseHeader title="Update transaction">
    <template #buttons>
      <ion-buttons slot="end">
        <ion-button fill="clear" class="cancel-btn" data-testid="update-cancel-btn" @click="cancelHandler">
          Cancel
        </ion-button>
      </ion-buttons>
    </template>
  </BaseHeader>

  <ion-content class="ion-padding">
    <TransactionForm
      v-model:amount="draft.value"
      v-model:category-id="draft.categoryId"
      v-model:name="draft.name"
      test-id-prefix="update"
      submit-label="Update transaction"
      :loading="transactionStore.loading"
      :submit-disabled="transactionStore.loading || !isValid"
      @submit="confirmHandler"
    />
  </ion-content>
</template>

<style scoped>
ion-content {
  --background: var(--ds-bg-app);
}

.cancel-btn {
  --color: var(--ds-text-brand);
  font-size: var(--ds-type-body-size);
  font-weight: var(--ds-type-body-lg-weight);
  text-transform: none;
  letter-spacing: 0;
}
</style>
