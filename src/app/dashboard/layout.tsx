"use client";

import { useEffect, useState } from "react";
import RoleAdmin from "./admin";
import RolePatient from "./patient";
import { useRouter } from "next/navigation";
import { Employee } from "@/types/employee";

export default function PageLayout({ role }: { role: string }) {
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
        if (role === "admin") return; // admin ไม่ต้องทำอะไร

        const agnos = typeof window !== 'undefined' ? sessionStorage.getItem("agnos_patient") : null;
        const parsed: Employee = agnos ? JSON.parse(agnos) : initialFormData;

        // ถ้า parsed.id ไม่มีค่า ให้เปิด modal
        if (!parsed.id) {
            setIsOpenModal(true);
        }

        // ตั้งค่า formData หลัง render modal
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