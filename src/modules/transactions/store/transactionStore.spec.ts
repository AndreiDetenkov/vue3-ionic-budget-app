import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import dayjs from 'dayjs';
import { createInMemoryStorage, setStorage, type Category } from '@/core/storage';
import { useReportStore } from '@/modules/reports';
import { useTransactionStore } from './transactionStore';

const foodCategory: Category = { id: 'cat-food', title: 'Food', icon: 'food' };
const housingCategory: Category = { id: 'cat-housing', title: 'Housing', icon: 'housing' };

describe('useTransactionStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it('loads Transactions for the selected Date Range, sorts them newest-first, and computes total, recentTransactions, and transactionsByDate', async () => {
    const todayIso = dayjs().hour(10).minute(0).second(0).millisecond(0).toISOString();
    const yesterdayIso = dayjs().subtract(1, 'day').hour(12).minute(0).second(0).millisecond(0).toISOString();
    const lastYearIso = dayjs().subtract(1, 'year').toISOString();

    setStorage(
      createInMemoryStorage({
        categories: [foodCategory, housingCategory],
        transactions: [
          {
            id: 'tx-yesterday',
            name: 'Groceries',
            value: 150,
            createdAt: yesterdayIso,
            categoryId: foodCategory.id,
            category: foodCategory,
          },
          {
            id: 'tx-today',
            name: 'Coffee',
            value: 50,
            createdAt: todayIso,
            categoryId: foodCategory.id,
            category: foodCategory,
          },
          {
            id: 'tx-old',
            name: 'Old Rent',
            value: 1000,
            createdAt: lastYearIso,
            categoryId: housingCategory.id,
            category: housingCategory,
          },
        ],
      }),
    );

    const store = useTransactionStore();
    expect(store.total).toBe(0);
    expect(store.recentTransactions).toEqual({ today: [], yesterday: [] });
    expect(store.transactionsByDate).toEqual({});

    await store.getTransactionsByRange('year');

    expect(store.loading).toBe(false);
    expect(store.error).toBeNull();
    expect(store.transactions.map((t) => t.id)).toEqual(['tx-today', 'tx-yesterday']);
    expect(store.total).toBe(200);
    expect(store.recentTransactions.today.map((t) => t.id)).toEqual(['tx-today']);
    expect(store.recentTransactions.yesterday.map((t) => t.id)).toEqual(['tx-yesterday']);
    expect(Object.keys(store.transactionsByDate)).toContain(todayIso.split('T')[0]);
  });

  it('creates, updates, and removes a Transaction using camelCase domain inputs and refreshes the current Date Range', async () => {
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory, housingCategory],
      }),
    );

    const store = useTransactionStore();

    const createResult = await store.createTransaction({
      name: 'Lunch',
      value: 120,
      categoryId: foodCategory.id,
    });

    expect(createResult).toEqual({ success: true });
    expect(store.creating).toBe(false);
    expect(store.error).toBeNull();
    expect(store.transactions).toHaveLength(1);
    expect(store.transactions[0]).toMatchObject({
      name: 'Lunch',
      value: 120,
      categoryId: foodCategory.id,
      category: foodCategory,
    });

    const createdId = store.transactions[0].id;
    const updateResult = await store.updateTransaction({
      id: createdId,
      name: 'Team Lunch',
      value: 250,
      categoryId: housingCategory.id,
    });

    expect(updateResult).toEqual({ success: true });
    expect(store.loading).toBe(false);
    expect(store.transactions[0]).toMatchObject({
      id: createdId,
      name: 'Team Lunch',
      value: 250,
      categoryId: housingCategory.id,
      category: housingCategory,
    });

    const removeResult = await store.removeTransaction(createdId);
    expect(removeResult).toEqual({ success: true });
    expect(store.loading).toBe(false);
    expect(store.transactions).toEqual([]);
  });

  it('records an Error and returns { success: false } when creating or updating a Transaction fails', async () => {
    setStorage(
      createInMemoryStorage({
        categories: [foodCategory],
      }),
    );

    const store = useTransactionStore();

    const createResult = await store.createTransaction({
      name: 'Mystery expense',
      value: 99,
      categoryId: 'unknown-category',
    });

    expect(createResult).toEqual({ success: false });
    expect(store.creating).toBe(false);
    expect(store.error).toBeInstanceOf(Error);
    expect(store.error?.message).toContain('unknown-category');

    const updateResult = await store.updateTransaction({
      id: 'missing-tx',
      name: 'Ghost',
      value: 10,
      categoryId: foodCategory.id,
    });
    expect(updateResult).toEqual({ success: false });
    expect(store.loading).toBe(false);
    expect(store.error).toBeInstanceOf(Error);
    expect(store.error?.message).toContain('missing-tx');
  });

  it('records an Error and returns { success: false } when removing a Transaction fails', async () => {
    const errorStorage = createInMemoryStorage({ categories: [foodCategory] });
    errorStorage.removeTransaction = async () => {
      throw new Error('Database delete constraint error');
    };
    setStorage(errorStorage);

    const store = useTransactionStore();
    const removeResult = await store.removeTransaction('tx-1');

    expect(removeResult).toEqual({ success: false });
    expect(store.loading).toBe(false);
    expect(store.error).toBeInstanceOf(Error);
    expect(store.error?.message).toContain('Database delete constraint error');
  });

  it('does not expose global mutable transactionItems draft or setTransactionItems in store interface', () => {
    const store = useTransactionStore();
    expect('transactionItems' in store).toBe(false);
    expect('setTransactionItems' in store).toBe(false);
  });

  it('stages removal optimistically without touching storage and restores cleanly on undo', async () => {
    const todayIso = dayjs().hour(10).minute(0).second(0).millisecond(0).toISOString();
    const yesterdayIso = dayjs().subtract(1, 'day').hour(12).minute(0).second(0).millisecond(0).toISOString();

    const storage = createInMemoryStorage({
      categories: [foodCategory, housingCategory],
      transactions: [
        {
          id: 'tx-today',
          name: 'Coffee',
          value: 50,
          createdAt: todayIso,
          categoryId: foodCategory.id,
          category: foodCategory,
        },
        {
          id: 'tx-yesterday',
          name: 'Groceries',
          value: 150,
          createdAt: yesterdayIso,
          categoryId: housingCategory.id,
          category: housingCategory,
        },
      ],
    });
    const removeSpy = vi.spyOn(storage, 'removeTransaction');
    setStorage(storage);

    const store = useTransactionStore();
    await store.getTransactionsByRange('month');

    expect(store.stageTransactionRemoval('tx-today')).toBe(true);
    expect(store.stageTransactionRemoval('tx-today')).toBe(false);
    expect(store.transactions.map((t) => t.id)).toEqual(['tx-yesterday']);
    expect(store.recentTransactions.today).toEqual([]);
    expect(store.recentTransactions.yesterday.map((t) => t.id)).toEqual(['tx-yesterday']);
    expect(Object.keys(store.transactionsByDate)).not.toContain(todayIso.split('T')[0]);
    expect(store.total).toBe(150);
    expect(removeSpy).not.toHaveBeenCalled();

    store.undoTransactionRemoval('tx-today');
    expect(store.transactions.map((t) => t.id)).toEqual(['tx-today', 'tx-yesterday']);
    expect(store.total).toBe(200);
    expect(removeSpy).not.toHaveBeenCalled();
  });

  it('commits staged removal silently, refreshes reports, and deduplicates repeat commits', async () => {
    const todayIso = dayjs().hour(10).minute(0).second(0).millisecond(0).toISOString();
    const storage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [
        {
          id: 'tx-1',
          name: 'Coffee',
          value: 100,
          createdAt: todayIso,
          categoryId: foodCategory.id,
          category: foodCategory,
        },
      ],
    });
    const removeSpy = vi.spyOn(storage, 'removeTransaction');
    setStorage(storage);

    const store = useTransactionStore();
    const reportStore = useReportStore();
    const refreshReportsSpy = vi.spyOn(reportStore, 'refreshReports');
    await store.getTransactionsByRange('month');

    store.stageTransactionRemoval('tx-1');
    const commitPromise = store.commitTransactionRemoval('tx-1');
    const duplicatePromise = store.commitTransactionRemoval('tx-1');
    expect(store.loading).toBe(false);

    const [firstResult, secondResult] = await Promise.all([commitPromise, duplicatePromise]);
    expect(firstResult).toEqual({ success: true });
    expect(secondResult).toEqual({ success: true });
    expect(removeSpy).toHaveBeenCalledTimes(1);
    expect(removeSpy).toHaveBeenCalledWith('tx-1');
    expect(refreshReportsSpy).toHaveBeenCalledTimes(1);
    expect(store.loading).toBe(false);
    expect(store.transactions).toEqual([]);
    expect(store.pendingRemovalIds.size).toBe(0);

    // After commit finishes, calling commit again is a no-op
    expect(await store.commitTransactionRemoval('tx-1')).toEqual({ success: true });
    expect(removeSpy).toHaveBeenCalledTimes(1);
  });

  it('restores transaction and returns { success: false } when commitTransactionRemoval fails', async () => {
    const todayIso = dayjs().hour(10).minute(0).second(0).millisecond(0).toISOString();
    const storage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [
        {
          id: 'tx-1',
          name: 'Coffee',
          value: 100,
          createdAt: todayIso,
          categoryId: foodCategory.id,
          category: foodCategory,
        },
      ],
    });
    vi.spyOn(storage, 'removeTransaction').mockRejectedValueOnce(new Error('IndexedDB write failed'));
    setStorage(storage);

    const store = useTransactionStore();
    await store.getTransactionsByRange('month');

    store.stageTransactionRemoval('tx-1');
    expect(store.transactions).toEqual([]);
    expect(store.total).toBe(0);

    const result = await store.commitTransactionRemoval('tx-1');
    expect(result).toEqual({ success: false });
    expect(store.error?.message).toContain('IndexedDB write failed');
    expect(store.transactions.map((t) => t.id)).toEqual(['tx-1']);
    expect(store.total).toBe(100);
    expect(store.pendingRemovalIds.size).toBe(0);
  });

  it('tracks multiple staged removals independently and flushes remaining pending removals', async () => {
    const todayIso = dayjs().hour(10).minute(0).second(0).millisecond(0).toISOString();
    const storage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [
        {
          id: 'tx-1',
          name: 'One',
          value: 100,
          createdAt: todayIso,
          categoryId: foodCategory.id,
          category: foodCategory,
        },
        {
          id: 'tx-2',
          name: 'Two',
          value: 200,
          createdAt: todayIso,
          categoryId: foodCategory.id,
          category: foodCategory,
        },
        {
          id: 'tx-3',
          name: 'Three',
          value: 300,
          createdAt: todayIso,
          categoryId: foodCategory.id,
          category: foodCategory,
        },
      ],
    });
    const removeSpy = vi.spyOn(storage, 'removeTransaction');
    setStorage(storage);

    const store = useTransactionStore();
    const reportStore = useReportStore();
    const refreshReportsSpy = vi.spyOn(reportStore, 'refreshReports');
    await store.getTransactionsByRange('month');

    store.stageTransactionRemoval('tx-1');
    store.stageTransactionRemoval('tx-2');
    store.stageTransactionRemoval('tx-3');
    expect(store.transactions).toEqual([]);
    expect(store.total).toBe(0);

    store.undoTransactionRemoval('tx-2');
    expect(store.transactions.map((t) => t.id)).toEqual(['tx-2']);
    expect(store.total).toBe(200);

    const inFlight = store.commitTransactionRemoval('tx-1', { skipReportRefresh: true });
    await Promise.all([inFlight, store.flushPendingRemovals()]);

    expect(removeSpy).toHaveBeenCalledTimes(2);
    expect(removeSpy).toHaveBeenCalledWith('tx-1');
    expect(removeSpy).toHaveBeenCalledWith('tx-3');
    expect(removeSpy).not.toHaveBeenCalledWith('tx-2');
    expect(refreshReportsSpy).toHaveBeenCalledTimes(1);
    expect(store.transactions.map((t) => t.id)).toEqual(['tx-2']);
    expect(store.total).toBe(200);
    expect(store.pendingRemovalIds.size).toBe(0);
  });

  it('surfaces failed background flush result to a subsequent commitTransactionRemoval call', async () => {
    const todayIso = dayjs().hour(10).minute(0).second(0).millisecond(0).toISOString();
    const storage = createInMemoryStorage({
      categories: [foodCategory],
      transactions: [
        {
          id: 'tx-fail',
          name: 'Coffee',
          value: 100,
          createdAt: todayIso,
          categoryId: foodCategory.id,
          category: foodCategory,
        },
      ],
    });
    vi.spyOn(storage, 'removeTransaction').mockRejectedValueOnce(new Error('Disk full'));
    setStorage(storage);

    const store = useTransactionStore();
    await store.getTransactionsByRange('month');

    store.stageTransactionRemoval('tx-fail');
    await store.flushPendingRemovals();

    // Transaction is restored locally
    expect(store.transactions.map((t) => t.id)).toEqual(['tx-fail']);
    expect(store.pendingRemovalIds.size).toBe(0);

    // Late toast onDidDismiss('flush') still observes { success: false } once
    expect(await store.commitTransactionRemoval('tx-fail')).toEqual({ success: false });
    expect(await store.commitTransactionRemoval('tx-fail')).toEqual({ success: true });
  });
});
