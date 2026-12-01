import { useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";

import Header from "../navigation/Header";
import Footer from "../navigation/Footer";

const Donate = () => {
  const { state } = useLocation();
  const isMemberView = state?.memberView === true;
  const { t } = useLanguage();

  return (
    <div className="page-container">
      <Header isMemberView={isMemberView} />

      {/* Main content */}
      <main className="main-content"></main>

      <Footer />
    </div>
  );
};

export default Donate;
