import React from "react";
import { UI_COMPONENTS } from "../components/ui";

export function runCode(code) {
  if (!code) return null;

  try {
    const Component = new Function(
      "React",
      ...Object.keys(UI_COMPONENTS),
      `return ${code}`
    );
    return <Component React={React} {...UI_COMPONENTS} />;
  } catch {
    return <p>Invalid code</p>;
  }
}