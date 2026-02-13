const allowed = [
  "Button", "Card", "Input", "Table",
  "Modal", "Navbar", "Sidebar", "Chart"
];

export function validateCode(code) {
  return allowed.some(c => code.includes(`<${c}`));
}