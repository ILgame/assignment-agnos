"use client";

import { useState, useEffect } from "react";
import PageLayout from "./dashboard/layout";
import Guard from "./Guard";

export default function Home() {
  const [hasMounted, setHasMounted] = useState(false);
  const [role, setRole] = useState<string>('patient');

  useEffect(() => {
    setHasMounted(true);
    if (typeof window === 'undefined') return 'patient';
    const savedRole = sessionStorage.getItem('role');
    setRole(savedRole ? savedRole : 'patient');
  }, [role]);


  if (!hasMounted) { return null; }

  return (
    <Guard>
      <PageLayout role={role}>
      </PageLayout>
    </Guard>
  )
}
