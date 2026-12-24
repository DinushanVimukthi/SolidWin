"use client";

export interface AdminNotification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning";
  createdAt: string;
  read: boolean;
  href?: string;
}

const STORAGE_KEY = "solidwin_admin_notifications_v1";
const EVENT_NAME = "solidwin-admin-notifications";

const DEFAULT_NOTIFICATIONS: AdminNotification[] = [
  {
    id: "notif-welcome",
    title: "Workspace Ready",
    message: "Solidwin Admin Portal & Garage CDN integration are active.",
    type: "info",
    createdAt: new Date().toISOString(),
    read: false,
    href: "/admin/settings?tab=home",
  },
];

export function getAdminNotifications(): AdminNotification[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_NOTIFICATIONS));
      return DEFAULT_NOTIFICATIONS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_NOTIFICATIONS;
  } catch {
    return DEFAULT_NOTIFICATIONS;
  }
}

function saveNotifications(items: AdminNotification[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 30)));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // ignore storage errors
  }
}

export function pushAdminNotification(
  item: Omit<AdminNotification, "id" | "createdAt" | "read">
) {
  if (typeof window === "undefined") return;
  const current = getAdminNotifications();
  const next: AdminNotification = {
    ...item,
    id: `notif-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    createdAt: new Date().toISOString(),
    read: false,
  };
  saveNotifications([next, ...current]);
}

export function markNotificationRead(id: string) {
  const current = getAdminNotifications();
  saveNotifications(current.map((n) => (n.id === id ? { ...n, read: true } : n)));
}

export function markAllNotificationsRead() {
  const current = getAdminNotifications();
  saveNotifications(current.map((n) => ({ ...n, read: true })));
}

export function clearAdminNotifications() {
  saveNotifications([]);
}

export const ADMIN_NOTIFICATION_EVENT = EVENT_NAME;
