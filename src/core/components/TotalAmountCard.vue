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
  background: var(--ds-bg-brand-gradient);
  border-radius: var(--ds-radius-lg);
  box-shadow: var(--ds-shadow-hero);
  padding: var(--ds-space-2) var(--ds-space-4) var(--ds-space-2) var(--ds-space-5);
  margin-bottom: var(--ds-space-4);
  display: flex;
  flex-direction: column;
}

ion-card-subtitle {
  font-size: var(--ds-type-overline-size);
  font-weight: var(--ds-type-overline-weight);
  letter-spacing: var(--ds-type-overline-tracking);
  color: var(--ds-text-on-brand-muted);
  text-transform: uppercase;
}

ion-card-title {
  container-type: inline-size;
  display: flex;
  align-items: baseline;
  width: 100%;
  white-space: nowrap;
  line-height: var(--ds-type-display-line);
}

ion-card-title .amount {
  font-size: clamp(var(--ds-type-title-size), 11vw, var(--ds-type-display-size));
  font-weight: var(--ds-type-display-weight);
  color: var(--ds-text-on-brand);
  font-variant-numeric: var(--ds-font-numeric);
}

ion-card-title .currency {
  font-size: clamp(var(--ds-type-label-size), 4.8vw, var(--ds-type-title-size));
  font-weight: var(--ds-type-caption-weight);
  color: var(--ds-text-on-brand-muted);
  flex-shrink: 0;
}

@supports (font-size: 1cqi) {
  ion-card-title .amount {
    font-size: clamp(var(--ds-type-title-size), 15cqi, var(--ds-type-display-size));
  }

  ion-card-title .currency {
    font-size: clamp(var(--ds-type-label-size), 6.5cqi, var(--ds-type-title-size));
  }
}

ion-chip {
  font-size: var(--ds-type-body-size);
  --color: var(--ds-text-on-brand);
  --background: var(--ds-bg-on-brand);
  pointer-events: none;
  padding: var(--ds-space-2) var(--ds-space-5);
  letter-spacing: var(--ds-type-overline-tracking);
}
</style>
