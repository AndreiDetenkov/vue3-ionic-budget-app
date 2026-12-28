import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { IonInput, loadingController } from '@ionic/vue';
import { createInMemoryStorage, setStorage } from '@/core/storage';
import { useCategoryStore } from '@/modules/categories';
import { useTransactionStore } from '@/modules/transactions';
import AddTransactionForm from './AddTransactionForm.vue';

const routerPushMock = vi.fn().mockResolvedValue(undefined);
const showErrorToastMock = vi.fn();

vi.mock('vue-router', () => ({
  useRouter: () => ({
    push: routerPushMock,
  }),
}));

vi.mock('@/core/composables/useToast', () => ({
  useToast: () => ({
    showErrorToast: showErrorToastMock,
  }),
}));

describe('AddTransactionForm', () => {
  beforeEach(async () => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
    vi.spyOn(loadingController, 'create').mockResolvedValue({
      present: vi.fn().mockResolvedValue(undefined),
      dismiss: vi.fn().mockResolvedValue(true),
    } as never);

    setStorage(
      createInMemoryStorage({
        categories: [{ id: 'cat-food', title: 'Food', icon: 'food' }],
      }),
    );
    await useCategoryStore().getCategoryList();
  });

  it('renders amount input with placeholder "0", KGS suffix, and labels associated with inputs', () => {
    const wrapper = mount(AddTransactionForm);

    const amountInput = wrapper.findComponent<typeof IonInput>('[data-testid="add-amount-input"]');
    const nameInput = wrapper.findComponent<typeof IonInput>('[data-testid="add-name-input"]');
    expect(amountInput.props('placeholder')).toBe('0');
    expect(wrapper.find('.amount-currency').text()).toBe('KGS');

    const amountLabel = wrapper.find(`label[for="${amountInput.attributes('id')}"]`);
    const nameLabel = wrapper.find(`label[for="${nameInput.attributes('id')}"]`);
    expect(amountLabel.exists()).toBe(true);
    expect(nameLabel.exists()).toBe(true);
    expect(amountInput.attributes('aria-labelledby')).toBe(amountLabel.attributes('id'));
    expect(nameInput.attributes('aria-labelledby')).toBe(nameLabel.attributes('id'));
  });

  it('shows validation toast when required fields are empty and creates transaction when valid', async () => {
    const wrapper = mount(AddTransactionForm);

    await wrapper.find('form').trigger('submit');
    await flushPromises();
    expect(showErrorToastMock).toHaveBeenCalledWith('There are fields that are not filled in!');

    const amountInput = wrapper.findComponent<typeof IonInput>('[data-testid="add-amount-input"]');
    const nameInput = wrapper.findComponent<typeof IonInput>('[data-testid="add-name-input"]');
    await amountInput.vm.$emit('update:modelValue', '450');
    await wrapper.find('[data-testid="category-card-food"]').trigger('click');
    await nameInput.vm.$emit('update:modelValue', 'Coffee');

    await wrapper.find('form').trigger('submit');
    await flushPromises();

    const transactionStore = useTransactionStore();
    await transactionStore.getTransactionsByRange('year');
    expect(transactionStore.transactions).toHaveLength(1);
    expect(transactionStore.transactions[0]).toMatchObject({
      name: 'Coffee',
      value: 450,
      categoryId: 'cat-food',
    });
    expect(routerPushMock).toHaveBeenCalledWith('/tabs/transactions');
  });
});
