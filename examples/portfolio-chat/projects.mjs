// Small project catalog for the portfolio-chat example.
// Pure functions so they can be unit-tested without a browser or a wallet.

export const projects = [
  {
    name: "Sparkfolio",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    summary: "AI portfolio builder used by 50+ people; setup time down 70%.",
    tags: ["ai", "full-stack", "mern"],
  },
  {
    name: "IntelliSummary",
    stack: ["React", "Node.js"],
    summary: "AI summarisation tool; 95% accuracy, length down 70%.",
    tags: ["ai", "full-stack"],
  },
  {
    name: "EvoCartel",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    summary: "MERN e-commerce; checkout time down 50%, auth failures down 30%.",
    tags: ["ecommerce", "full-stack", "mern"],
  },
  {
    name: "Pet Care",
    stack: ["SwiftUI", "iOS"],
    summary: "Live iOS app built and shipped at TS Technology.",
    tags: ["ios", "swiftui", "mobile"],
  },
];

/** Case-insensitive search over name, stack, summary and tags. Empty query returns all. */
export function searchProjects(query = "") {
  const q = String(query).trim().toLowerCase();
  if (!q) return [...projects];
  return projects.filter((p) =>
    [p.name, p.summary, ...p.stack, ...p.tags].join(" ").toLowerCase().includes(q),
  );
}

/** One-line, visitor-safe description used in the chat system prompt context. */
export function describeProject(p) {
  return `${p.name} (${p.stack.join(", ")}): ${p.summary}`;
}
