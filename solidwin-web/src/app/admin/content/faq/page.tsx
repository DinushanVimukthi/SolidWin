"use client";

import { useState, type FormEvent } from "react";
import { Plus, Edit3, Trash2, RotateCcw, X, Save } from "lucide-react";
import { toast } from "sonner";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useFaqStore, type FaqKnowledgeItem } from "@/lib/cms/faq-store";
import styles from "../../admin.module.css";

interface FaqFormState {
  topic: string;
  question: string;
  answer: string;
}

const EMPTY_FORM: FaqFormState = {
  topic: "",
  question: "",
  answer: "",
};

export default function AdminFaqPage() {
  const { items: faqs, loaded, updateFaqs, resetFaqs } = useFaqStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FaqFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const openAddModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (item: FaqKnowledgeItem) => {
    setEditingId(item.id);
    setForm({
      topic: item.topic,
      question: item.question,
      answer: item.answer,
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const topic = form.topic.trim();
    const question = form.question.trim();
    const answer = form.answer.trim();

    if (!topic || !question || !answer) {
      toast.error("Topic, question, and answer are all required.");
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        const next = faqs.map((item) =>
          item.id === editingId ? { ...item, topic, question, answer } : item
        );
        await updateFaqs(next);
        toast.success(`Updated "${topic}".`);
      } else {
        const newItem: FaqKnowledgeItem = {
          id: `faq-${Date.now()}`,
          topic,
          question,
          answer,
        };
        await updateFaqs([newItem, ...faqs]);
        toast.success(`Added "${topic}" to knowledge base.`);
      }
      setModalOpen(false);
      setEditingId(null);
      setForm(EMPTY_FORM);
    } catch {
      toast.error("Saved locally, but could not sync to Firestore.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: FaqKnowledgeItem) => {
    try {
      const next = faqs.filter((f) => f.id !== item.id);
      await updateFaqs(next);
      toast.success(`Removed "${item.topic}".`);
    } catch {
      toast.error("Removed locally, but could not sync to Firestore.");
    }
  };

  const handleReset = async () => {
    try {
      await resetFaqs();
      toast.success("Restored default FAQ knowledge items.");
    } catch {
      toast.error("Restored locally, but could not sync to Firestore.");
    }
  };

  return (
    <>
      <AdminHeader title="Knowledge Base & FAQs" />

      <div className={styles.pageContainer}>
        <div className={styles.card}>
          <div
            className={styles.cardHeader}
            style={{ flexWrap: "wrap", gap: "1rem" }}
          >
            <div>
              <h2 className={styles.cardTitle}>Knowledge Base Articles</h2>
              <p className={styles.cardSubtitle}>
                {loaded
                  ? `${faqs.length} knowledge ${faqs.length === 1 ? "item" : "items"} published`
                  : "Loading knowledge items..."}
              </p>
            </div>

            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
              <button
                type="button"
                className={styles.actionButton}
                onClick={handleReset}
                title="Reset to default FAQ items"
              >
                <RotateCcw size={15} />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                className={styles.primaryActionButton}
                onClick={openAddModal}
              >
                <Plus size={16} />
                <span>Add Knowledge Item</span>
              </button>
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Topic</th>
                  <th>Public Question</th>
                  <th>Technical Answer</th>
                  <th style={{ width: 190, textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {faqs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      style={{ textAlign: "center", padding: "2rem", color: "#64748b" }}
                    >
                      No knowledge items yet. Click &ldquo;Add Knowledge Item&rdquo; to create one.
                    </td>
                  </tr>
                ) : (
                  faqs.map((f) => (
                    <tr key={f.id}>
                      <td>
                        <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "0.875rem" }}>
                          {f.topic}
                        </div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 500, color: "#1e293b", fontSize: "0.875rem" }}>
                          {f.question}
                        </div>
                      </td>
                      <td>
                        <div
                          style={{
                            color: "#475569",
                            fontSize: "0.85rem",
                            maxWidth: 420,
                            lineHeight: 1.5,
                          }}
                        >
                          {f.answer}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: "0.5rem", justifyContent: "flex-end" }}>
                          <button
                            type="button"
                            className={styles.actionButton}
                            onClick={() => openEditModal(f)}
                            aria-label={`Edit ${f.topic}`}
                            title="Edit"
                            style={{ minHeight: 36, padding: "8px 14px" }}
                          >
                            <Edit3 size={15} />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            className={styles.actionButton}
                            onClick={() => handleDelete(f)}
                            aria-label={`Delete ${f.topic}`}
                            title="Delete"
                            style={{
                              minHeight: 36,
                              padding: "8px 14px",
                              color: "#dc2626",
                              borderColor: "#fecaca",
                              background: "#fef2f2",
                            }}
                          >
                            <Trash2 size={15} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="faq-modal-title"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            zIndex: 60,
          }}
          onClick={closeModal}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              width: "100%",
              maxWidth: "560px",
              boxShadow: "0 20px 40px rgba(15, 23, 42, 0.18)",
              overflow: "hidden",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "1rem 1.25rem",
                borderBottom: "1px solid #e2e8f0",
              }}
            >
              <h2
                id="faq-modal-title"
                style={{ margin: 0, fontSize: "1rem", fontWeight: 700, color: "#0f172a" }}
              >
                {editingId ? "Edit Knowledge Item" : "Add Knowledge Item"}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "#64748b",
                  padding: "0.25rem",
                }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: "1.25rem", display: "grid", gap: "1rem" }}>
              <label style={{ display: "grid", gap: "0.35rem", fontSize: "0.85rem", fontWeight: 600, color: "#1e293b" }}>
                Topic
                <input
                  type="text"
                  value={form.topic}
                  onChange={(e) => setForm((prev) => ({ ...prev, topic: e.target.value }))}
                  placeholder="e.g., Concrete Delivery Radius"
                  required
                  style={{
                    padding: "0.6rem 0.75rem",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "0.9rem",
                    fontWeight: 400,
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: "0.35rem", fontSize: "0.85rem", fontWeight: 600, color: "#1e293b" }}>
                Public Question
                <input
                  type="text"
                  value={form.question}
                  onChange={(e) => setForm((prev) => ({ ...prev, question: e.target.value }))}
                  placeholder="e.g., What is the delivery radius for ready-mix concrete?"
                  required
                  style={{
                    padding: "0.6rem 0.75rem",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "0.9rem",
                    fontWeight: 400,
                  }}
                />
              </label>

              <label style={{ display: "grid", gap: "0.35rem", fontSize: "0.85rem", fontWeight: 600, color: "#1e293b" }}>
                Technical Answer
                <textarea
                  value={form.answer}
                  onChange={(e) => setForm((prev) => ({ ...prev, answer: e.target.value }))}
                  placeholder="Provide a clear, accurate engineering or operational answer..."
                  rows={4}
                  required
                  style={{
                    padding: "0.6rem 0.75rem",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "0.9rem",
                    fontWeight: 400,
                    resize: "vertical",
                    fontFamily: "inherit",
                  }}
                />
              </label>

              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: "0.75rem",
                  marginTop: "0.25rem",
                }}
              >
                <button type="button" className={styles.actionButton} onClick={closeModal} disabled={saving}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className={styles.primaryActionButton}
                  disabled={saving}
                >
                  <Save size={15} />
                  <span>{saving ? "Saving..." : editingId ? "Save Changes" : "Add Item"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
