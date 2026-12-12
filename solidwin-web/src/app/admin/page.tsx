"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Inbox,
  Building2,
  Layers,
  Palette,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { MetricCard } from "@/components/admin/MetricCard";
import { DivisionPieChart, PipelineBarChart } from "@/components/admin/OverviewCharts";
import { inquiryRepository } from "@/lib/dal/inquiry-repository";
import { useProjects } from "@/lib/cms/projects-store";
import type { InquiryItem } from "@/lib/dal/types";
import styles from "./admin.module.css";

export default function AdminOverviewPage() {
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const { projects } = useProjects();

  useEffect(() => {
    let isMounted = true;
    inquiryRepository.getAll().then((data) => {
      if (isMounted) setInquiries(data);
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const totalInquiries = inquiries.length;
  const newCount = inquiries.filter((i) => i.status === "new").length;
  const inReviewCount = inquiries.filter((i) => i.status === "in_review").length;
  const quotedCount = inquiries.filter((i) => i.status === "quoted").length;
  const wonCount = inquiries.filter((i) => i.status === "won").length;
  const closedCount = inquiries.filter((i) => i.status === "closed").length;
  const activeQuotes = inReviewCount + quotedCount;

  const constructionCount = inquiries.filter(
    (i) => i.division?.toLowerCase().includes("construction") || i.source === "construction_rfq"
  ).length;
  const readyMixCount = inquiries.filter(
    (i) => i.division?.toLowerCase().includes("ready") || i.division?.toLowerCase().includes("concrete") || i.source === "ready_mix"
  ).length;
  const hardwareCount = inquiries.filter(
    (i) => i.division?.toLowerCase().includes("hardware") || i.division?.toLowerCase().includes("block") || i.source === "hardware_boq"
  ).length;
  const aiCount = inquiries.filter((i) => i.source === "ai_assistant").length;

  const totalDiv = Math.max(totalInquiries, 1);
  const divisionSlices = [
    { name: "Construction", count: constructionCount, pct: Math.round((constructionCount / totalDiv) * 100), color: "#310e54" },
    { name: "Ready-Mix Concrete", count: readyMixCount, pct: Math.round((readyMixCount / totalDiv) * 100), color: "#f59e0b" },
    { name: "Hardware & Precast", count: hardwareCount, pct: Math.round((hardwareCount / totalDiv) * 100), color: "#0284c7" },
    { name: "AI Assistant", count: aiCount, pct: Math.round((aiCount / totalDiv) * 100), color: "#10b981" },
  ];

  const pipelineStages = [
    { label: "New / Inbox", count: newCount, color: "#0284c7" },
    { label: "In Review", count: inReviewCount, color: "#f59e0b" },
    { label: "Quoted", count: quotedCount, color: "#7c3aed" },
    { label: "Won", count: wonCount, color: "#10b981" },
    { label: "Closed", count: closedCount, color: "#94a3b8" },
  ];

  const quickLinks = [
    { href: "/admin/inquiries", label: "Inquiry Board", sub: `${totalInquiries} leads`, icon: Inbox, color: "#310e54" },
    { href: "/admin/content/catalogue", label: "Catalogue CMS", sub: "Hardware & Precast", icon: Layers, color: "#0284c7" },
    { href: "/admin/content/projects", label: "Projects CMS", sub: `${projects.length} builds`, icon: Building2, color: "#7c3aed" },
    { href: "/admin/settings", label: "Theme & Settings", sub: "Colours & Carousel", icon: Palette, color: "#059669" },
  ];

  return (
    <>
      <AdminHeader
        title="Overview"
        description="Leads distribution, pipeline progress, and quick workspace actions."
      />

      <div className={styles.pageContainer}>
        {/* 4 Clean KPI Cards */}
        <div className={styles.metricsGrid}>
          <MetricCard
            title="Total Inquiries"
            value={String(totalInquiries)}
            trend={{ value: `${newCount} awaiting review`, positive: true }}
            icon={<Inbox size={20} />}
          />
          <MetricCard
            title="Open RFQs"
            value={String(activeQuotes)}
            trend={{ value: "In review & quoted", neutral: true }}
            icon={<Building2 size={20} />}
          />
          <MetricCard
            title="Portfolio Projects"
            value={String(projects.length)}
            trend={{ value: "Published case studies", positive: true }}
            icon={<Layers size={20} />}
          />
          <MetricCard
            title="Business Divisions"
            value="4"
            trend={{ value: "Hardware, Construction, Ready-Mix, Precast", positive: true }}
            icon={<CheckCircle2 size={20} />}
          />
        </div>

        {/* Charts Row */}
        <div
          style={{
            display: "grid",
            gap: 20,
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          }}
        >
          {/* Pie Chart: Leads by Division */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h2 className={styles.cardTitle}>Leads by Division</h2>
                <p className={styles.cardSubtitle}>Share of inquiries across business units</p>
              </div>
            </div>
            <div className={styles.cardBody}>
              <DivisionPieChart slices={divisionSlices} total={totalInquiries} />
            </div>
          </div>

          {/* Bar Chart: Pipeline Stages */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h2 className={styles.cardTitle}>Pipeline by Stage</h2>
                <p className={styles.cardSubtitle}>Current inquiry workflow breakdown</p>
              </div>
              <Link href="/admin/inquiries" className={styles.actionButton}>
                Open Board
              </Link>
            </div>
            <div className={styles.cardBody}>
              <PipelineBarChart stages={pipelineStages} />
            </div>
          </div>
        </div>

        {/* Quick Actions Row */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>Quick Actions</h2>
              <p className={styles.cardSubtitle}>Jump directly to content and inquiry management</p>
            </div>
          </div>
          <div
            className={styles.cardBody}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 12,
            }}
          >
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={styles.quickActionBtn}
                  style={{ justifyContent: "space-between" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Icon size={16} color={item.color} />
                    <span style={{ fontWeight: 600, fontSize: 13.5 }}>{item.label}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    <span className={styles.quickActionSub}>{item.sub}</span>
                    <ArrowRight size={13} color="#94a3b8" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
