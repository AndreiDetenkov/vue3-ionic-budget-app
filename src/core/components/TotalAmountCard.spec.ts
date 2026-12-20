import { describe, expect, it } from 'vitest';
import { mount } from '@vue/test-utils';
import TotalAmountCard from './TotalAmountCard.vue';

describe('TotalAmountCard.vue', () => {
  it('renders subtitle, formatted amount with KGS suffix, period chip, and optional amount test id', () => {
    const wrapper = mount(TotalAmountCard, {
      props: {
        amount: '12 500',
        subtitle: 'monthly spending',
        periodLabel: 'October 2026',
        amountTestId: 'reports-total-amount',
      },
    });

    expect(wrapper.find('ion-card-subtitle').text()).toBe('monthly spending');
    expect(wrapper.find('[data-testid="reports-total-amount"]').text()).toBe('12 500');
    expect(wrapper.find('.currency').text()).toContain('KGS');
    expect(wrapper.find('ion-chip').text()).toBe('October 2026');
  });
});
