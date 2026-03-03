export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  position: string;
  salary: number;
  hireDate: string;
  avatar: string;
  status: 'active' | 'inactive';
}

export const DEPARTMENTS = [
  'Engineering',
  'Design',
  'Marketing',
  'HR',
  'Finance',
  'Operations'
];
