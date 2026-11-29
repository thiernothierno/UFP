import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const AgendaForm = ({ post, onSave, onCancel, isSaving = false }) => {
  const [title, setTitle] = useState(post?.title || "");
  const [description, setDescription] = useState(post?.description || "");

  const { t } = useLanguage();

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      title,
      description,
    });
  };

  return (
    <form className="agenda-form" onSubmit={handleSubmit}>
      <h3>
        {post ? t.agenda.edit_agenda.topic : t.agenda.create_agenda.title}
      </h3>

      <label>{t.agenda.create_agenda.agenda_proposol}</label>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder={t.agenda.create_agenda.agenda_proposol_placeholder}
        required
      />

      <label>{t.agenda.create_agenda.description}</label>
      <textarea
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder={t.agenda.create_agenda.description_placeholder}
        rows="5"
        required
      />

      <div className="agenda-form-buttons">
        <button type="submit" disabled={isSaving}>
          {isSaving
            ? "Saving..."
            : post
              ? t.agenda.edit_agenda.save
              : t.agenda.create_agenda.submit}
        </button>

        <button type="button" onClick={onCancel} disabled={isSaving}>
          {t.agenda.create_agenda.cancel}
        </button>
      </div>
    </form>
  );
};

export default AgendaForm;
