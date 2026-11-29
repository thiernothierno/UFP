import { useState } from "react";
import RuleForm from "./RuleForm";
import { useLanguage } from "../context/LanguageContext";

const RegulationRules = ({
  rules,
  onBack,
  onAdd,
  onEdit,
  onDelete,
  canAdd,
  canEdit,
  canDelete,
  isLoading,
  isSaving,
  deletingRuleId,
  loadError,
  saveError,
  deleteError,
}) => {
  const [showForm, setShowForm] = useState(false);
  const [editingRule, setEditingRule] = useState(null);

  const { t } = useLanguage();

  const handleSave = async (ruleData) => {
    const saved = editingRule
      ? await onEdit(editingRule.id, ruleData)
      : await onAdd(ruleData);

    if (!saved) return;

    setShowForm(false);
    setEditingRule(null);
  };

  const handleEdit = (rule) => {
    setEditingRule(rule);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingRule(null);
  };

  const handleDelete = async (rule) => {
    if (
      window.confirm(
        `Are you sure you want to delete ${rule.ruleNumber} - ${rule.title}?`,
      )
    ) {
      await onDelete(rule.id);
    }
  };

  return (
    <div className="regulation-rules-container">
      <div className="rules-toolbar">
        <button onClick={onBack} className="back-to-rules">
          {t.all_rules.rules_and_regulation.back_to_rule}
        </button>
        {canAdd && !showForm && (
          <button onClick={() => setShowForm(true)} className="add-rules">
            {t.all_rules.rules_and_regulation.add_rule}
          </button>
        )}
      </div>

      <h2 className="rules-title">
        {t.all_rules.rules_and_regulation.title_regulations}
      </h2>
      {loadError && <p role="alert">Could not load rules: {loadError}</p>}
      {saveError && <p role="alert">Could not save rule: {saveError}</p>}
      {deleteError && <p role="alert">Could not delete rule: {deleteError}</p>}

      {showForm && (
        <RuleForm
          category="Regulation"
          rule={editingRule}
          onSave={handleSave}
          onCancel={handleCancel}
          isSaving={isSaving}
        />
      )}

      {isLoading ? (
        <p role="status">Loading rules...</p>
      ) : loadError ? null : rules.length === 0 ? (
        <p>{t.all_rules.rules_and_regulation.no_regulation_rule_added_yet}</p>
      ) : (
        <div className="rules-grid">
          {rules.map((rule) => (
            <div className="rule-card" key={rule.id}>
              <h3>
                {rule.ruleNumber} - {rule.title}
              </h3>
              <p>{rule.description}</p>
              <small>Date adopted: {rule.dateAdopted}</small>

              {(canEdit || canDelete) && (
                <div className="rule-actions">
                  {canEdit && (
                    <button
                      onClick={() => handleEdit(rule)}
                      disabled={isSaving || deletingRuleId !== null}
                    >
                      {t.all_rules.rules_and_regulation.create_rule.edit}
                    </button>
                  )}
                  {canDelete && (
                    <button
                      onClick={() => handleDelete(rule)}
                      disabled={deletingRuleId !== null || isSaving}
                    >
                      {deletingRuleId === rule.id
                        ? "Deleting..."
                        : t.all_rules.rules_and_regulation.create_rule.delete}
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RegulationRules;
