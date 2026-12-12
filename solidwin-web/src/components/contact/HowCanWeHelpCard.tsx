import { siteConfig } from "@/lib/site-config";

const HELP_ITEMS = [
  {
    title: "Project enquiries",
    description: "Discuss scope, schedule and requirements.",
  },
  {
    title: "Materials & equipment",
    description: "Ask about availability and quotations.",
  },
  {
    title: "Technical guidance",
    description: "Get help choosing the right solution.",
  },
];

interface HowCanWeHelpCardProps {
  className?: string;
}

export function HowCanWeHelpCard({ className }: HowCanWeHelpCardProps) {
  return (
    <aside
      className={className}
      style={{
        background: "var(--color-primary-800)",
        color: "#ffffff",
        borderRadius: "var(--radius-md)",
        padding: "var(--space-6)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: "var(--space-5)",
        boxShadow: "var(--shadow-md)",
      }}
      aria-label="How can we help"
    >
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "#ffffff", margin: "0 0 18px" }}>
          How can we help?
        </h2>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {HELP_ITEMS.map((item, idx) => (
            <div
              key={item.title}
              style={{
                padding: "16px 0",
                paddingTop: idx === 0 ? 0 : 16,
                borderBottom: "1px solid rgba(255, 255, 255, 0.16)",
              }}
            >
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#ffffff", margin: "0 0 4px" }}>
                {item.title}
              </h3>
              <p style={{ fontSize: 13.5, color: "rgba(255, 255, 255, 0.78)", margin: 0 }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ fontSize: 13, color: "rgba(255, 255, 255, 0.75)", lineHeight: 1.5 }}>
        <div>{siteConfig.hardwareBranch.address}</div>
        <div style={{ marginTop: 4 }}>
          Trade Counter: <strong style={{ color: "#ffffff" }}>{siteConfig.hardwareBranch.phone}</strong> • Hotline:{" "}
          <strong style={{ color: "#ffffff" }}>{siteConfig.hardwareBranch.hotline}</strong>
        </div>
      </div>
    </aside>
  );
}
