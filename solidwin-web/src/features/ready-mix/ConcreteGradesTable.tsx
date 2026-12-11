"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { useConcreteGrades } from "@/lib/cms/concrete-store";
import { useQuoteBasket } from "@/lib/cms/basket-store";

export function ConcreteGradesTable() {
  const { grades } = useConcreteGrades();
  const { addItem } = useQuoteBasket();
  const [addedGrade, setAddedGrade] = useState<string | null>(null);

  const handleAdd = (grade: (typeof grades)[number]) => {
    addItem({
      id: `rmx-${grade.grade.toLowerCase()}`,
      name: `Ready-Mix Concrete ${grade.grade}`,
      division: "Ready-Mix Concrete",
      unit: "m³",
      quantity: 10,
      specs: `${grade.strengthNmm2} N/mm² • Slump ${grade.slumpMm}`,
      image: {
        src: "/images/hardware/concrete-transit-mixer.jpg",
        alt: `Solidwin Ready-Mix Concrete ${grade.grade}`,
      },
    });
    setAddedGrade(grade.grade);
    setTimeout(() => setAddedGrade(null), 1800);
  };

  return (
    <div
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-md)",
        overflowX: "auto",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid var(--color-border)", background: "var(--color-bg)" }}>
            <th style={{ padding: "14px 20px", fontSize: 13, fontWeight: 700, color: "var(--color-primary-800)" }}>
              Grade
            </th>
            <th style={{ padding: "14px 20px", fontSize: 13, fontWeight: 700, color: "var(--color-primary-800)" }}>
              Strength (N/mm²)
            </th>
            <th style={{ padding: "14px 20px", fontSize: 13, fontWeight: 700, color: "var(--color-primary-800)" }}>
              Slump
            </th>
            <th style={{ padding: "14px 20px", fontSize: 13, fontWeight: 700, color: "var(--color-primary-800)" }}>
              Typical application
            </th>
            <th style={{ padding: "14px 20px", fontSize: 13, fontWeight: 700, color: "var(--color-primary-800)", textAlign: "right" }}>
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {grades.map((g, idx) => {
            const isAdded = addedGrade === g.grade;
            return (
              <tr
                key={g.grade}
                style={{
                  borderBottom: idx < grades.length - 1 ? "1px solid var(--color-border)" : "none",
                }}
              >
                <td style={{ padding: "18px 20px", fontWeight: 800, fontSize: 17, color: "var(--color-primary-800)" }}>
                  {g.grade}
                </td>
                <td style={{ padding: "18px 20px", fontSize: 14.5, color: "var(--color-text)" }}>
                  {g.strengthNmm2}
                </td>
                <td style={{ padding: "18px 20px", fontSize: 14.5, color: "var(--color-text)", whiteSpace: "nowrap" }}>
                  {g.slumpMm}
                </td>
                <td style={{ padding: "18px 20px", fontSize: 14, color: "var(--color-text-muted)" }}>
                  {g.applications}
                </td>
                <td style={{ padding: "18px 20px", textAlign: "right" }}>
                  <button
                    type="button"
                    onClick={() => handleAdd(g)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                      minWidth: 94,
                      padding: "8px 16px",
                      borderRadius: "var(--radius-pill)",
                      border: isAdded ? "1.5px solid var(--color-success)" : "1.5px solid var(--color-primary-800)",
                      background: isAdded ? "#ecfdf5" : "#ffffff",
                      color: isAdded ? "var(--color-success)" : "var(--color-primary-800)",
                      fontSize: 13.5,
                      fontWeight: 700,
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {isAdded ? <Check size={14} /> : <Plus size={14} />}
                    <span>{isAdded ? "Added" : "Add"}</span>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
