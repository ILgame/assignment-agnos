import { Employee } from '@/types/employee';

const STORAGE_KEY = 'agnos_employees';

export function getEmployees(): Employee[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

export function saveEmployee(employee: Employee) {
    const employees = getEmployees();
    const idx = employees.findIndex(e => e.id === employee.id);
    if (idx !== -1) {
        employees[idx] = employee;
    } else {
        employees.push(employee);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}

export function deleteEmployee(id: string) {
    const employees = getEmployees().filter(e => e.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}

export function setEmployees(employees: Employee[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
}
