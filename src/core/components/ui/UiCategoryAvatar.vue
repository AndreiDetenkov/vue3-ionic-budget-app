<script setup lang="ts">
import { computed } from 'vue';
import { getCategoryIconUrl } from '@/core/utils';

const {
  icon,
  size = 'md',
  tone = 'category',
} = defineProps<{
  icon: string;
  size?: 'sm' | 'md';
  tone?: 'category' | 'brand';
}>();

const trimmedIcon = computed(() => icon?.trim() ?? '');
const isRemoteUrl = computed(() => /^https?:\/\//i.test(trimmedIcon.value));
const iconUrl = computed(() => getCategoryIconUrl(trimmedIcon.value));

const categoryKey = computed(() => {
  if (!trimmedIcon.value || isRemoteUrl.value) {
    return 'other';
  }
  const normalized = trimmedIcon.value.replace(/\.png$/i, '').toLowerCase();
  return /^[a-z0-9-]+$/.test(normalized) ? normalized : 'other';
});

const maskValue = computed(() => {
  if (!iconUrl.value) {
    return 'none';
  }
  const escaped = iconUrl.value.replace(/[\r\n]/g, '').replace(/[\\"]/g, '\\$&');
  return `url("${escaped}")`;
});

const avatarStyle = computed(() => {
  const bg =
    tone === 'brand'
      ? 'var(--ds-bg-selected)'
      : categoryKey.value === 'other'
        ? 'var(--ds-cat-other-bg)'
        : `var(--ds-cat-${categoryKey.value}-bg, var(--ds-cat-other-bg))`;

  const fg =
    tone === 'brand'
      ? 'var(--ds-icon-brand)'
      : categoryKey.value === 'other'
        ? 'var(--ds-cat-other-fg)'
        : `var(--ds-cat-${categoryKey.value}-fg, var(--ds-cat-other-fg))`;

  return {
    '--avatar-bg': bg,
    '--avatar-fg': fg,
    ...(isRemoteUrl.value ? {} : { '--avatar-mask': maskValue.value }),
  };
});
</script>

<template>
  <span class="ui-category-avatar" :class="`ui-category-avatar--${size}`" :style="avatarStyle" aria-hidden="true">
    <img v-if="isRemoteUrl" :src="iconUrl" alt="" class="ui-category-avatar__img" />
    <span v-else class="ui-category-avatar__icon" />
  </span>
</template>

<style scoped>
.ui-category-avatar {
  display: inline-grid;
  place-items: center;
  flex: none;
  border-radius: var(--ds-radius-sm);
  background: var(--avatar-bg);
}

.ui-category-avatar--sm {
  width: var(--ds-avatar-sm);
  height: var(--ds-avatar-sm);
}

.ui-category-avatar--md {
  width: var(--ds-avatar-md);
  height: var(--ds-avatar-md);
}

.ui-category-avatar__icon {
  width: 55%;
  height: 55%;
  background: var(--avatar-fg);
  mask-image: var(--avatar-mask);
  mask-position: center;
  mask-size: contain;
  mask-repeat: no-repeat;
  -webkit-mask-image: var(--avatar-mask);
  -webkit-mask-position: center;
  -webkit-mask-size: contain;
  -webkit-mask-repeat: no-repeat;
}

.ui-category-avatar__img {
  width: 55%;
  height: 55%;
  object-fit: contain;
}
</style>
