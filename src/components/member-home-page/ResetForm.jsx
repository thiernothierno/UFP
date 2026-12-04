import { useState } from "react";
import supabase from "../../lib/supabase";
import { useLanguage } from "../context/LanguageContext";
import "./reset.css";

const ResetForm = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setIsSubmitting(true);

    try {
      // Supabase emails a recovery link that returns to the password form.
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: `${window.location.origin}/set-password`,
        },
      );

      if (resetError) {
        setError(resetError.message);
        return;
      }

      setMessage(
        // Use the same response whether or not the email matches an account.
        t.password_reset.set_message,
      );
    } catch (resetError) {
      setError(
        resetError instanceof Error
          ? resetError.message
          : "An unexpected error occurred while requesting a reset link.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="reset-form" onSubmit={handleSubmit}>
      <input
        type="email"
        name="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setError("");
          setMessage("");
        }}
        placeholder={t.password_reset.email_placeholder}
        autoComplete="email"
        required
      />

      {error && <p role="alert">{error}</p>}
      {message && <p role="status">{message}</p>}

      <div className="reset-form-button">
        <button
          type="submit"
          className="reset-form-buttons"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending..." : t.password_reset.reset_link}
        </button>
      </div>
    </form>
  );
};

export default ResetForm;
