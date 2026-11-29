import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import "./eventsDropdown.css";

const EventsDropdown = ({ memberNavState }) => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const menuId = useId();

  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    const handlePointerDown = (event) => {
      if (!dropdownRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <li
      className="dropdown"
      ref={dropdownRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          closeMenu();
        }
      }}
    >
      <button
        ref={triggerRef}
        className={`dropbtn${
          pathname === "/past-event" || pathname === "/upcoming-event"
            ? " is-active"
            : ""
        }`}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((open) => !open)}
      >
        {t.navigation.event}
      </button>
      <div
        className={`dropdown-content${isOpen ? " dropdown-content-open" : ""}`}
        id={menuId}
      >
        <Link
          to="/past-event"
          state={memberNavState}
          aria-current={pathname === "/past-event" ? "page" : undefined}
          onClick={closeMenu}
        >
          {t.navigation.events.past}
        </Link>
        <Link
          to="/upcoming-event"
          state={memberNavState}
          aria-current={pathname === "/upcoming-event" ? "page" : undefined}
          onClick={closeMenu}
        >
          {t.navigation.events.upcoming}
        </Link>
      </div>
    </li>
  );
};

export default EventsDropdown;
