export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  studentNumber: string;
  active: boolean;
  level?: {
    id: number;
    name: string;
  };
}
