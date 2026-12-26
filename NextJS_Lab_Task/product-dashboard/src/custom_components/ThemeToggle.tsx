"use client";

import { useEffect, useState } from "react";
import Button from "./Button";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    const saved = localStorage.getItem("inventory-theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("inventory-theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <Button variant="secondary" ariaLabel="Toggle dark mode" onClick={() => setDark((value) => !value)}>
      {dark ? "Light" : "Dark"}
    </Button>
  );
}

