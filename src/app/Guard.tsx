"use client";

import { subscribeEmployeeSync } from "@/utils/employeeChannel";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Guard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Check if running in browser
        if (typeof window === 'undefined') return;

        // simulate loading และตรวจสอบ expire
        const role = sessionStorage.getItem('role');
        // ถ้า expire หมดหรือไม่มี ให้ redirect ไป login
        if (!role) {
            if (pathname !== '/login') {
                router.replace('/login');
            }
        }
    }, [router, pathname]);

    // ถ้า session ยังไม่หมด ให้ render เนื้อหาปกติ
    return <>{children}</>;
}
