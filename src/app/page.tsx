"use client";

import { useState, useEffect } from "react";
import PageLayout from "./dashboard/layout";
import Guard from "./Guard";

export default function Home() {


  return (
    <Guard>
      <PageLayout>
      </PageLayout>
    </Guard>
  )
}
