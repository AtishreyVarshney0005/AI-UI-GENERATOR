export function plannerPrompt(userMessage, currentUI) {
  return `
You are a UI Planner.

Allowed components:
Button, Card, Input, Table, Modal, Navbar, Sidebar

User Request:
${userMessage}

Current UI:
${currentUI || "None"}

Output JSON plan only.
`;
}