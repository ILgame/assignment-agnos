export interface InputProps {
    id: string;
    label: string;
    value: string;
    type: string;
    required: boolean;
    errorMessage: string;
    placeholderText: string;
    onChange: (value: string) => void;
}

export interface SelectProps {
    id: string;
    label: string;
    value: string;
    required: boolean;
    errorMessage: string;
    selectOptions: selectOptions[];
    onChange: (value: string) => void;
}

export interface selectOptions {
    value: string;
    label: string;
}