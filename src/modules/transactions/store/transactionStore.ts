import { ref, shallowRef, computed } from 'vue';
import { defineStore } from 'pinia';
import dayjs, { type OpUnitType } from 'dayjs';

import { getRangeDates } from '@/core/utils/dates';
import {
  useStorage,
  toError,
  type CreateTransactionInput,
  type Transaction,
  type UpdateTransactionInput,
} from '@/core/storage';
import { useReportStore } from '@/modules/reports';

export interface CommitRemovalOptions {
  skipReportRefresh?: boolean;
}

export const useTransactionStore = defineStore('transactionStore', () => {
  const storage = useStorage();
  const rawTransactions = ref<Transaction[]>([]);
  const pendingRemovalIds = shallowRef<Set<string>>(new Set());
  const inFlightCommits = new Map<string, Promise<{ success: boolean }>>();
  const failedCommitIds = new Set<string>();
  const error = ref<Error | null>(null);
  const loading = ref<boolean>(false);
  const creating = ref<boolean>(false);
  const transactionsUnit = ref<OpUnitType>('month');
  let latestFetchId = 0;

  const transactions = computed<Transaction[]>(() => {
    if (pendingRemovalIds.value.size === 0) {
      return rawTransactions.value;
    }

    return rawTransactions.value.filter((item) => !pendingRemovalIds.value.has(item.id));
  });

  function addPendingRemovalId(id: string): void {
    const next = new Set(pendingRemovalIds.value);
    next.add(id);
    pendingRemovalIds.value = next;
  }

  function deletePendingRemovalId(id: string): void {
    if (!pendingRemovalIds.value.has(id)) return;
    const next = new Set(pendingRemovalIds.value);
    next.delete(id);
    pendingRemovalIds.value = next;
  }

  const total = computed<number>(() => {
    if (!transactions.value) return 0;

    return transactions.value.reduce((acc, item) => {
      return acc + item.value;
    }, 0);
  });

  const recentTransactions = computed<{ today: Transaction[]; yesterday: Transaction[] }>(() => {
    const todayStr = dayjs().format('YYYY-MM-DD');
    const yesterdayStr = dayjs().subtract(1, 'day').format('YYYY-MM-DD');

    const today: Transaction[] = [];
    const yesterday: Transaction[] = [];

    transactions.value.forEach((transaction) => {
      const date = dayjs(transaction.createdAt).format('YYYY-MM-DD');
      if (date === todayStr) {
        today.push(transaction);
      } else if (date === yesterdayStr) {
        yesterday.push(transaction);
      }
    });

    return { today, yesterday };
  });

  const transactionsByDate = computed<Record<string, Transaction[]>>(() => {
    return transactions.value.reduce(
      (acc, item) => {
        const date = item.createdAt.split('T')[0];
        if (!acc[date]) {
          acc[date] = [];
        }

        acc[date].push(item);
        return acc;
      },
      {} as Record<string, Transaction[]>,
    );
  });

  async function getTransactionsByRange(unit: OpUnitType): Promise<void> {
    const fetchId = ++latestFetchId;
    transactionsUnit.value = unit;
    const { startDate, endDate } = getRangeDates(unit);

    error.value = null;
    loading.value = true;

    try {
      const result = await storage.getTransactionsByRange({
        from: startDate,
        to: endDate,
      });
      if (fetchId === latestFetchId) {
        rawTransactions.value = result;
      }
    } catch (err) {
      if (fetchId === latestFetchId) {
        error.value = toError(err);
      }
    } finally {
      if (fetchId === latestFetchId) {
        loading.value = false;
      }
    }
  }

  async function createTransaction(payload: CreateTransactionInput): Promise<{ success: boolean }> {
    error.value = null;
    creating.value = true;

    try {
      await storage.createTransaction(payload);
      await getTransactionsByRange(transactionsUnit.value);
      return { success: true };
    } catch (err) {
      error.value = toError(err);
      return { success: false };
    } finally {
      creating.value = false;
    }
  }

  function stageTransactionRemoval(id: string): boolean {
    if (pendingRemovalIds.value.has(id) || inFlightCommits.has(id)) {
      return false;
    }
    failedCommitIds.delete(id);
    addPendingRemovalId(id);
    return true;
  }

  function undoTransactionRemoval(id: string): void {
    if (inFlightCommits.has(id) || !pendingRemovalIds.value.has(id)) {
      return;
    }
    deletePendingRemovalId(id);
  }

  function commitTransactionRemoval(id: string, options?: CommitRemovalOptions): Promise<{ success: boolean }> {
    const existing = inFlightCommits.get(id);
    if (existing) {
      return existing;
    }
    if (!pendingRemovalIds.value.has(id)) {
      if (failedCommitIds.delete(id)) {
        return Promise.resolve({ success: false });
      }
      return Promise.resolve({ success: true });
    }

    if (inFlightCommits.size === 0) {
      error.value = null;
    }

    const commitPromise = (async (): Promise<{ success: boolean }> => {
      try {
        await storage.removeTransaction(id);
      } catch (err) {
        failedCommitIds.add(id);
        deletePendingRemovalId(id);
        error.value = toError(err);
        return { success: false };
      }

      failedCommitIds.delete(id);
      rawTransactions.value = rawTransactions.value.filter((item) => item.id !== id);
      deletePendingRemovalId(id);

      if (!options?.skipReportRefresh) {
        await useReportStore().refreshReports();
      }
      return { success: true };
    })().finally(() => {
      inFlightCommits.delete(id);
    });

    inFlightCommits.set(id, commitPromise);
    return commitPromise;
  }

  async function flushPendingRemovals(): Promise<void> {
    const ids = Array.from(pendingRemovalIds.value);
    if (ids.length === 0) return;

    const results = await Promise.allSettled(
      ids.map((id) => commitTransactionRemoval(id, { skipReportRefresh: true })),
    );
    const anySucceeded = results.some((r) => r.status === 'fulfilled' && r.value.success);
    if (anySucceeded) {
      await useReportStore().refreshReports();
    }
  }

  async function removeTransaction(id: string): Promise<{ success: boolean }> {
    error.value = null;
    loading.value = true;

    try {
      await storage.removeTransaction(id);
      failedCommitIds.delete(id);
      deletePendingRemovalId(id);
      await getTransactionsByRange(transactionsUnit.value);
      return { success: true };
    } catch (err) {
      error.value = toError(err);
      return { success: false };
    } finally {
      loading.value = false;
    }
  }

  async function updateTransaction(payload: UpdateTransactionInput): Promise<{ success: boolean }> {
    error.value = null;
    loading.value = true;

    try {
      await storage.updateTransaction(payload);
      await getTransactionsByRange(transactionsUnit.value);
      return { success: true };
    } catch (err) {
      error.value = toError(err);
      return { success: false };
    } finally {
      loading.value = false;
    }
  }

  return {
    transactions,
    pendingRemovalIds,
    error,
    loading,
    creating,
    transactionsUnit,
    total,
    recentTransactions,
    transactionsByDate,
    getTransactionsByRange,
    createTransaction,
    stageTransactionRemoval,
    undoTransactionRemoval,
    commitTransactionRemoval,
    flushPendingRemovals,
    removeTransaction,
    updateTransaction,
  };
});
