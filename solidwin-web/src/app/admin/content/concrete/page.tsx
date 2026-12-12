"use client";

import { useState } from "react";
import { Plus, Trash2, Check, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { useConcreteGrades } from "@/lib/cms/concrete-store";
import styles from "../../admin.module.css";

export default function AdminConcretePage() {
  const { grades, updateGrades, resetGrades } = useConcreteGrades();
  const [showAdd, setShowAdd] = useState(false);
  const [grade, setGrade] = useState("");
  const [strength, setStrength] = useState("40");
  const [slump, setSlump] = useState("100 - 125 mm");
  const [applications, setApplications] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grade.trim() || !applications.trim()) return;
    updateGrades([
      ...grades,
      {
        grade: grade.trim().toUpperCase(),
        strengthNmm2: Number(strength) || 25,
        slumpMm: slump.trim() || "75 - 100 mm",
        applications: applications.trim(),
        curationDays: 28,
      },
    ]);
    setGrade("");
    setApplications("");
    setShowAdd(false);
    toast.success(`Concrete grade ${grade.trim().toUpperCase()} added!`);
  };

  const handleDelete = (code: string) => {
    if (grades.length <= 1) return;
    updateGrades(grades.filter((g) => g.grade !== code));
    toast.success(`Concrete grade ${code} removed.`);
  };

  return (
    <>
      <AdminHeader
        title="Ready-Mix Concrete Grade Catalogue"
        description="Manage published characteristic strength specifications and batching quality parameters."
      />

      <div className={styles.pageContainer}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>
            Changes publish immediately to the Ready-Mix Concrete Grades table.
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              onClick={resetGrades}
              className={styles.actionButton}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              <RotateCcw size={14} />
              <span>Reset Defaults</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAdd((v) => !v)}
              className={styles.actionButton}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "#310e54",
                color: "#ffffff",
                borderColor: "#310e54",
              }}
            >
              <Plus size={16} />
              <span>Add Custom Mix Grade</span>
            </button>
          </div>
        </div>

        {showAdd && (
          <form
            onSubmit={handleAdd}
            className={styles.card}
            style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, alignItems: "end" }}
          >
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Grade Code</label>
              <input
                type="text"
                placeholder="e.g. G40"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                required
                style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Strength (N/mm²)</label>
              <input
                type="number"
                value={strength}
                onChange={(e) => setStrength(e.target.value)}
                required
                style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Slump Range</label>
              <input
                type="text"
                value={slump}
                onChange={(e) => setSlump(e.target.value)}
                required
                style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Applications</label>
              <input
                type="text"
                placeholder="High-rise structural columns..."
                value={applications}
                onChange={(e) => setApplications(e.target.value)}
                required
                style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
            </div>
            <button
              type="submit"
              className={styles.actionButton}
              style={{ background: "#310e54", color: "#ffffff", borderColor: "#310e54", padding: "9px 14px" }}
            >
              Save Grade
            </button>
          </form>
        )}

        <div className={styles.card}>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Grade Code</th>
                  <th>Characteristic Strength</th>
                  <th>Slump Range</th>
                  <th>Primary Structural Applications</th>
                  <th>Status</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {grades.map((g) => (
                  <tr key={g.grade}>
                    <td style={{ fontWeight: 700, color: "#310e54", fontSize: 15 }}>{g.grade}</td>
                    <td style={{ fontWeight: 600 }}>{g.strengthNmm2} N/mm²</td>
                    <td>{g.slumpMm}</td>
                    <td style={{ maxWidth: 320, color: "#475569" }}>{g.applications}</td>
                    <td>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 4,
                          fontSize: 12,
                          color: "#059669",
                          fontWeight: 600,
                        }}
                      >
                        <Check size={14} /> Active
                      </span>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      {grades.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDelete(g.grade)}
                          className={styles.actionButton}
                          style={{ color: "#dc2626", borderColor: "#fecaca" }}
                          title={`Remove ${g.grade}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
