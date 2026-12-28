<script setup lang="ts">
import { IonContent, IonPage, onIonViewWillEnter } from '@ionic/vue';
import { storeToRefs } from 'pinia';
import { useCategoryStore } from '@/modules/categories/store/categoryStore';
import AddTransactionForm from '@/modules/transactions/components/AddTransactionForm.vue';
import BaseHeader from '@/core/components/BaseHeader.vue';

const categoryStore = useCategoryStore();
const { loading } = storeToRefs(categoryStore);

onIonViewWillEnter(() => categoryStore.getCategoryList());
</script>

<template>
  <ion-page>
    <BaseHeader title="New transaction" :loading="loading" show-sync-indicator />

    <ion-content fullscreen class="ion-padding">
      <AddTransactionForm />
    </ion-content>
  </ion-page>
</template>

<style scoped>
ion-content {
  --background: var(--ds-bg-app);
}
</style>
