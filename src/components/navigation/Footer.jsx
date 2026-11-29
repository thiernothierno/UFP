import { useLanguage } from "../context/LanguageContext";

import "./footer.css";

const Footer = () => {
  const now = new Date();
  const year = now.getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <p>{t.home_page.footer}</p>
    </footer>
  );
};

export default Footer;
