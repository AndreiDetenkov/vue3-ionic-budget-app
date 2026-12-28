import { beforeEach, describe, expect, it } from 'vitest';
import { mount, type DOMWrapper } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createInMemoryStorage, setStorage } from '@/core/storage';
import UiCategoryAvatar from '@/core/components/ui/UiCategoryAvatar.vue';
import { useCategoryStore } from '@/modules/categories';
import CategoriesForm from './CategoriesForm.vue';

function getCheckedStates(radios: DOMWrapper<Element>[]): string[] {
  return radios.map((radio) => radio.attributes('aria-checked') ?? '');
}

describe('CategoriesForm', () => {
  beforeEach(async () => {
    setActivePinia(createPinia());
    setStorage(
      createInMemoryStorage({
        categories: [
          { id: 'cat-1', title: 'Food', icon: 'food' },
          { id: 'cat-2', title: 'Health', icon: 'health' },
          { id: 'cat-3', title: 'Transportation', icon: 'transportation' },
        ],
      }),
    );
    const categoryStore = useCategoryStore();
    await categoryStore.getCategoryList();
  });

  it('renders a radiogroup with radio buttons, UiCategoryAvatar, data-testid, and checked state matching modelValue', () => {
    const wrapper = mount(CategoriesForm, {
      props: {
        modelValue: 'cat-2',
      },
    });

    const group = wrapper.find('[role="radiogroup"]');
    expect(group.exists()).toBe(true);
    expect(group.attributes('aria-label')).toBe('Category');

    const radios = wrapper.findAll('button[role="radio"]');
    expect(radios).toHaveLength(3);
    expect(radios[0].attributes('type')).toBe('button');
    expect(radios[0].attributes('data-testid')).toBe('category-card-food');
    expect(radios[1].attributes('data-testid')).toBe('category-card-health');
    expect(radios[2].attributes('data-testid')).toBe('category-card-transportation');
    expect(radios[0].find('.card-title').text()).toBe('Food');
    expect(radios[1].find('.card-title').text()).toBe('Health');
    expect(getCheckedStates(radios)).toEqual(['false', 'true', 'false']);
    expect(radios.map((radio) => radio.attributes('tabindex'))).toEqual(['-1', '0', '-1']);

    const avatars = wrapper.findAllComponents(UiCategoryAvatar);
    expect(avatars).toHaveLength(3);
    expect(avatars[0].props('icon')).toBe('food');
    expect(avatars[1].props('icon')).toBe('health');
  });

  it('updates v-model on click, stays selected on repeated click, and clears selection when modelValue resets', async () => {
    const wrapper = mount(CategoriesForm, {
      props: {
        modelValue: '',
        'onUpdate:modelValue': (id: string) => {
          void wrapper.setProps({ modelValue: id });
        },
      },
    });

    const radios = wrapper.findAll('button[role="radio"]');
    expect(getCheckedStates(radios)).toEqual(['false', 'false', 'false']);
    expect(radios.map((radio) => radio.attributes('tabindex'))).toEqual(['0', '-1', '-1']);

    await radios[0].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['cat-1']);
    expect(getCheckedStates(radios)).toEqual(['true', 'false', 'false']);

    await radios[0].trigger('click');
    expect(getCheckedStates(radios)).toEqual(['true', 'false', 'false']);

    await radios[1].trigger('click');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['cat-2']);
    expect(getCheckedStates(radios)).toEqual(['false', 'true', 'false']);

    await wrapper.setProps({ modelValue: '' });
    expect(getCheckedStates(radios)).toEqual(['false', 'false', 'false']);
  });

  it('supports arrow key navigation with wrap-around and moves focus to the newly selected radio', async () => {
    const wrapper = mount(CategoriesForm, {
      attachTo: document.body,
      props: {
        modelValue: 'cat-1',
        'onUpdate:modelValue': (id: string) => {
          void wrapper.setProps({ modelValue: id });
        },
      },
    });

    try {
      const radios = wrapper.findAll('button[role="radio"]');

      await radios[0].trigger('keydown', { key: 'ArrowRight' });
      expect(getCheckedStates(radios)).toEqual(['false', 'true', 'false']);
      expect(document.activeElement).toBe(radios[1].element);

      await radios[1].trigger('keydown', { key: 'ArrowDown' });
      expect(getCheckedStates(radios)).toEqual(['false', 'false', 'true']);
      expect(document.activeElement).toBe(radios[2].element);

      // Wraps from last to first
      await radios[2].trigger('keydown', { key: 'ArrowRight' });
      expect(getCheckedStates(radios)).toEqual(['true', 'false', 'false']);
      expect(document.activeElement).toBe(radios[0].element);

      // Wraps from first to last
      await radios[0].trigger('keydown', { key: 'ArrowLeft' });
      expect(getCheckedStates(radios)).toEqual(['false', 'false', 'true']);
      expect(document.activeElement).toBe(radios[2].element);

      await radios[2].trigger('keydown', { key: 'ArrowUp' });
      expect(getCheckedStates(radios)).toEqual(['false', 'true', 'false']);
      expect(document.activeElement).toBe(radios[1].element);
    } finally {
      wrapper.unmount();
    }
  });
});
