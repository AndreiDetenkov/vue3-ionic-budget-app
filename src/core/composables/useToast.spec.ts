import { beforeEach, describe, expect, it, vi } from 'vitest';
import { toastController } from '@ionic/vue';
import { arrowUndoOutline } from 'ionicons/icons';
import { dismissUndoToasts, useToast } from './useToast';

function createMockToast() {
  let resolveDismiss!: (detail: { role?: string }) => void;
  const dismissPromise = new Promise<{ role?: string }>((resolve) => {
    resolveDismiss = resolve;
  });

  const toast = {
    present: vi.fn().mockResolvedValue(undefined),
    dismiss: vi.fn().mockImplementation(async (_data?: unknown, role?: string) => {
      resolveDismiss({ role });
      return true;
    }),
    onDidDismiss: vi.fn(() => dismissPromise),
  };

  return { toast, resolveDismiss };
}

describe('useToast', () => {
  beforeEach(async () => {
    vi.restoreAllMocks();
    await dismissUndoToasts();
  });

  it('presents default, error, and success toasts with top positioning', async () => {
    const mock = createMockToast();
    const createSpy = vi.spyOn(toastController, 'create').mockResolvedValue(mock.toast as any);
    const { showToast, showErrorToast, showSuccessToast } = useToast();

    await showToast({ message: 'Info' });
    expect(createSpy).toHaveBeenLastCalledWith({
      duration: 2000,
      position: 'top',
      message: 'Info',
    });

    await showErrorToast('Oops');
    expect(createSpy).toHaveBeenLastCalledWith({
      duration: 2000,
      position: 'top',
      message: 'Oops',
      color: 'danger',
    });

    await showSuccessToast('Saved');
    expect(createSpy).toHaveBeenLastCalledWith({
      duration: 2000,
      position: 'top',
      message: 'Saved',
      color: 'success',
    });

    expect(mock.toast.present).toHaveBeenCalledTimes(3);
  });

  it('presents an undo toast with DS v2 styling, 5s duration, and Undo cancel button', async () => {
    const mock = createMockToast();
    const createSpy = vi.spyOn(toastController, 'create').mockResolvedValue(mock.toast as any);
    const { showUndoToast } = useToast();

    const result = await showUndoToast('Transaction deleted');

    expect(result).toBe(mock.toast);
    expect(createSpy).toHaveBeenCalledWith({
      duration: 5000,
      position: 'top',
      message: 'Transaction deleted',
      cssClass: 'ds-toast-undo',
      buttons: [
        {
          text: 'Undo',
          icon: arrowUndoOutline,
          role: 'cancel',
          htmlAttributes: { 'data-testid': 'toast-undo-btn' },
        },
      ],
    });
    expect(mock.toast.present).toHaveBeenCalledTimes(1);

    mock.resolveDismiss({ role: 'timeout' });
  });

  it('dismisses only active undo toasts with flush role on dismissUndoToasts()', async () => {
    const regularToast = createMockToast();
    const alreadyDismissedUndo = createMockToast();
    const activeUndo = createMockToast();

    vi.spyOn(toastController, 'create')
      .mockResolvedValueOnce(regularToast.toast as any)
      .mockResolvedValueOnce(alreadyDismissedUndo.toast as any)
      .mockResolvedValueOnce(activeUndo.toast as any);

    const { showToast, showUndoToast } = useToast();

    await showToast({ message: 'Saved' });
    await showUndoToast('First deleted');
    alreadyDismissedUndo.resolveDismiss({ role: 'timeout' });
    await Promise.resolve();

    await showUndoToast('Second deleted');

    await dismissUndoToasts();

    expect(regularToast.toast.dismiss).not.toHaveBeenCalled();
    expect(alreadyDismissedUndo.toast.dismiss).not.toHaveBeenCalled();
    expect(activeUndo.toast.dismiss).toHaveBeenCalledWith(undefined, 'flush');

    // Second flush is a no-op
    await dismissUndoToasts();
    expect(activeUndo.toast.dismiss).toHaveBeenCalledTimes(1);
  });

  it('dismisses undo toast immediately when flushed while present() is in flight', async () => {
    const mock = createMockToast();
    let resolvePresent!: () => void;
    mock.toast.present.mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          resolvePresent = resolve;
        }),
    );
    vi.spyOn(toastController, 'create').mockResolvedValueOnce(mock.toast as any);

    const { showUndoToast } = useToast();
    const showPromise = showUndoToast('Transaction deleted');
    await Promise.resolve();

    await dismissUndoToasts();
    expect(mock.toast.dismiss).toHaveBeenCalledWith(undefined, 'flush');

    resolvePresent();
    await showPromise;
  });

  it('does not present undo toast if flushed while toastController.create() is pending', async () => {
    const mock = createMockToast();
    let resolveCreate!: (toast: unknown) => void;
    vi.spyOn(toastController, 'create').mockImplementationOnce(
      () =>
        new Promise<any>((resolve) => {
          resolveCreate = resolve;
        }),
    );

    const { showUndoToast } = useToast();
    const showPromise = showUndoToast('Transaction deleted');

    await dismissUndoToasts();
    resolveCreate(mock.toast);
    await showPromise;

    expect(mock.toast.present).not.toHaveBeenCalled();
    expect(mock.toast.dismiss).toHaveBeenCalledWith(undefined, 'flush');
  });
});
