import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aleema Fatima — Front-End Web Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Aleema Fatima — Front-End Web Developer crafting responsive, user-focused websites with React, TypeScript, and modern web tech.",
      },
      { property: "og:title", content: "Aleema Fatima — Front-End Web Developer" },
      {
        property: "og:description",
        content:
          "Responsive, modern web experiences with clean code and intuitive design.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/aleric/index.html"
      title="Aleric Personal Portfolio"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        border: "none",
        margin: 0,
        padding: 0,
        display: "block",
      }}
    />
  );
}
