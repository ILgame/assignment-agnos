import ModalPatientForm from "@/components/modal_patient_from";
import { Employee } from "@/types/employee";
import { useEffect, useState } from "react";
import { getEmployees, saveEmployee } from "@/utils/employeeStorage";
import { postEmployeeSyncMessage, subscribeEmployeeSync } from "@/utils/employeeChannel";
import { selectOptions } from "@/types/input";

const emptyEmployee: Employee = {
    id: '',
    firstName: '',
    middleName: '',
    lastName: '',
    dob: '',
    gender: '',
    phone: '',
    mail: '',
    address: '',
    language: '',
    nationality: '',
    religion: '',
    emergencyName: '',
    emergencyPhone: ''
};

interface RolePatientProps {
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
const Languages: selectOptions[] = [
    { value: "", label: "-- ภาษา --" },
    { value: "thai", label: "ไทย" },
    { value: "english", label: "อังกฤษ" }
];

const religion: selectOptions[] = [
    { value: "", label: "-- ศาสนา --" },
    { value: "buddhist", label: "พุทธ" },
    { value: "christian", label: "คริสต์" },
    { value: "muslim", label: "มุสลิม" },
    { value: "other", label: "อื่นๆ" }
];

export default function RolePatient({ isOpenModal, formData, onOpenModal, onCloseModal }: RolePatientProps) {

    const [patientData, setPatientData] = useState<Employee>(formData);

    useEffect(() => {
        setPatientData(formData);
    }, [formData]);

    useEffect(() => {
        // Subscribe to BroadcastChannel for updates
        const unsubscribe = subscribeEmployeeSync((msg) => {
            if (msg.type === 'update' && msg.payload?.id) {
                setPatientData(prev => {
                    const idToCheck = prev?.id || formData.id;
                    if (msg.payload.id === idToCheck) {
                        const updated = getEmployees().find(emp => emp.id === idToCheck);
                        if (updated && typeof window !== 'undefined') {
                            sessionStorage.setItem('agnos_patient', JSON.stringify(updated));
                        }
                        return updated || prev;
                    }
                    return prev;
                });
            }
        });


        return () => {
            if (unsubscribe) unsubscribe();
        };
    }, [formData.id]);


    const handleSave = (formData: Employee) => {
        let dataToSave = formData;
        if (!formData.id && patientData?.id) {
            dataToSave = { ...formData, id: patientData.id };
        }
        setPatientData(dataToSave);
        sessionStorage.setItem('agnos_patient', JSON.stringify(dataToSave));
        saveEmployee(dataToSave);
        postEmployeeSyncMessage('update', { id: dataToSave.id });
        onCloseModal();
    };
    if (!patientData) return null;

    return (
        <div className="mx-[6rem]">
            <div className="bg-base-100 rounded-box shadow-md">
                <div className="p-4">
                    <div className="flex justify-between">
                        <h2 className="text-xl font-bold mb-4">ข้อมูลผู้ป่วย</h2>
                        <button
                            type="submit"
                            className="btn btn-soft btn-info rounded-full"
                            onClick={() => { onOpenModal(patientData); console.log(patientData); }}
                        >
                            แก้ไขข้อมูล
                        </button>
                    </div>
                    {patientData ? (
                        <div className="relative mx-auto grid-cols-1 mt-8 content-center gap-4 p-4">
                            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                                <div className="sm:col-span-2 sm:col-start-1">
                                    <p><strong className="text-gray-400">ชื่อ-นามสกุล:</strong> {patientData.firstName} {patientData.middleName} {patientData.lastName}</p>
                                </div>
                                <div className="sm:col-span-2">
                                    <p><strong className="text-gray-400">วันเกิด:</strong> {patientData.dob ? new Date(patientData.dob).toLocaleDateString('th-TH', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''}</p>
                                    
                                </div>
                                <div className="sm:col-span-2">
                                    <p><strong className="text-gray-400">เพศ:</strong> {gender.find(g => g.value === patientData.gender)?.label || patientData.gender}</p>
                                </div>

                                <div className="sm:col-span-3">
                                    <p><strong className="text-gray-400">เบอร์โทรศัพท์:</strong> {patientData.phone}</p>
                                </div>
                                <div className="sm:col-span-3">
                                    <p><strong className="text-gray-400">อีเมล:</strong> {patientData.mail}</p>
                                </div>

                                <div className="col-span-full">
                                    <p><strong className="text-gray-400">ที่อยู่:</strong> {patientData.address}</p>
                                </div>

                                <div className="sm:col-span-2 sm:col-start-1">
                                    <p><strong className="text-gray-400">ภาษา:</strong> {Languages.find(l => l.value === patientData.language)?.label || patientData.language}</p>
                                </div>
                                <div className="sm:col-span-2">
                                    <p><strong className="text-gray-400">สัญชาติ:</strong> {patientData.nationality}</p>
                                </div>
                                <div className="sm:col-span-2">
                                    <p><strong className="text-gray-400">ศาสนา:</strong> {religion.find(r => r.value === patientData.religion)?.label || patientData.religion}</p>
                                </div>

                                <div className="sm:col-span-3">
                                    <p><strong className="text-gray-400">ชื่อผู้ติดต่อฉุกเฉิน:</strong> {patientData.emergencyName}</p>
                                </div>
                                <div className="sm:col-span-3">
                                    <p><strong className="text-gray-400">เบอร์โทรศัพท์ฉุกเฉิน:</strong> {patientData.emergencyPhone}</p>
                                </div>
                            </div>
                        </div>

                    ) : <p>ไม่มีข้อมูลผู้ป่วย</p>}
                </div>
            </div>

            <ModalPatientForm
                key={patientData?.id || 'new'}
                isOpen={isOpenModal}
                from={patientData}
                onSave={handleSave}
                onClose={onCloseModal}
            />
        </div>
    );
}