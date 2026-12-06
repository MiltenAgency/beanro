"use client";

import { useEffect, useState } from "react";
import { Agentation } from "agentation";

/** Hidden unless NEXT_PUBLIC_AGENTATION=1 is set (e.g. in .env.local). */
const enabled = process.env.NEXT_PUBLIC_AGENTATION === "1";

export function AgentationProvider() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!enabled || !mounted) return null;

  return <Agentation endpoint="http://localhost:4747" />;
}

