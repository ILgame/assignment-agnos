import { Employee } from '@/types/employee';
import { selectOptions } from '@/types/input';
import { ModalProps } from '@/types/modal'
import { useEffect, useState } from 'react';
import InputField from "@/components/input_field";
import SelectField from "@/components/select_field";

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

export default function ModalPatientForm({ isOpen, from, onSave, onClose }: ModalProps<Employee>) {
    const [formData, setFormData] = useState<Employee>(from);
    const [required, setRequired] = useState(false);
    const [errorEmergencyPhone, setErrorEmergencyPhone] = useState('');

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    useEffect(() => {
        setFormData(from);
    }, [from]);

    const handleSave = () => {
        let validateFromData = false;
        if (formData.firstName === '' || formData.lastName === '' || formData.dob === '' || formData.gender === '' || formData.phone.length !== 10 || formData.mail === '' || formData.address === '' || formData.language === '' || formData.nationality === '') {
            validateFromData = true;
        }
        if (!formData.phone.startsWith('0')) {
            validateFromData = true;
        }
        if (formData.mail !== '' && !formData.mail.includes('@')) {
            validateFromData = true;
        }
        if (formData.emergencyPhone !== '' && formData.emergencyPhone.length < 10) {
            setErrorEmergencyPhone("กรอกหมายเลขโทรศัพท์ฉุกเฉินไม่ถูกต้อง");
            validateFromData = true;
        }
        if (validateFromData) {
            setRequired(true);
            return;
        }

        if (formData.id) {
            setRequired(false);
            onSave(formData);
            onClose();
            return;

        }
        const dataToSave: Employee = {
            ...formData,
            id: Date.now().toString()
        };

        onSave(dataToSave);

        setRequired(false);
        setFormData({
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
        });
        onClose();
    }

    const handleCancel = () => {
        onClose();
    };

    if (!isOpen) return null;

    return (
        <dialog className="modal modal-open modal-bottom sm:modal-middle">
            <div className="modal-box w-11/12 max-w-5xl">
                <header className="flex justify-between items-center">
                    <h3 className="font-bold text-lg">
                        ข้อมูลผู้ป่วย
                    </h3>
                </header>

                <div className="py-4">
                    <div className="relative mx-auto grid-cols-1 content-center gap-4 p-4">
                        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                            <div className="sm:col-span-2 sm:col-start-1">
                                <InputField id="firstName" label="ชื่อ" value={formData.firstName} type="text" required={required} errorMessage="กรุณากรอกชื่อ" placeholderText="กรอกชื่อจริง" onChange={(value) => handleChange("firstName", value)} />
                            </div>
                            <div className="sm:col-span-2">
                                <InputField id="middleName" label="ชื่อกลาง" value={formData.middleName} type="text" required={required} errorMessage="" placeholderText="กรอกชื่อกลาง" onChange={(value) => handleChange("middleName", value)} />
                            </div>
                            <div className="sm:col-span-2">
                                <InputField id="lastName" label="นามสกุล" value={formData.lastName} type="text" required={required} errorMessage="กรุณากรอกนามสกุล" placeholderText="กรอกนามสกุล" onChange={(value) => handleChange("lastName", value)} />
                            </div>

                            <div className="sm:col-span-3 sm:col-start-1">
                                <InputField id="dob" label="วันเกิด" value={formData.dob} type="date" required={required} errorMessage="กรุณาเลือกวันเกิด" placeholderText="เลือกวันเกิด" onChange={(value) => handleChange("dob", value)} />
                            </div>
                            <div className="sm:col-span-3">
                                <SelectField id="gender" label="เพศ" value={formData.gender} required={required} errorMessage="กรุณาเลือกเพศ" selectOptions={gender} onChange={(value) => handleChange("gender", value)} />
                            </div>


                            <div className="sm:col-span-3 sm:col-start-1">
                                <InputField id="phone" label="เบอร์โทรศัพท์" value={formData.phone} type="tel" required={required} errorMessage="กรุณากรอกเบอร์โทรศัพท์ให้ถูกต้อง" placeholderText="กรอกเบอร์โทรศัพท์" onChange={(value) => handleChange("phone", value)} />
                            </div>
                            <div className="sm:col-span-3">
                                <InputField id="mail" label="Email" value={formData.mail} type="email" required={required} errorMessage="กรุณากรอกอีเมล" placeholderText="กรอกอีเมล" onChange={(value) => handleChange("mail", value)} />
                            </div>

                            <div className="col-span-full">
                                <InputField id="address" label="ที่อยู่" value={formData.address} type="textarea" required={required} errorMessage="กรุณากรอกที่อยู่" placeholderText="กรอกที่อยู่" onChange={(value) => handleChange("address", value)} />
                            </div>


                            <div className="sm:col-span-2  sm:col-start-1">
                                <SelectField id="language" label="ภาษา" value={formData.language} required={required} errorMessage="กรุณาเลือกภาษา" selectOptions={Languages} onChange={(value) => handleChange("language", value)} />
                            </div>
                            <div className="sm:col-span-2">
                                <InputField id="nationality" label="สัญชาติ" value={formData.nationality} type="text" required={required} errorMessage="กรุณากรอกสัญชาติ" placeholderText="กรอกสัญชาติ" onChange={(value) => handleChange("nationality", value)} />
                            </div>
                            <div className="sm:col-span-2">
                                <SelectField id="religion" label="ศาสนา" value={formData.religion} required={required} errorMessage="กรุณาเลือกศาสนา" selectOptions={religion} onChange={(value) => handleChange("religion", value)} />
                            </div>

                            <div className="sm:col-span-2">
                                <InputField id="emergencyName" label="ชื่อผู้ติดต่อฉุกเฉิน" value={formData.emergencyName} type="text" required={false} errorMessage="" placeholderText="กรอกชื่อผู้ติดต่อฉุกเฉิน" onChange={(value) => handleChange("emergencyName", value)} />
                            </div>
                            <div className="sm:col-span-2">
                                <InputField id="emergencyPhone" label="เบอร์โทรศัพท์ผู้ติดต่อฉุกเฉิน" value={formData.emergencyPhone} type="tel" required={required && errorEmergencyPhone !== ''} errorMessage={errorEmergencyPhone} placeholderText="กรอกเบอร์โทรศัพท์ผู้ติดต่อฉุกเฉิน" onChange={(value) => handleChange("emergencyPhone", value)} />
                            </div>
                        </div >
                    </div>
                </div>
                <div className="modal-action">
                    <button
                        className="btn btn-soft btn-info rounded-full"
                        onClick={handleSave}
                    >
                        บีนทึก
                    </button>
                    {
                        formData.id && (
                            <button
                                className="btn btn-soft btn-error rounded-full"
                                onClick={handleCancel}
                            >
                                ยกเลิก
                            </button>
                        )
                    }

                </div>
            </div>
        </dialog>
    );
}