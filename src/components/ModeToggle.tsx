"use client";

import * as React from "react";
import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button"; // Button UI can stay in ui/ folder

export default function ModeToggle() {
  const { setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    
    // Check initial state
    const isCurrentlyDark = document.documentElement.classList.contains("dark");
    setIsDark(isCurrentlyDark);

    // Watch the HTML tag directly for class additions/removals
    const observer = new MutationObserver(() => {
      const checkDark = document.documentElement.classList.contains("dark");
      setIsDark(checkDark);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const handleToggle = () => {
    if (isDark) {
      setTheme("light");
      setIsDark(false);
    } else {
      setTheme("dark");
      setIsDark(true);
    }
  };

  if (!mounted) {
    return (
      <Button variant="outline" size="icon" disabled>
        <span className="h-[1.2rem] w-[1.2rem]" />
      </Button>
    );
  }

  return (
    <Button variant="outline" size="icon" onClick={handleToggle}>
      {isDark ? (
        <MoonIcon className="h-[1.2rem] w-[1.2rem] text-white" />
      ) : (
        <SunIcon className="h-[1.2rem] w-[1.2rem] text-black" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}