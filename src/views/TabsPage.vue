<script setup lang="ts">
import { IonTabBar, IonTabButton, IonTabs, IonLabel, IonIcon, IonPage, IonRouterOutlet } from '@ionic/vue';
import { list, barChartSharp, addCircleOutline } from 'ionicons/icons';
</script>

<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>

      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="transactions" href="/tabs/transactions" data-testid="tab-transactions">
          <ion-icon aria-hidden="true" :icon="list" />
          <ion-label>Transactions</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="add" href="/tabs/add" data-testid="tab-add">
          <ion-icon aria-hidden="true" :icon="addCircleOutline" size="large" />
          <ion-label>Add</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="reports" href="/tabs/reports" data-testid="tab-reports">
          <ion-icon aria-hidden="true" :icon="barChartSharp" />
          <ion-label>Reports</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<style scoped>
ion-tab-bar {
  padding: var(--ds-space-2) var(--ion-safe-area-right, 0px) calc(var(--ion-safe-area-bottom, 0px) + var(--ds-space-2))
    var(--ion-safe-area-left, 0px);
}

ion-tab-button {
  border-radius: var(--ds-radius-md);
  margin: 0 var(--ds-space-2);
  --color-selected: var(--ds-text-brand);
}

ion-tab-button.tab-selected {
  --background: var(--ds-bg-selected);
}

ion-tab-button ion-label {
  font-size: var(--ds-type-caption-size);
  line-height: var(--ds-type-caption-line);
  font-weight: var(--ds-type-caption-weight);
}
</style>
