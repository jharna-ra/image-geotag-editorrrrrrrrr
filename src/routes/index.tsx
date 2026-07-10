import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Geotag Studio — Batch Crop & Geotag Stamping" },
      {
        name: "description",
        content:
          "Batch crop your photos and stamp a geotag image at the bottom — fast, in your browser.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  // Full app is a self-contained static HTML in /public. Redirect so it loads
  // top-level (no iframe) — file inputs, drag-and-drop, and ZIP download all
  // behave exactly as authored.
  useEffect(() => {
    window.location.replace("/geotag.html");
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#14161A",
        color: "#EDEAE3",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <a href="/geotag.html" style={{ color: "#E8A33D" }}>
        Opening Geotag Studio…
      </a>
    </div>
  );
}
