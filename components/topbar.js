"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 17h5l-1.4-1.4a2 2 0 0 1-.6-1.4V11a6 6 0 1 0-12 0v3.2a2 2 0 0 1-.6 1.4L4 17h5" />
      <path d="M10 17a2 2 0 0 0 4 0" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

export function Topbar() {
  const [open, setOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const dropdownRef = useRef(null);
  const notificationRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }

      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "light";
    setTheme(currentTheme);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("oms-theme", nextTheme);
  }

  return (
    <header className="topbar">
      <div className="search-box">
        {/* <input className="filter-input" type="text" placeholder="Search anything..." /> */}
      </div>

      <div className="topbar-right">
        <div className="profile-dropdown" ref={notificationRef}>
          <button
            className="icon-button"
            type="button"
            aria-label="Notifications"
            aria-haspopup="menu"
            aria-expanded={notificationOpen}
            onClick={() => setNotificationOpen((value) => !value)}
          >
            <BellIcon />
            <span className="icon-badge">3</span>
          </button>

          {notificationOpen ? (
            <div className="notification-menu" role="menu">
              <div className="notification-menu__header">
                <strong>Notifications</strong>
                <span>3 New</span>
              </div>
              <div className="notification-item">
                <strong>API Down alert</strong>
                <p>OMS core API availability dropped below threshold.</p>
                <small>2 mins ago</small>
              </div>
              <div className="notification-item">
                <strong>Queue backlog warning</strong>
                <p>Pending jobs exceeded 1,000 items on fulfillment queue.</p>
                <small>12 mins ago</small>
              </div>
              <div className="notification-item">
                <strong>SLA breach risk</strong>
                <p>Processing time is nearing the 5-minute breach target.</p>
                <small>18 mins ago</small>
              </div>
            </div>
          ) : null}
        </div>
        <button
          className="icon-button"
          type="button"
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          onClick={toggleTheme}
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          <span className="icon-dot" />
        </button>
        <div className="profile-dropdown" ref={dropdownRef}>
          <button
            className="profile-box profile-trigger"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-haspopup="menu"
            aria-expanded={open}
          >
            <div className="avatar">AS</div>
            <div className="profile-copy">
              <strong className="profile-name">Admin User</strong>
              <p className="muted">Super Admin</p>
            </div>
            <span className={`profile-caret${open ? " open" : ""}`}>⌄</span>
          </button>

          {open ? (
            <div className="profile-menu" role="menu">
              <button type="button" className="profile-menu__item profile-menu__button" onClick={toggleTheme}>
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
              <Link href="/" className="profile-menu__item" role="menuitem">
                Logout
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
