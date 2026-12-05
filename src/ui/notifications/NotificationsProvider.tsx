import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { AppState } from 'react-native';
import type { NotificationReconciler } from '../../platform/notificationScheduler';
import { useDataContext } from '../data/DataProvider';

export type PermissionStatus = 'granted' | 'denied' | 'undetermined';

export interface NotificationPermissions {
  getStatus(): Promise<PermissionStatus>;
  /** Shows the system prompt (only possible while the status is "undetermined"). */
  request(): Promise<PermissionStatus>;
}

type NotificationsContextValue = {
  /** Re-plans the rolling window from the saved reminders. Resolves false when scheduling failed. */
  reconcile: () => Promise<boolean>;
  permissions: NotificationPermissions;
};

const NotificationsContext = createContext<NotificationsContextValue | null>(null);

type NotificationsProviderProps = {
  reconciler: NotificationReconciler;
  permissions: NotificationPermissions;
  children: ReactNode;
};

/** Must be rendered inside DataProvider. Reconciles on open and whenever the app returns to the foreground (L5). */
export function NotificationsProvider({
  reconciler,
  permissions,
  children,
}: NotificationsProviderProps) {
  const { data } = useDataContext();

  const reconcile = useCallback(async () => {
    try {
      const reminders = await data.reminders.list({ statuses: ['active', 'snoozed'] });
      await reconciler.reconcile(reminders, new Date().toISOString());
      return true;
    } catch {
      return false;
    }
  }, [data, reconciler]);

  useEffect(() => {
    // The result only matters to flows that show a message; opening the app just retries quietly.
    void reconcile();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void reconcile();
    });
    return () => subscription.remove();
  }, [reconcile]);

  const value = useMemo(() => ({ reconcile, permissions }), [reconcile, permissions]);
  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}

export function useNotifications(): NotificationsContextValue {
  const value = useContext(NotificationsContext);
  if (!value) throw new Error('useNotifications deve ser usado dentro de NotificationsProvider.');
  return value;
}
