<script setup lang="ts">
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonChip } from '@ionic/vue';

defineProps<{
  amount: string;
  subtitle: string;
  periodLabel: string;
  amountTestId?: string;
}>();
</script>

<template>
  <ion-card class="ion-no-margin">
    <ion-card-header>
      <ion-card-subtitle>{{ subtitle }}</ion-card-subtitle>
      <ion-card-title>
        <span class="amount" :data-testid="amountTestId">{{ amount }}</span>
        <span class="currency">&nbsp;KGS</span>
      </ion-card-title>
    </ion-card-header>
    <ion-card-content>
      <ion-chip>
        {{ periodLabel }}
      </ion-chip>
    </ion-card-content>
  </ion-card>
</template>

<style scoped>
ion-card {
  background: #1b4332;
  background: linear-gradient(90deg, rgba(27, 67, 50, 1) 0%, rgba(64, 145, 108, 1) 100%);
  border-radius: 1.6rem;
  padding: 0.5rem 1rem 0.5rem 1.4rem;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
}

ion-card-subtitle {
  font-size: 0.8rem;
  color: var(--ion-color-amount);
  opacity: 0.6;
  text-transform: uppercase;
  letter-spacing: 2px;
}

ion-card-title {
  container-type: inline-size;
  display: flex;
  align-items: baseline;
  width: 100%;
  white-space: nowrap;
  line-height: 1.15;
}

ion-card-title .amount {
  font-size: clamp(1.375rem, 8.5vw, 3.4rem);
  font-weight: bold;
  color: var(--ion-color-amount);
  font-variant-numeric: tabular-nums;
}

ion-card-title .currency {
  font-size: clamp(0.75rem, 3.8vw, 1.5rem);
  color: var(--ion-color-amount);
  opacity: 0.8;
  flex-shrink: 0;
}

@supports (font-size: 1cqi) {
  ion-card-title .amount {
    font-size: clamp(1.375rem, 11.5cqi, 3.4rem);
  }

  ion-card-title .currency {
    font-size: clamp(0.75rem, 5cqi, 1.5rem);
  }
}

ion-chip {
  font-size: 1rem;
  --color: var(--ion-color-amount);
  background: #3f7a63;
  opacity: 0.8;
  pointer-events: none;
  padding: 0.4rem 1.2rem;
  letter-spacing: 1px;
}
</style>
