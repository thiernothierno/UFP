import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const MeetingSummaryForm = ({
  meeting,
  onSave,
  onCancel,
  isSaving = false,
}) => {
  const [details, setDetails] = useState(meeting?.details || [""]);
  const [validationError, setValidationError] = useState("");

  const { t } = useLanguage();

  const handleAddDetail = () => {
    setDetails((previousDetails) => [...previousDetails, ""]);
  };

  const handleDetailChange = (index, value) => {
    setDetails((previousDetails) =>
      previousDetails.map((detail, detailIndex) =>
        detailIndex === index ? value : detail,
      ),
    );
  };

  const handleRemoveDetail = (index) => {
    setDetails((previousDetails) =>
      previousDetails.filter((_, detailIndex) => detailIndex !== index),
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanDetails = details.map((detail) => detail.trim()).filter(Boolean);

    if (cleanDetails.length === 0) {
      setValidationError("Enter at least one summary detail.");
      return;
    }

    setValidationError("");
    onSave({ details: cleanDetails });
  };

  return (
    <form className="meeting-form" onSubmit={handleSubmit}>
      <h3>
        {meeting
          ? t.meeting_summary.edit_summary.title
          : t.meeting_summary.create_summary.summary_detail.title}
      </h3>
      <h4>{t.meeting_summary.create_summary.summary_detail.description}</h4>

      {details.map((detail, index) => (
        <div className="detail-input" key={index}>
          <span className="detail-bullet">•</span>

          <input
            type="text"
            value={detail}
            placeholder={`Summary detail ${index + 1}`}
            onChange={(event) => handleDetailChange(index, event.target.value)}
            disabled={isSaving}
          />

          {details.length > 1 && (
            <button
              type="button"
              onClick={() => handleRemoveDetail(index)}
              disabled={isSaving}
            >
              {t.meeting_summary.edit_summary.remove}
            </button>
          )}
        </div>
      ))}

      {validationError && <p role="alert">{validationError}</p>}

      <button type="button" onClick={handleAddDetail} disabled={isSaving}>
        {t.meeting_summary.create_summary.summary_detail.add_topic}
      </button>

      <div className="meeting-summary-form-actions">
        <button type="submit" disabled={isSaving}>
          {isSaving
            ? "Saving..."
            : meeting
              ? t.meeting_summary.edit_summary.update
              : t.meeting_summary.create_summary.summary_detail.save}
        </button>

        <button type="button" onClick={onCancel} disabled={isSaving}>
          {t.meeting_summary.create_summary.summary_detail.cancel}
        </button>
      </div>
    </form>
  );
};

export default MeetingSummaryForm;
