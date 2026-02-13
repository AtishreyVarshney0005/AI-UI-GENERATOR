export function generatorPrompt(plan) {
  return `
You are a React code generator.

Rules:
- Use only allowed components
- No inline styles
- No CSS
- Return JSX only

Plan:
${plan}
`;
}