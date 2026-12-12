"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Trash2, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { BLOCK_PAVER_PRODUCTS, EQUIPMENT_PRODUCTS } from "@/data/hardware";
import {
  useCatalogueStore,
  type CatalogueStoreData,
} from "@/lib/cms/catalogue-store";
import type { CatalogCardItem } from "@/components/divisions/ProductQuoteGrid";
import styles from "../../admin.module.css";

type CatalogueSectionKey =
  | "hardwareCategories"
  | "precastCementBlocks"
  | "precastPavingBlocks"
  | "precastWellRingsPosts"
  | "constructionFleet"
  | "inventory";

const SECTION_TABS: { key: CatalogueSectionKey; label: string; division?: CatalogCardItem["division"] }[] = [
  { key: "hardwareCategories", label: "Hardware Products", division: "Hardware" },
  { key: "precastCementBlocks", label: "Precast: Cement Blocks", division: "Precast Concrete" },
  { key: "precastPavingBlocks", label: "Precast: Paving Blocks", division: "Precast Concrete" },
  { key: "precastWellRingsPosts", label: "Precast: Well Rings & Posts", division: "Precast Concrete" },
  { key: "constructionFleet", label: "Construction: Tech & Machinery" },
  { key: "inventory", label: "Blocks & Equipment Specs" },
];

