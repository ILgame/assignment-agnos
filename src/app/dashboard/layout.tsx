"use client";

import { useEffect, useState } from "react";
import RoleAdmin from "./admin";
import RolePatient from "./patient";
import { useRouter } from "next/navigation";
import { Employee } from "@/types/employee";

export default function PageLayout() {
    // Get role from sessionStorage (client-side only)
    const [role, setRole] = useState<string>("patient");
    const [hasMounted, setHasMounted] = useState(false);
    const initialFormData: Employee = {
        id: "",
        firstName: "",
        middleName: "",
        lastName: "",
        dob: "",
        gender: "",
        phone: "",
        mail: "",
        address: "",
        language: "",
        nationality: "",
        religion: "",
        emergencyName: "",
        emergencyPhone: ""
    };

    const router = useRouter();
    const [formData, setFormData] = useState<Employee>(initialFormData);
    const [isOpenModal, setIsOpenModal] = useState(false);

    useEffect(() => {
        setHasMounted(true);
        if (typeof window === 'undefined') {
            setRole('patient');
            return;
        }
        const savedRole = sessionStorage.getItem('role');
        setRole(savedRole || 'patient');
    }, []);

    useEffect(() => {
        const savedRole = sessionStorage.getItem('role');
        if (savedRole === "admin") return;
        if (typeof window === 'undefined') return;

        const agnos = sessionStorage.getItem("agnos_patient");
        const parsed: Employee = agnos ? JSON.parse(agnos) : initialFormData;

        if (!parsed.id) {
            setIsOpenModal(true);
        }

        requestAnimationFrame(() => {
            setFormData(parsed);
        });
    }, [role]);

    const handleOpenModal = (data?: Employee) => {
        setFormData(data || initialFormData);
        setIsOpenModal(true);
    };

    const handleCloseModal = () => {
        setIsOpenModal(false);
    };

    return (
        <div className="grid grid-cols-1 gap-8 px-4 py-6">
            <div className="flex justify-between">
                {
                    role === "admin" ? (
                        <button
                            className="btn btn-soft btn-info rounded-full"
                            onClick={() => handleOpenModal()}
                        >
                            สร้างข้อมูล
                        </button>
                    ) : <div></div>
                }

                <button className="btn btn-soft btn-error rounded-full" onClick={() => {
                    sessionStorage.removeItem('role');
                    router.push('/login');
                }}>ออกจากระบบ</button>
            </div>

            {
                role === "admin" ? (
                    <RoleAdmin
                        isOpenModal={isOpenModal}
                        formData={formData}
                        onOpenModal={handleOpenModal}
                        onCloseModal={handleCloseModal}
                    />
                ) : (
                    <RolePatient
                        isOpenModal={isOpenModal}
                        formData={formData}
                        onOpenModal={handleOpenModal}
                        onCloseModal={handleCloseModal}
                    />
                )
            }

        </div>
    )
}