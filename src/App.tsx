import { useState } from "react";
import Sidebar from "./components/sidebar";

import Dashboard from "./pages/Dashboard";
import Clips from "./pages/Clips";
import Notes from "./pages/Notes";
import OBS from "./pages/OBS";

type Page = "dashboard" | "clips" | "notes" | "obs";

export default function App() {
  const [page, setPage] = useState<Page>("dashboard");

  function renderPage() {
    switch (page) {
      case "dashboard":
        return <Dashboard />;
      case "clips":
        return <Clips />;
      case "notes":
        return <Notes />;
      case "obs":
        return <OBS />;
    }
  }

  return (
    <div style={{ display: "flex", width: "100vw", height: "100vh" }}>
      <Sidebar current={page} setPage={setPage} />

      <div
        style={{
          flex: 1,
          padding: 20,
          background: "#0f0f12",
        }}
      >
        {renderPage()}
      </div>
    </div>
  );
}
