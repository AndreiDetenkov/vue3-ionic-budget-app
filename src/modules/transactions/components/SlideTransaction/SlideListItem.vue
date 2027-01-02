<script setup lang="ts">
import { ComponentPublicInstance, useTemplateRef } from 'vue';
import { IonItemSliding, IonItemOptions, IonItemOption, IonIcon, IonLabel, modalController } from '@ionic/vue';
import { useToast } from '@/core/composables/useToast';
import { pencil, trash } from 'ionicons/icons';
import { useTransactionStore } from '@/modules/transactions';
import { Transaction } from '@/modules/transactions/types';
import UpdateItemModal from '@/modules/transactions/components/SlideTransaction/UpdateItemModal.vue';
import TransactionListItem from '@/modules/transactions/components/TransactionListItem.vue';

const { transaction } = defineProps<{
  transaction: Transaction;
}>();

const store = useTransactionStore();
const itemSliding = useTemplateRef<ComponentPublicInstance>('item-sliding');
const { showErrorToast, showUndoToast } = useToast();

function closeSlidingItems() {
  itemSliding.value?.$el?.close?.();
}

async function onRemoveHandler() {
  const transactionId = transaction.id;
  closeSlidingItems();
  if (!store.stageTransactionRemoval(transactionId)) {
    return;
  }

  let role: string | undefined;
  try {
    const toast = await showUndoToast('Transaction deleted');
    ({ role } = await toast.onDidDismiss());
  } catch {
    store.undoTransactionRemoval(transactionId);
    return;
  }

  if (role === 'cancel') {
    store.undoTransactionRemoval(transactionId);
    return;
  }

  const { success } = await store.commitTransactionRemoval(transactionId);
  if (!success) {
    await showErrorToast('Could not delete transaction. Please try again.');
  }
}

async function openUpdateTransactionModal() {
  const modal = await modalController.create({
    component: UpdateItemModal,
    componentProps: {
      transaction,
    },
  });
  modal.present().then(() => closeSlidingItems());
}
</script>

<template>
  <ion-item-sliding ref="item-sliding" data-testid="transaction-slide-item">
    <ion-item-options side="start">
      <ion-item-option
        class="option-edit"
        data-testid="transaction-edit-option"
        @click.stop="openUpdateTransactionModal"
      >
        <ion-icon slot="start" :icon="pencil"></ion-icon>
        <ion-label>Edit</ion-label>
      </ion-item-option>
    </ion-item-options>

    <transaction-list-item :transaction="transaction" />

    <ion-item-options side="end">
      <ion-item-option class="option-remove" data-testid="transaction-remove-option" @click.stop="onRemoveHandler">
        <ion-icon slot="start" :icon="trash"></ion-icon>
        <ion-label>Remove</ion-label>
      </ion-item-option>
    </ion-item-options>
  </ion-item-sliding>
</template>

<style scoped>
ion-item-sliding {
  margin-bottom: var(--ds-row-gap);
  border: var(--ds-border-width) solid var(--ds-border-default);
  border-radius: var(--ds-radius-md);
  background: var(--ds-bg-surface);
  overflow: hidden;
}

ion-item-option {
  border-radius: var(--ds-radius-md);
  font-size: var(--ds-type-label-size);
  font-weight: var(--ds-type-body-lg-weight);
  text-transform: none;
}

.option-edit {
  --background: var(--ds-bg-selected);
  --color: var(--ds-text-brand);
}

.option-remove {
  --background: var(--ds-bg-danger-subtle);
  --color: var(--ds-text-danger);
}
</style>
