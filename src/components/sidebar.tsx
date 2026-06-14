type Page = "dashboard" | "clips" | "notes" | "obs";

interface Props {
  current: Page;
  setPage: (page: Page) => void;
}

const items: { id: Page; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "clips", label: "Clips" },
  { id: "notes", label: "Notes" },
  { id: "obs", label: "OBS" },
];

export default function Sidebar({ current, setPage }: Props) {
  return (
    <div
      style={{
        width: 240,
        height: "100vh",
        background: "#111216",
        borderRight: "1px solid #222",
        display: "flex",
        flexDirection: "column",
        padding: 12,
        gap: 8,
      }}
    >
      {/* HEADER */}
      <div
        style={{
          fontWeight: "bold",
          fontSize: 16,
          padding: 10,
          color: "#9ca3af",
        }}
      >
        STREAM HUB
      </div>

      {/* NAV */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {items.map((item) => {
          const active = current === item.id;

          return (
            <div
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`sidebar-item ${current === item.id ? "active" : ""} `}
            >
              {item.label}
            </div>
          );
        })}
      </div>

      {/* FOOTER */}
      <div style={{ marginTop: "auto", fontSize: 12, color: "#555" }}>
        v0.1 alpha
      </div>
    </div>
  );
}
