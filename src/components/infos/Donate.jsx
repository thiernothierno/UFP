import { useLocation } from "react-router-dom";
import "./donate.css";
import Header from "../navigation/Header";
import Footer from "../navigation/Footer";
import { useLanguage } from "../context/LanguageContext";

const Donate = () => {
  const { state } = useLocation();
  const isMemberView = state?.memberView === true;
  const { t } = useLanguage();

  return (
    <div className="page-container">
      <Header isMemberView={isMemberView} />

      <main className="main-content">
        <section className="donate-page" aria-labelledby="donate-title">
          <div className="donate-heading">
            {/* <p className="donate-eyebrow">Make a difference</p> */}
            <h1 id="donate-title">{t.donate.title}</h1>
          </div>

          <div className="donate-cards">
            <article className="donate-card">
              <span className="donate-card-label">{t.donate.option_1}</span>
              <h2>{t.donate.zelle_title}</h2>
              <p>{t.donate.zelle_description}</p>
              <a className="donate-email" href="mailto:ufp@gmail.com">
                ufprogress@gmail.com
              </a>
            </article>

            <article className="donate-card donate-qr-card">
              <span className="donate-card-label">{t.donate.option_2}</span>
              <h2>{t.donate.qr_code_title}</h2>
              <div
                className="donate-qr-placeholder"
                role="img"
                aria-label="QR code will be added here"
              >
                {/* <span>{t.donate.qr_code_placeholder}</span> */}
                <img
                  src="./ufp-zelle-qr-code.jpg"
                  alt="zelle-qr-code"
                  width="200"
                  height="200"
                />
              </div>
              <p>{t.donate.qr_code_description}</p>
            </article>
          </div>

          <p className="donate-thank-you">{t.donate.thank_you_note}</p>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Donate;
