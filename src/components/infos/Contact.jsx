import { useLocation } from "react-router-dom";
import ContactForm from "./ContactForm";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import "./contact.css";
import Header from "../navigation/Header";
import Footer from "../navigation/Footer";
import { useLanguage } from "../context/LanguageContext";

const Contact = () => {
  const { state } = useLocation();
  const isMemberView = state?.memberView === true;
  const { t } = useLanguage();

  return (
    <div className="page-container">
      <Header isMemberView={isMemberView} />

      {/* Main content */}
      <main className="main-content">
        {/* Your website content goes here */}
        <div className="contact-layout">
          <div className="contact-info">
            <div className="contact-item">
              <h2>{t.contact_page.title}</h2>
              <p>{t.contact_page.description}</p>
              <p>
                <PhoneIcon />
                888-888-8888
              </p>
              <p>
                <EmailIcon />
                ufprogress@gmail.com
              </p>
            </div>
            <div className="contact-item">
              <h2>{t.contact_page.other_way_to_contact}</h2>
              <p>
                <FacebookIcon />
                facebook
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
