import ModalPatientForm from "@/components/modal_patient_from";
import { Employee } from "@/types/employee";
import { useState, useEffect } from "react";
import { getEmployees, deleteEmployee } from "@/utils/employeeStorage";
import { postEmployeeSyncMessage, subscribeEmployeeSync } from "@/utils/employeeChannel";
import { selectOptions } from "@/types/input";

interface RoleAdminProps {
    isOpenModal: boolean;
    formData: Employee;
    onOpenModal: (data?: Employee) => void;
    onCloseModal: () => void;
}

const gender: selectOptions[] = [
    { value: "", label: "-- เพศ --" },
    { value: "male", label: "ชาย" },
    { value: "female", label: "หญิง" }
];

export default function RoleAdmin({ isOpenModal, formData, onOpenModal, onCloseModal }: RoleAdminProps) {
    const [employeeData, setEmployeeData] = useState<Employee[]>(() => {
        return getEmployees();
    });

    useEffect(() => {
        // Subscribe to BroadcastChannel for updates
        const unsubscribe = subscribeEmployeeSync(() => {
            setEmployeeData(getEmployees());
        });
        return () => {
            if (unsubscribe) unsubscribe();
        };
    }, []);

    const handleSave = (formData: Employee) => {
        const employees = getEmployees();
        const idx = employees.findIndex(e => e.id === formData.id);
        // Update localStorage
        if (idx !== -1) {
            employees[idx] = formData;
        } else {
            employees.push({ ...formData });
        }
        localStorage.setItem('agnos_employees', JSON.stringify(employees));
        postEmployeeSyncMessage('update', { id: formData.id });
        setEmployeeData(employees);
        onCloseModal();
    };

    const handleDelete = (id: string) => {
        deleteEmployee(id);
        setEmployeeData(getEmployees());
    };

    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>
                            <th></th>
                            <th>ชื่อ-นามสกุล</th>
                            <th>เพศ</th>
                            <th>สัญชาติ</th>
                            <th>วันเกิด</th>
                            <th>วันที่สร้าง</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {employeeData.map((employee, index) => (
                            <tr key={index}>
                                <th>{index + 1}</th>
                                <td>{`${employee.firstName} ${employee.middleName} ${employee.lastName}`}</td>
                                <td>{ gender.find(g => g.value === employee.gender)?.label || employee.gender}</td>
                                <td>{ employee.nationality}</td>
                                <td>{employee.dob ? new Date(employee.dob).toLocaleDateString('th-TH', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''}</td>
                                <td>{new Date().toLocaleDateString()}</td>
                                <td>
                                    <div className="flex items-center justify-end gap-x-6">
                                        <button
                                            type="submit"
                                            className="btn btn-soft btn-info rounded-full"
                                            onClick={() => onOpenModal(employee)}
                                        >
                                            แก้ไขข้อมูล
                                        </button>
                                        <button
                                            type="submit"
                                            className="btn btn-soft btn-error rounded-full"
                                            onClick={() => handleDelete(employee.id!)}
                                        >
                                            ลบข้อมูล
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <ModalPatientForm
                key={formData?.id || 'new'}
                isOpen={isOpenModal}
                from={formData}
                onSave={handleSave}
                onClose={onCloseModal}
            />
        </div>
    );
}