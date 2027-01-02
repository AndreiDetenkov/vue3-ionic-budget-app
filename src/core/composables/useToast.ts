import { toastController, type ToastOptions } from '@ionic/vue';
import { arrowUndoOutline } from 'ionicons/icons';

const activeUndoToasts = new Set<HTMLIonToastElement>();
let flushEpoch = 0;

export async function dismissUndoToasts(): Promise<void> {
  flushEpoch += 1;
  if (activeUndoToasts.size === 0) return;

  const toasts = Array.from(activeUndoToasts);
  activeUndoToasts.clear();
  await Promise.allSettled(toasts.map((toast) => toast.dismiss(undefined, 'flush')));
}

export function useToast() {
  const showToast = async (options: ToastOptions) => {
    const toast = await toastController.create({
      duration: 2000,
      position: 'top',
      ...options,
    });
    await toast.present();
    return toast;
  };

  const showErrorToast = (message: string, options?: Omit<ToastOptions, 'message' | 'color'>) => {
    return showToast({
      message,
      color: 'danger',
      ...options,
    });
  };

  const showSuccessToast = (message: string, options?: Omit<ToastOptions, 'message' | 'color'>) => {
    return showToast({
      message,
      color: 'success',
      ...options,
    });
  };

  const showUndoToast = async (
    message: string,
    options?: Omit<ToastOptions, 'message' | 'buttons' | 'cssClass' | 'htmlAttributes'> & { undoText?: string },
  ) => {
    const { undoText = 'Undo', ...rest } = options ?? {};
    const epochAtStart = flushEpoch;
    const toast = await toastController.create({
      duration: 5000,
      position: 'top',
      ...rest,
      message,
      cssClass: 'ds-toast-undo',
      buttons: [
        {
          text: undoText,
          icon: arrowUndoOutline,
          role: 'cancel',
          htmlAttributes: { 'data-testid': 'toast-undo-btn' },
        },
      ],
    });

    if (flushEpoch !== epochAtStart) {
      await toast.dismiss(undefined, 'flush').catch(() => {});
      return toast;
    }

    const cleanup = () => {
      activeUndoToasts.delete(toast);
    };
    activeUndoToasts.add(toast);
    void toast.onDidDismiss().then(cleanup, cleanup);

    try {
      await toast.present();
    } catch (err) {
      cleanup();
      throw err;
    }

    return toast;
  };

  return {
    showToast,
    showErrorToast,
    showSuccessToast,
    showUndoToast,
  };
}
