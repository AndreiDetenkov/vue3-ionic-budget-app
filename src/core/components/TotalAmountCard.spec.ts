import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import TotalAmountCard from './TotalAmountCard.vue';

describe('TotalAmountCard.vue', () => {
  it('renders subtitle, formatted amount with KGS suffix, period label, and optional amount test id', () => {
    const wrapper = mount(TotalAmountCard, {
      props: {
        amount: '12 500',
        subtitle: 'monthly spending',
        periodLabel: 'October 2026',
        amountTestId: 'reports-total-amount',
      },
    });

    expect(wrapper.find('[data-testid="total-amount-subtitle"]').text()).toBe('monthly spending');
    expect(wrapper.find('[data-testid="reports-total-amount"]').text()).toBe('12 500');
    expect(wrapper.find('[data-testid="total-amount-currency"]').text()).toContain('KGS');
    expect(wrapper.find('ion-chip').exists()).toBe(false);
    expect(wrapper.find('[data-testid="total-amount-period"]').text()).toBe('October 2026');
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="total-amount-card"]').attributes('aria-busy')).toBe('false');
  });

  it('shows amount skeleton and aria-busy while loading, keeping subtitle and period label visible', async () => {
    const wrapper = mount(TotalAmountCard, {
      props: {
        amount: '12 500',
        subtitle: 'yearly spending',
        periodLabel: '2026',
        amountTestId: 'reports-total-amount',
        loading: true,
      },
    });

    expect(wrapper.find('[data-testid="total-amount-card"]').attributes('aria-busy')).toBe('true');
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(true);
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').attributes('aria-hidden')).toBe('true');
    expect(wrapper.find('[data-testid="reports-total-amount"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="total-amount-currency"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="total-amount-subtitle"]').text()).toBe('yearly spending');
    expect(wrapper.find('ion-chip').exists()).toBe(false);
    expect(wrapper.find('[data-testid="total-amount-period"]').text()).toBe('2026');

    await wrapper.setProps({ loading: false, amount: '45 000' });

    expect(wrapper.find('[data-testid="total-amount-card"]').attributes('aria-busy')).toBe('false');
    expect(wrapper.find('[data-testid="total-amount-skeleton"]').exists()).toBe(false);
    expect(wrapper.find('[data-testid="reports-total-amount"]').text()).toBe('45 000');
    expect(wrapper.find('[data-testid="total-amount-currency"]').text()).toContain('KGS');
  });
});
