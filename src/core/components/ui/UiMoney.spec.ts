import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import UiMoney from './UiMoney.vue';

describe('UiMoney.vue', () => {
  it('formats amount with space thousand separators and renders KGS currency by default', () => {
    const wrapper = mount(UiMoney, {
      props: { value: 282254 },
    });

    expect(wrapper.find('[data-testid="ui-money-value"]').text()).toBe('282 254');
    expect(wrapper.find('[data-testid="ui-money-currency"]').text()).toBe('KGS');
    expect(wrapper.classes()).toContain('ui-money--md');
    expect(wrapper.classes()).toContain('ui-money--default');
  });

  it('hides currency suffix when currency is false', () => {
    const wrapper = mount(UiMoney, {
      props: { value: 1500, currency: false },
    });

    expect(wrapper.find('[data-testid="ui-money-value"]').text()).toBe('1 500');
    expect(wrapper.find('[data-testid="ui-money-currency"]').exists()).toBe(false);
  });

  it.each(['sm', 'md', 'lg', 'display'] as const)('applies size modifier class for size="%s"', (size) => {
    const wrapper = mount(UiMoney, {
      props: { value: 0, size },
    });

    expect(wrapper.find('[data-testid="ui-money-value"]').text()).toBe('0');
    expect(wrapper.classes()).toContain(`ui-money--${size}`);
  });

  it.each(['secondary', 'on-brand'] as const)('applies tone modifier class when tone="%s"', (tone) => {
    const wrapper = mount(UiMoney, {
      props: { value: 42000, tone },
    });

    expect(wrapper.classes()).toContain(`ui-money--${tone}`);
  });
});
