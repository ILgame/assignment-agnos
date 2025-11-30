import { InputProps } from "@/types/input";

export default function inputField({
    id, label, value, type, required, errorMessage, placeholderText, onChange
}: InputProps) {

    const handleTelChange = (value: string) => {
        // อนุญาตเฉพาะตัวเลขและตรวจสอบว่าขึ้นต้นด้วย 0
        const numericValue = value.replace(/\D/g, '');
        if (numericValue === '' || numericValue[0] === '0') {
            onChange(numericValue);
        }
    };

    return (
        <fieldset className="fieldset">
            <legend className="fieldset-legend">{label}</legend>
            {
                type !== "textarea" && (
                    type !== "tel" ? (
                        type !== "email" ? (
                            <input type={type} className="input" placeholder={placeholderText} id={id} value={value} required={required} onChange={e => onChange(e.target.value)} />
                        ) : (
                            <input type="email" pattern="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}" className="input" placeholder={placeholderText} id={id} value={value} required={required} onChange={e => onChange(e.target.value)} />
                        )
                    ) : (
                        <input type="tel" pattern="0[0-9]{9}" minLength={10} maxLength={10} className="input" placeholder={placeholderText} id={id} value={value} required={required} onChange={e => handleTelChange(e.target.value)} />
                    )
                )
            }
            {
                type === "textarea" && (
                    <textarea className="textarea h-24" placeholder={placeholderText} id={id} value={value} required={required} onChange={e => onChange(e.target.value)}></textarea>
                )
            }
            {
                required && errorMessage !== '' && ((value === '' && type !== 'tel') || (type === 'tel' && value.length !== 10)) && (
                    <div className="label text-red-400">{errorMessage}</div>
                )
            }
        </fieldset>
    )
}