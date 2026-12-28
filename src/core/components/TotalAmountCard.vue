<script setup lang="ts">
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonChip,
  IonSkeletonText,
} from '@ionic/vue';

const {
  amount,
  subtitle,
  periodLabel,
  amountTestId,
  loading = false,
} = defineProps<{
  amount: string;
  subtitle: string;
  periodLabel: string;
  amountTestId?: string;
  loading?: boolean;
}>();
</script>

<template>
  <ion-card class="ion-no-margin" :aria-busy="loading" data-testid="total-amount-card">
    <ion-card-header>
      <ion-card-subtitle data-testid="total-amount-subtitle">{{ subtitle }}</ion-card-subtitle>
      <ion-card-title>
        <ion-skeleton-text
          v-if="loading"
          animated
          aria-hidden="true"
          class="amount-skeleton"
          data-testid="total-amount-skeleton"
        />
        <template v-else>
          <span class="amount" :data-testid="amountTestId">{{ amount }}</span>
          <span class="currency" data-testid="total-amount-currency">&nbsp;KGS</span>
        </template>
      </ion-card-title>
    </ion-card-header>
    <ion-card-content>
      <ion-chip data-testid="total-amount-period">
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

.amount-skeleton {
  width: 60%;
  height: calc(clamp(var(--ds-type-title-size), 11vw, var(--ds-type-display-size)) * var(--ds-type-display-line));
  margin: 0;
  border-radius: var(--ds-radius-sm);
  --background: var(--ds-bg-on-brand);
  --background-rgb: var(--ds-bg-on-brand-rgb);
}

@media (prefers-reduced-motion: reduce) {
  .amount-skeleton {
    animation: none;
    background: var(--ds-bg-on-brand);
  }
}

@supports (font-size: 1cqi) {
  ion-card-title .amount {
    font-size: clamp(var(--ds-type-title-size), 15cqi, var(--ds-type-display-size));
  }

  ion-card-title .currency {
    font-size: clamp(var(--ds-type-label-size), 6.5cqi, var(--ds-type-title-size));
  }

  .amount-skeleton {
    height: calc(clamp(var(--ds-type-title-size), 15cqi, var(--ds-type-display-size)) * var(--ds-type-display-line));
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
