<script setup lang="ts">
import { computed, useTemplateRef } from 'vue';
import { storeToRefs } from 'pinia';
import { IonIcon } from '@ionic/vue';
import { checkmark } from 'ionicons/icons';
import UiCategoryAvatar from '@/core/components/ui/UiCategoryAvatar.vue';
import { useCategoryStore } from '@/modules/categories';

const selectedCategoryId = defineModel<string>({ required: true });

const categoryStore = useCategoryStore();
const { categories } = storeToRefs(categoryStore);
const radioButtons = useTemplateRef<HTMLButtonElement[]>('radioButtons');

const hasSelectedCategory = computed(() =>
  categories.value.some((category) => category.id === selectedCategoryId.value),
);

function selectCategory(id: string): void {
  if (!id) {
    return;
  }

  selectedCategoryId.value = id;
}

function getTabIndex(id: string, index: number): number {
  if (hasSelectedCategory.value) {
    return id === selectedCategoryId.value ? 0 : -1;
  }

  return index === 0 ? 0 : -1;
}

function onKeydown(event: KeyboardEvent, currentIndex: number): void {
  const count = categories.value.length;
  if (count === 0) {
    return;
  }

  let nextIndex: number | null = null;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
    nextIndex = (currentIndex + 1) % count;
  } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
    nextIndex = (currentIndex - 1 + count) % count;
  } else if (event.key === 'Home') {
    nextIndex = 0;
  } else if (event.key === 'End') {
    nextIndex = count - 1;
  }

  if (nextIndex === null) {
    return;
  }

  event.preventDefault();
  const nextCategory = categories.value[nextIndex];
  if (!nextCategory) {
    return;
  }

  selectCategory(nextCategory.id);
  radioButtons.value?.[nextIndex]?.focus();
}
</script>

<template>
  <div class="categories-grid" role="radiogroup" aria-label="Category">
    <button
      v-for="({ id, title, icon }, index) in categories"
      :key="id"
      ref="radioButtons"
      type="button"
      role="radio"
      :aria-checked="id === selectedCategoryId"
      :tabindex="getTabIndex(id, index)"
      class="category-card"
      :class="{ 'is-selected': id === selectedCategoryId }"
      :data-testid="`category-card-${title.toLowerCase()}`"
      @click="selectCategory(id)"
      @keydown="onKeydown($event, index)"
    >
      <span v-if="id === selectedCategoryId" class="selected-indicator" aria-hidden="true">
        <ion-icon :icon="checkmark" />
      </span>
      <UiCategoryAvatar :icon="icon ?? ''" size="sm" />
      <span class="card-title">{{ title }}</span>
    </button>
  </div>
</template>

<style scoped>
.categories-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--ds-space-2);
}

.category-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--ds-space-2);
  min-height: var(--ds-tap-min);
  padding: var(--ds-space-3) var(--ds-space-2);
  border: var(--ds-border-width) solid var(--ds-border-default);
  border-radius: var(--ds-radius-md);
  background: var(--ds-bg-surface);
  color: var(--ds-text-primary);
  font-family: inherit;
  text-align: center;
  cursor: pointer;
  transition:
    background-color var(--ds-duration-base) var(--ds-ease-standard),
    border-color var(--ds-duration-base) var(--ds-ease-standard);
}

.category-card:active {
  background: var(--ds-bg-subtle);
}

.category-card:focus-visible {
  outline: 2px solid var(--ds-border-focus);
  outline-offset: 2px;
}

.category-card.is-selected {
  background: var(--ds-bg-selected);
  border-color: var(--ds-border-focus);
  box-shadow: inset 0 0 0 1px var(--ds-border-focus);
  color: var(--ds-text-brand);
}

.selected-indicator {
  position: absolute;
  top: var(--ds-space-2);
  right: var(--ds-space-2);
  display: inline-grid;
  place-items: center;
  width: var(--ds-space-5);
  height: var(--ds-space-5);
  border-radius: var(--ds-radius-pill);
  background: var(--ds-bg-brand);
  color: var(--ds-text-on-brand);
  font-size: var(--ds-type-caption-size);
}

.card-title {
  font-size: var(--ds-type-label-size);
  line-height: var(--ds-type-label-line);
  font-weight: var(--ds-type-label-weight);
  overflow-wrap: anywhere;
}

@media (prefers-reduced-motion: reduce) {
  .category-card {
    transition: none;
  }
}
</style>