export default function AdminCataloguePage() {
  const { data, updateCatalogue, resetCatalogue } = useCatalogueStore();
  const [activeTab, setActiveTab] = useState<CatalogueSectionKey>("hardwareCategories");
  const [showAdd, setShowAdd] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [unit, setUnit] = useState("units");
  const [defaultQty, setDefaultQty] = useState("10");
  const [imageSrc, setImageSrc] = useState("/images/hardware/hardware-aisle-supplies.jpg");

  const flash = (msg: string) => {
    toast.success(msg);
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || activeTab === "inventory") return;

    if (activeTab === "constructionFleet") {
      const next: CatalogueStoreData = {
        ...data,
        constructionFleet: [
          ...data.constructionFleet,
          {
            id: `fleet-${Date.now()}`,
            title: name.trim(),
            description: description.trim(),
            image: { src: imageSrc.trim() || "/images/hardware/forklift-and-loader.jpg", alt: name.trim() },
          },
        ],
      };
      await updateCatalogue(next);
    } else {
      const division =
        SECTION_TABS.find((t) => t.key === activeTab)?.division ?? "Hardware";
      const newItem: CatalogCardItem = {
        id: `cat-${Date.now()}`,
        name: name.trim(),
        description: description.trim(),
        division,
        unit: unit.trim() || "units",
        defaultQty: Math.max(1, parseInt(defaultQty, 10) || 1),
        image: { src: imageSrc.trim() || "/images/hardware/hardware-aisle-supplies.jpg", alt: name.trim() },
      };
      await updateCatalogue({
        ...data,
        [activeTab]: [...data[activeTab], newItem],
      });
    }

    setName("");
    setDescription("");
    setShowAdd(false);
    flash("Catalogue item added and published!");
  };

  const handleDelete = async (id: string) => {
    if (activeTab === "inventory") return;
    if (activeTab === "constructionFleet") {
      if (data.constructionFleet.length <= 1) return;
      await updateCatalogue({
        ...data,
        constructionFleet: data.constructionFleet.filter((i) => i.id !== id),
      });
    } else {
      if (data[activeTab].length <= 1) return;
      await updateCatalogue({
        ...data,
        [activeTab]: data[activeTab].filter((i) => i.id !== id),
      });
    }
    flash("Item removed from catalogue.");
  };

  const handleReset = async () => {
    await resetCatalogue();
    flash("Catalogue reset to default items.");
  };

  return (
    <>
      <AdminHeader
        title="Hardware, Precast & Machinery Catalogue"
        description="Manage Hardware products, Precast blocks & pavers, and Construction machinery published across division pages."
      />

      <div className={styles.pageContainer}>
        {/* Section Tabs + Actions */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, background: "#f1f5f9", padding: 4, borderRadius: 8 }}>
            {SECTION_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setShowAdd(false);
                }}
                style={{
                  padding: "7px 12px",
                  borderRadius: 6,
                  border: "none",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  background: activeTab === tab.key ? "#ffffff" : "transparent",
                  color: activeTab === tab.key ? "#310e54" : "#64748b",
                  boxShadow: activeTab === tab.key ? "0 1px 2px rgba(0,0,0,0.08)" : "none",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              type="button"
              onClick={handleReset}
              className={styles.actionButton}
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <RotateCcw size={14} />
              <span>Reset Defaults</span>
            </button>
            {activeTab !== "inventory" && (
              <button
                type="button"
                onClick={() => setShowAdd((v) => !v)}
                className={styles.actionButton}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: "#310e54",
                  color: "#ffffff",
                  borderColor: "#310e54",
                }}
              >
                <Plus size={15} />
                <span>Add Item</span>
              </button>
            )}
          </div>
        </div>

        {/* Add Item Form */}
        {showAdd && activeTab !== "inventory" && (
          <form
            onSubmit={handleAddItem}
            className={styles.card}
            style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, alignItems: "end" }}
          >
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Name / Title</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Galvanized Pipes"
                required
                style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Specs or short summary"
                required
                style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
            </div>
            {activeTab !== "constructionFleet" && (
              <>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Unit</label>
                  <input
                    type="text"
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Default Qty</label>
                  <input
                    type="number"
                    min="1"
                    value={defaultQty}
                    onChange={(e) => setDefaultQty(e.target.value)}
                    style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
                  />
                </div>
              </>
            )}
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, display: "block", marginBottom: 4 }}>Image URL</label>
              <input
                type="text"
                value={imageSrc}
                onChange={(e) => setImageSrc(e.target.value)}
                style={{ width: "100%", padding: "8px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
              />
            </div>
            <button
              type="submit"
              className={styles.actionButton}
              style={{ background: "#310e54", color: "#ffffff", borderColor: "#310e54", padding: "9px 16px" }}
            >
              Save Item
            </button>
          </form>
        )}

        {/* Active Editable Catalogue Table */}
        {activeTab !== "inventory" ? (
          <div className={styles.card}>
            <div className={styles.tableWrapper}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th style={{ width: 64 }}>Preview</th>
                    <th>Name</th>
                    <th>Description</th>
                    {activeTab !== "constructionFleet" && <th>Unit / Default Qty</th>}
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {activeTab === "constructionFleet"
                    ? data.constructionFleet.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <div style={{ position: "relative", width: 48, height: 36, borderRadius: 6, overflow: "hidden", background: "#f1f5f9" }}>
                              <Image src={item.image.src} alt={item.image.alt} fill style={{ objectFit: "cover" }} sizes="48px" />
                            </div>
                          </td>
                          <td style={{ fontWeight: 600, color: "#0f172a" }}>{item.title}</td>
                          <td style={{ color: "#475569", maxWidth: 420 }}>{item.description}</td>
                          <td style={{ textAlign: "right" }}>
                            {data.constructionFleet.length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className={styles.actionButton}
                                style={{ color: "#dc2626", borderColor: "#fecaca" }}
                              >
                                <Trash2 size={14} />
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    : data[activeTab].map((item) => (
                        <tr key={item.id}>
                          <td>
                            <div style={{ position: "relative", width: 48, height: 36, borderRadius: 6, overflow: "hidden", background: "#f1f5f9" }}>
                              {item.image && (
                                <Image src={item.image.src} alt={item.image.alt} fill style={{ objectFit: "cover" }} sizes="48px" />
                              )}
                            </div>
                          </td>
                          <td style={{ fontWeight: 600, color: "#0f172a" }}>{item.name}</td>
                          <td style={{ color: "#475569", maxWidth: 380 }}>{item.description}</td>
                          <td style={{ fontSize: 12.5, color: "#310e54", fontWeight: 600 }}>
                            {item.defaultQty ?? 1} {item.unit}
                          </td>
                          <td style={{ textAlign: "right" }}>
                            {data[activeTab].length > 1 && (
                              <button
                                type="button"
                                onClick={() => handleDelete(item.id)}
                                className={styles.actionButton}
                                style={{ color: "#dc2626", borderColor: "#fecaca" }}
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
        ) : (
          /* Read-only Reference Specs for Blocks/Pavers & Equipment */
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div>
                  <h3 className={styles.cardTitle}>Manufactured Masonry Blocks &amp; Pavers</h3>
                  <p className={styles.cardSubtitle}>{BLOCK_PAVER_PRODUCTS.length} items</p>
                </div>
              </div>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th style={{ width: 64 }}>Preview</th>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Dimensions</th>
                      <th>Strength</th>
                    </tr>
                  </thead>
                  <tbody>
                    {BLOCK_PAVER_PRODUCTS.map((b) => (
                      <tr key={b.id}>
                        <td>
                          <div style={{ position: "relative", width: 44, height: 36, borderRadius: 6, overflow: "hidden" }}>
                            <Image src={b.image} alt={b.name} fill style={{ objectFit: "cover" }} sizes="44px" />
                          </div>
                        </td>
                        <td style={{ fontWeight: 600 }}>{b.name}</td>
                        <td style={{ textTransform: "capitalize" }}>{b.category}</td>
                        <td>{b.dimensionsMm}</td>
                        <td style={{ fontWeight: 600, color: "#310e54" }}>{b.compressiveStrength}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className={styles.card}>
              <div className={styles.cardHeader}>
                <div>
                  <h3 className={styles.cardTitle}>Heavy Machinery &amp; Equipment Rentals</h3>
                  <p className={styles.cardSubtitle}>{EQUIPMENT_PRODUCTS.length} items</p>
                </div>
              </div>
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th style={{ width: 64 }}>Preview</th>
                      <th>Machine / Equipment</th>
                      <th>Category</th>
                      <th>Specifications</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EQUIPMENT_PRODUCTS.map((eq) => (
                      <tr key={eq.id}>
                        <td>
                          <div style={{ position: "relative", width: 44, height: 36, borderRadius: 6, overflow: "hidden" }}>
                            <Image src={eq.image} alt={eq.name} fill style={{ objectFit: "cover" }} sizes="44px" />
                          </div>
                        </td>
                        <td style={{ fontWeight: 600 }}>{eq.name}</td>
                        <td>{eq.category}</td>
                        <td style={{ maxWidth: 360 }}>{eq.specifications}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
