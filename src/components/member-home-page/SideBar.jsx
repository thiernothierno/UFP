import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import supabase from "../../lib/supabase";
import { useLanguage } from "../context/LanguageContext";
import "./sideBar.css";

const SideBar = ({ member }) => {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [expandedItems, setExpandedItems] = useState(() => new Set());
  const [signOutError, setSignOutError] = useState("");
  const [isSigningOut, setIsSigningOut] = useState(false);

  const navigationItems = [
    {
      id: "payments",
      label: t.active_member.menu.payment,
      links: [
        {
          label: t.member_payments.all_payments.monthly_payment,
          to: "/user-login/records?view=payments",
        },
        {
          label: t.member_payments.all_infractions.infraction,
          to: "/user-login/records?view=infractions",
        },
        {
          label: t.member_payments.all_summary.summary,
          to: "/user-login/records?view=summary",
        },
      ],
    },
    {
      id: "rules",
      label: t.active_member.menu.rules,
      links: [
        { label: t.all_rules.topic_1, to: "/user-login/rules" },
        { label: t.all_rules.topic_2, to: "/user-login/ruling-schedule" },
      ],
    },
    {
      id: "meetings",
      label: t.active_member.menu.meeting_and_assistance,
      links: [
        { label: t.info.meeting, to: "/user-login/meetings" },
        { label: t.info.agenda, to: "/user-login/agenda" },
        { label: t.info.assistance, to: "/user-login/assistance" },
      ],
    },
    {
      id: "meeting-summary",
      label: t.active_member.menu.meeting_summary,
      links: [
        { label: t.info.meeting_summary, to: "/user-login/meeting-summary" },
      ],
    },
    {
      id: "withdrawal",
      label: t.active_member.menu.withdrawal,
      links: [
        {
          label: t.active_member.menu.withdrawal,
          to: "/user-login/withdrawal",
        },
      ],
    },
    {
      id: "membership",
      label: t.active_member.menu.membership,
      links: [
        {
          label: t.active_member.sidebar.membership_agreement,
          to: "https://docs.google.com/document/d/1qR_DgCPdFVM3dMdtPQyuhf0rreUtRG3zRjtmSj-ww3I/edit?usp=sharing",
        },
      ],
    },
    {
      id: "account",
      label: t.active_member.menu.account,
      links: [],
    },
  ];

  async function handleSignOut() {
    setIsSigningOut(true);
    setSignOutError("");

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        setSignOutError(
          `${t.account.sign_out_error_prefix} ${error.message}`,
        );
        return;
      }

      navigate("/", { replace: true });
    } catch (error) {
      setSignOutError(
        error instanceof Error
          ? `${t.account.sign_out_error_prefix} ${error.message}`
          : t.account.sign_out_error_unexpected,
      );
    } finally {
      setIsSigningOut(false);
    }
  }

  function toggleItem(id) {
    setExpandedItems((currentItems) => {
      const nextItems = new Set(currentItems);
      if (nextItems.has(id)) {
        nextItems.delete(id);
      } else {
        nextItems.add(id);
      }
      return nextItems;
    });
  }

  return (
    <nav
      className="member-sidebar"
      id="member-sidebar"
      aria-label={t.active_member.sidebar.navigation_label}
    >
      <h2 className="sidebar-heading">{t.active_member.member_home}</h2>
      <ul className="member-navigation">
        {navigationItems.map(({ id, label, links }, index) => {
          const hasActiveLink = links.some(({ to }) => {
            if (!to) return false;
            const [path, query = ""] = to.split("?");
            return (
              location.pathname === path &&
              location.search === (query ? `?${query}` : "")
            );
          });
          const isExpanded = expandedItems.has(id) || hasActiveLink;
          const submenuId = `submenu-${index}`;

          return (
            <li className="navigation-item" key={id}>
              <button
                className={`navigation-toggle${hasActiveLink ? " has-active-link" : ""}`}
                type="button"
                aria-expanded={isExpanded}
                aria-controls={submenuId}
                onClick={() => toggleItem(id)}
              >
                {label}
              </button>
              <ul
                className="member-submenu"
                id={submenuId}
                hidden={!isExpanded}
              >
                {id === "account" ? (
                  <>
                    {/* These details come from the authenticated user's active member profile. */}
                    <li
                      className="member-profile"
                      aria-label={t.active_member.sidebar.profile_label}
                    >
                      <p>
                        <strong>{t.account.name}</strong>
                        <span>
                          {[member.firstName, member.lastName]
                            .filter(Boolean)
                            .join(" ") || t.account.not_provided}
                        </span>
                      </p>
                      <p>
                        <strong>{t.account.email}</strong>
                        <span>{member.email || t.account.not_provided}</span>
                      </p>
                      <p>
                        <strong>{t.account.member_number}</strong>
                        <span>
                          {member.memberNumber || t.account.not_provided}
                        </span>
                      </p>
                    </li>
                    <li>
                      {/* Only an explicit sign-out action ends the session. */}
                      <button
                        className="sidebar-sign-out"
                        type="button"
                        onClick={handleSignOut}
                        disabled={isSigningOut}
                      >
                        {isSigningOut
                          ? t.account.signing_out
                          : t.account.sign_out}
                      </button>
                    </li>
                  </>
                ) : (
                  links.map(({ label: linkLabel, to }) => {
                    const [path, query = ""] = (to ?? "").split("?");
                    const isActive =
                      Boolean(to) &&
                      location.pathname === path &&
                      location.search === (query ? `?${query}` : "");

                    return (
                      <li key={to || linkLabel}>
                        {to ? (
                          <Link
                            to={to}
                            className={isActive ? "is-active" : undefined}
                            aria-current={isActive ? "page" : undefined}
                          >
                            {linkLabel}
                          </Link>
                        ) : linkLabel === t.account.sign_out ? (
                          <button
                            className="sidebar-sign-out"
                            type="button"
                            onClick={handleSignOut}
                            disabled={isSigningOut}
                          >
                            {isSigningOut ? t.account.signing_out : linkLabel}
                          </button>
                        ) : (
                          <span
                            className="unavailable-link"
                            aria-disabled="true"
                          >
                            {linkLabel}
                          </span>
                        )}
                      </li>
                    );
                  })
                )}
              </ul>
            </li>
          );
        })}
      </ul>
      {signOutError && <p role="alert">{signOutError}</p>}
    </nav>
  );
};

export default SideBar;
