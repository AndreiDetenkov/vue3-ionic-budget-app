import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import { walletOutline } from 'ionicons/icons';
import UiEmptyState from './UiEmptyState.vue';

describe('UiEmptyState.vue', () => {
  it('renders title, description, and decorative icon circle', () => {
    const wrapper = mount(UiEmptyState, {
      props: {
        icon: walletOutline,
        title: 'No expenses yet',
        description: 'Add your first expense to see it here.',
      },
    });

    const iconContainer = wrapper.find('.ui-empty-state__icon');
    expect(iconContainer.exists()).toBe(true);
    expect(iconContainer.attributes('aria-hidden')).toBe('true');
    expect(wrapper.find('.ui-empty-state__title').text()).toBe('No expenses yet');
    expect(wrapper.find('.ui-empty-state__description').text()).toBe('Add your first expense to see it here.');
    expect(wrapper.find('.ui-empty-state__actions').exists()).toBe(false);
  });

  it('omits optional icon and description when not provided', () => {
    const wrapper = mount(UiEmptyState, {
      props: { title: 'Nothing here' },
    });

    expect(wrapper.find('.ui-empty-state__icon').exists()).toBe(false);
    expect(wrapper.find('.ui-empty-state__description').exists()).toBe(false);
  });

  it('renders action button and emits action event on click', async () => {
    const wrapper = mount(UiEmptyState, {
      props: {
        title: 'No expenses yet',
        actionLabel: 'Add expense',
      },
    });

    const button = wrapper.find('.ui-empty-state__action');
    expect(button.exists()).toBe(true);
    expect(button.text()).toBe('Add expense');

    await button.trigger('click');
    expect(wrapper.emitted('action')).toHaveLength(1);
  });

  it('renders custom action slot instead of default button', () => {
    const wrapper = mount(UiEmptyState, {
      props: {
        title: 'No expenses yet',
        actionLabel: 'Ignored label',
      },
      slots: {
        action: '<button class="custom-cta">Custom CTA</button>',
      },
    });

    expect(wrapper.find('.custom-cta').text()).toBe('Custom CTA');
    expect(wrapper.find('.ui-empty-state__action').exists()).toBe(false);
  });
});
