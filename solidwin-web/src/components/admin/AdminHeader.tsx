"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronRight, Globe, Moon, Sun, CheckCheck, Trash2 } from "lucide-react";
import { useAdminTheme } from "./AdminThemeContext";
import {
  ADMIN_NOTIFICATION_EVENT,
  clearAdminNotifications,
  getAdminNotifications,
  markAllNotificationsRead,
  markNotificationRead,
  type AdminNotification,
} from "@/lib/admin/notifications";
import styles from "./AdminHeader.module.css";

interface AdminHeaderProps {
  title?: string;
  description?: string;
}

export function AdminHeader({ title, description }: AdminHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useAdminTheme();

  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => setNotifications(getAdminNotifications());
    sync();
    window.addEventListener(ADMIN_NOTIFICATION_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(ADMIN_NOTIFICATION_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Extract breadcrumb label from pathname
  const segments = pathname.split("/").filter(Boolean);
  const currentSection = segments.length > 1 ? segments[segments.length - 1] : "overview";
  const formattedSection = currentSection
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.breadcrumbs}>
          <span className={styles.crumbRoot}>Solidwin Workspace</span>
          <ChevronRight size={14} className={styles.crumbArrow} />
          <span className={styles.crumbCurrent}>{formattedSection}</span>
        </div>
        {title && (
          <div className={styles.headingGroup}>
            <h1 className={styles.pageTitle}>{title}</h1>
            {description && <p className={styles.pageDescription}>{description}</p>}
          </div>
        )}
      </div>

      <div className={styles.right}>
        {/* Public Website Link */}
        <Link href="/" className={styles.siteLink} target="_blank" title="Open Public Website">
          <Globe size={16} />
          <span>Website</span>
        </Link>

        {/* Dark / Light Mode Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className={styles.iconButton}
          title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          aria-label="Toggle dark mode"
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Notification Bell & Dropdown */}
        <div className={styles.bellWrapper} ref={popoverRef}>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className={styles.iconButton}
            title="Notifications"
            aria-label={`Notifications (${unreadCount} unread)`}
          >
            <Bell size={17} />
            {unreadCount > 0 && <span className={styles.bellDot} />}
          </button>

          {open && (
            <div className={styles.notifPopover}>
              <div className={styles.notifHeader}>
                <span className={styles.notifTitle}>
                  Notifications {unreadCount > 0 && `(${unreadCount})`}
                </span>
                <div className={styles.notifActions}>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className={styles.notifActionBtn}
                      title="Mark all as read"
                    >
                      <CheckCheck size={13} />
                      <span>Read all</span>
                    </button>
                  )}
                  {notifications.length > 0 && (
                    <button
                      type="button"
                      onClick={clearAdminNotifications}
                      className={styles.notifActionBtn}
                      title="Clear all notifications"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>

              <div className={styles.notifList}>
                {notifications.length === 0 ? (
                  <div className={styles.notifEmpty}>No notifications right now.</div>
                ) : (
                  notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        markNotificationRead(item.id);
                        setOpen(false);
                        if (item.href) router.push(item.href);
                      }}
                      className={`${styles.notifItem} ${!item.read ? styles.notifItemUnread : ""}`}
                    >
                      <div className={styles.notifItemTop}>
                        <span className={styles.notifItemTitle}>{item.title}</span>
                        {!item.read && <span className={styles.unreadPill} />}
                      </div>
                      <p className={styles.notifItemMsg}>{item.message}</p>
                      <span className={styles.notifItemTime}>
                        {new Date(item.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
