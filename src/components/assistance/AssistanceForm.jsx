import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";

const AssistanceForm = ({ post, onSave, onCancel, isSaving = false }) => {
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
    <form className="assistance-form" onSubmit={handleSubmit}>
      <h3>
        {post
          ? t.assistance.edit_assistance.topic
          : t.assistance.create_post.topic}
      </h3>

      <label htmlFor="assistance-title">{t.assistance.create_post.title}</label>
      <input
        id="assistance-title"
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder={t.assistance.create_post.assistance_title_placeholder}
        required
      />

      <label htmlFor="assistance-description">
        {t.assistance.create_post.description}
      </label>
      <textarea
        id="assistance-description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        placeholder={
          t.assistance.create_post.assistance_description_placeholder
        }
        rows="5"
        required
      />

      <div className="assistance-form-buttons">
        <button type="submit" disabled={isSaving}>
          {isSaving
            ? "Saving..."
            : post
              ? t.assistance.edit_assistance.save
              : t.assistance.create_post.submit}
        </button>

        <button type="button" onClick={onCancel} disabled={isSaving}>
          {t.assistance.create_post.cancel}
        </button>
      </div>
    </form>
  );
};

export default AssistanceForm;
