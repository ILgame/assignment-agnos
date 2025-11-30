"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
    const router = useRouter();

    const [username, setUsername] = useState('');

    const login = () => {
        if (username.includes('admin')) {
            sessionStorage.setItem('role', 'admin');
        } else {
            sessionStorage.setItem('role', 'patient');
            sessionStorage.setItem('agnos_patient', JSON.stringify({ id: "", firstName: username, middleName: "", lastName: "", dob: "", gender: "", phone: "", mail: "", address: "", language: "", nationality: "", religion: "", emergencyName: "", emergencyPhone: "" }));
        }
        // Simulate login process
        router.push('/');
    }

    return (
        <div className="h-[100vh] flex items-center justify-center">
            <div className="grid justify-center">
                <div className="card w-96 bg-base-100 shadow-md">
                    <div className="card-body">
                        <div className="flex justify-center">
                            <h2 className="text-3xl font-bold">Log In</h2>
                        </div>
                        <div className="mt-10 grid grid-cols-1 gap-4 text-xs">
                            <input type="text" placeholder="ชื่อผู้ใช้" className="input rounded-full" value={username} onChange={(e) => setUsername(e.target.value)} />
                            <input type="password" placeholder="รหัสผ่าน" className="input rounded-full" />
                        </div>
                        <div className="mt-8 align-middle text-center">
                            <button className="btn btn-soft btn-info" type="submit" onClick={login}>เข้าสู่ระบบ</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}