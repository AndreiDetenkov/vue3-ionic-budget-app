import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { getCategoryIconUrl } from '@/core/utils';
import UiCategoryAvatar from './UiCategoryAvatar.vue';

describe('UiCategoryAvatar.vue', () => {
  it('maps predefined category key to category tokens and hides decorative avatar from screen readers', () => {
    const wrapper = mount(UiCategoryAvatar, {
      props: { icon: 'food' },
    });

    const root = wrapper.element as HTMLElement;
    expect(root.getAttribute('aria-hidden')).toBe('true');
    expect(wrapper.classes()).toContain('ui-category-avatar--md');
    expect(root.style.getPropertyValue('--avatar-bg')).toBe('var(--ds-cat-food-bg, var(--ds-cat-other-bg))');
    expect(root.style.getPropertyValue('--avatar-fg')).toBe('var(--ds-cat-food-fg, var(--ds-cat-other-fg))');
    expect(root.style.getPropertyValue('--avatar-mask')).toBe(`url("${getCategoryIconUrl('food')}")`);
    expect(wrapper.find('.ui-category-avatar__icon').exists()).toBe(true);
    expect(wrapper.find('img').exists()).toBe(false);
  });

  it('strips .png suffix and normalizes casing when resolving category color tokens', () => {
    const wrapper = mount(UiCategoryAvatar, {
      props: { icon: 'Transportation.png' },
    });

    const root = wrapper.element as HTMLElement;
    expect(root.style.getPropertyValue('--avatar-bg')).toBe('var(--ds-cat-transportation-bg, var(--ds-cat-other-bg))');
    expect(root.style.getPropertyValue('--avatar-fg')).toBe('var(--ds-cat-transportation-fg, var(--ds-cat-other-fg))');
    expect(root.style.getPropertyValue('--avatar-mask')).toBe(`url("${getCategoryIconUrl('Transportation.png')}")`);
  });

  it('falls back to other palette and renders img for http(s) URLs to avoid WebView mask CORS issues', () => {
    const remoteUrl = 'https://example.com/icons/custom.png';
    const wrapper = mount(UiCategoryAvatar, {
      props: { icon: remoteUrl },
    });

    const root = wrapper.element as HTMLElement;
    expect(root.style.getPropertyValue('--avatar-bg')).toBe('var(--ds-cat-other-bg)');
    expect(root.style.getPropertyValue('--avatar-fg')).toBe('var(--ds-cat-other-fg)');
    expect(root.style.getPropertyValue('--avatar-mask')).toBe('');
    const img = wrapper.find('img.ui-category-avatar__img');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe(remoteUrl);
    expect(img.attributes('alt')).toBe('');
  });

  it('uses brand surface and icon tokens when tone="brand"', () => {
    const wrapper = mount(UiCategoryAvatar, {
      props: { icon: 'food', tone: 'brand' },
    });

    const root = wrapper.element as HTMLElement;
    expect(root.style.getPropertyValue('--avatar-bg')).toBe('var(--ds-bg-selected)');
    expect(root.style.getPropertyValue('--avatar-fg')).toBe('var(--ds-icon-brand)');
  });

  it.each(['sm', 'md'] as const)('applies size modifier class for size="%s"', (size) => {
    const wrapper = mount(UiCategoryAvatar, {
      props: { icon: 'health', size },
    });

    expect(wrapper.classes()).toContain(`ui-category-avatar--${size}`);
  });
});
