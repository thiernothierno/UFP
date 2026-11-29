import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const RuleForm = ({ category, rule, onSave, onCancel, isSaving = false }) => {
  const [title, setTitle] = useState(rule?.title || "");
  const [description, setDescription] = useState(rule?.description || "");
  const [dateAdopted, setDateAdopted] = useState(rule?.dateAdopted || "");

  const { t } = useLanguage();

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      title,
      description,
      category,
      dateAdopted,
    });
  };

  return (
    <form className="rule-form" onSubmit={handleSubmit}>
      <h3>
        {rule
          ? "Edit Rule"
          : t.all_rules.rules_and_regulation.create_rule.add_new_rule}
      </h3>

      <label htmlFor="rule-title">
        {t.all_rules.rules_and_regulation.create_rule.rule_title}
      </label>
      <input
        id="rule-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder={
          t.all_rules.rules_and_regulation.create_rule.rule_placeholder
        }
        required
        disabled={isSaving}
      />

      <label htmlFor="rule-description">
        {t.all_rules.rules_and_regulation.create_rule.description}
      </label>
      <textarea
        id="rule-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder={
          t.all_rules.rules_and_regulation.create_rule.description_placeholder
        }
        required
        rows="5"
        disabled={isSaving}
      />

      <label htmlFor="rule-date-adopted">
        {t.all_rules.rules_and_regulation.create_rule.date}
      </label>
      <input
        id="rule-date-adopted"
        type="date"
        value={dateAdopted}
        onChange={(event) => setDateAdopted(event.target.value)}
        required
        disabled={isSaving}
      />

      <div className="rule-form-buttons">
        <button type="submit" disabled={isSaving}>
          {isSaving
            ? "Saving..."
            : rule
              ? "Save Changes"
              : t.all_rules.rules_and_regulation.create_rule.adding_rule}
        </button>

        <button type="button" onClick={onCancel} disabled={isSaving}>
          {t.all_rules.rules_and_regulation.create_rule.cancelling_rule}
        </button>
      </div>
    </form>
  );
};

export default RuleForm;
