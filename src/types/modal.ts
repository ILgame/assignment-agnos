export interface ModalProps<T> {
    isOpen: boolean;
    from: T;
    onSave: (data: T) => void;
    onClose: () => void;
}