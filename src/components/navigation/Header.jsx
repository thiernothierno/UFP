import { Link, useLocation } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import EventsDropdown from "../navigation/EventsDropdown";
import { useTheme } from "../../themeContext";
import { useLanguage } from "../context/LanguageContext";
import "./header.css";

const Header = ({ isMemberView = false }) => {
  const { pathname } = useLocation();
  const memberNavState = isMemberView ? { memberView: true } : undefined;
  const { theme, toggleTheme } = useTheme();
  const isHomePage = isMemberView
    ? pathname === "/user-login"
    : pathname === "/";

  const { t, language, changeLanguage } = useLanguage();

  return (
    <div
      className={
        isMemberView ? "site-header member-site-header" : "site-header"
      }
    >
      <div className="brand">
        <img src="/ufp-logo.jpg" alt="logo" />
        <span className="brand-name">{t.header.title}</span>
      </div>

      <nav className="home-nav-bar">
        <ul className="nav-center">
          <li>
            <Link
              to={isMemberView ? "/user-login" : "/"}
              aria-current={isHomePage ? "page" : undefined}
            >
              {t.navigation.home}
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              state={memberNavState}
              aria-current={pathname === "/about" ? "page" : undefined}
            >
              {t.navigation.about}
            </Link>
          </li>

          <EventsDropdown memberNavState={memberNavState} />

          <li>
            <Link
              to="/contact"
              state={memberNavState}
              aria-current={pathname === "/contact" ? "page" : undefined}
            >
              {t.navigation.contact}
            </Link>
          </li>
          <li className="search-bar-item">
            <form
              className="header-search-bar"
              role="search"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                type="text"
                className="search-bar-placeholder"
                placeholder={t.navigation.search.placeholder}
                aria-label="Search UFP"
              />
              <button type="submit" aria-label="Search" title="Search">
                <FiSearch aria-hidden="true" />
              </button>
            </form>
          </li>
        </ul>

        <ul className="nav-right">
          <button
            onClick={() => changeLanguage(language === "en" ? "fr" : "en")}
          >
            {language === "en" ? "Français" : "English"}
          </button>
          {/* <li>
            <select name="" id="">
              <option value="1">English</option>
              <option value="2">French</option>
            </select>
          </li> */}
          <li>
            <button
              className="theme-switch"
              type="button"
              role="switch"
              aria-checked={theme === "dark"}
              onClick={toggleTheme}
            >
              <span className="theme-switch-label">
                {theme === "dark"
                  ? t.navigation.mode.dark_mode
                  : t.navigation.mode.light_mode}
              </span>
              <span className="theme-switch-track" aria-hidden="true">
                <span className="theme-switch-thumb" />
              </span>
            </button>
          </li>
          <li>
            <Link
              to="/donate"
              className="donate"
              state={memberNavState}
              aria-current={pathname === "/donate" ? "page" : undefined}
            >
              {t.navigation.donate}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
