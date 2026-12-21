import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import UiDateDivider from './UiDateDivider.vue';
import UiMoney from './UiMoney.vue';

describe('UiDateDivider.vue', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 8, 27, 12, 0, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders Today for the current date', () => {
    const wrapper = mount(UiDateDivider, {
      props: { date: new Date(2026, 8, 27, 9, 30, 0) },
    });

    expect(wrapper.find('.ui-date-divider__label').text()).toBe('Today');
    expect(wrapper.findComponent(UiMoney).exists()).toBe(false);
  });

  it('renders Yesterday for the previous day', () => {
    const wrapper = mount(UiDateDivider, {
      props: { date: new Date(2026, 8, 26, 18, 0, 0) },
    });

    expect(wrapper.find('.ui-date-divider__label').text()).toBe('Yesterday');
  });

  it('formats older dates as weekday, day and short month', () => {
    const wrapper = mount(UiDateDivider, {
      props: { date: new Date(2026, 8, 25, 14, 0, 0) },
    });

    expect(wrapper.find('.ui-date-divider__label').text()).toBe('Fri, 25 Sep');
  });

  it('renders optional daily total via UiMoney with sm size and without currency', () => {
    const wrapper = mount(UiDateDivider, {
      props: { date: new Date(2026, 8, 27, 10, 0, 0), total: 4250 },
    });

    const money = wrapper.findComponent(UiMoney);
    expect(money.exists()).toBe(true);
    expect(money.props()).toMatchObject({ value: 4250, size: 'sm', currency: false, tone: 'secondary' });
    expect(money.text()).toBe('4 250');
  });

  it('renders daily total even when total is 0', () => {
    const wrapper = mount(UiDateDivider, {
      props: { date: new Date(2026, 8, 27, 10, 0, 0), total: 0 },
    });

    const money = wrapper.findComponent(UiMoney);
    expect(money.exists()).toBe(true);
    expect(money.text()).toBe('0');
  });

  it('supports ISO string dates and falls back to raw input for invalid dates', () => {
    const isoWrapper = mount(UiDateDivider, {
      props: { date: '2026-09-25T14:00:00' },
    });
    expect(isoWrapper.find('.ui-date-divider__label').text()).toBe('Fri, 25 Sep');

    const invalidWrapper = mount(UiDateDivider, {
      props: { date: 'not-a-date' },
    });
    expect(invalidWrapper.find('.ui-date-divider__label').text()).toBe('not-a-date');
  });

  it('applies sticky modifier class when sticky is true', () => {
    const defaultWrapper = mount(UiDateDivider, {
      props: { date: new Date(2026, 8, 27, 10, 0, 0) },
    });
    expect(defaultWrapper.classes()).not.toContain('ui-date-divider--sticky');

    const stickyWrapper = mount(UiDateDivider, {
      props: { date: new Date(2026, 8, 27, 10, 0, 0), sticky: true },
    });
    expect(stickyWrapper.classes()).toContain('ui-date-divider--sticky');
  });
});
