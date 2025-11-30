import { SelectProps } from "@/types/input";

export default function selectField({
    id, label, value, required, errorMessage, selectOptions, onChange
}: SelectProps) {
    return (
        <fieldset className="fieldset">
            <legend className="fieldset-legend">{label}</legend>
            <select className="select" id={id} value={value} required={required} onChange={e => onChange(e.target.value)}>
                {selectOptions?.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
            {
                required && errorMessage !== ''  && value === '' && (
                    <div className="label text-red-400">{errorMessage}</div>
                )
            }
        </fieldset>
    )
}