import type { Employee } from "../types/Employee";

// In-memory mock data. This behaves like a tiny API for this POC.
// Refreshing the browser resets the data.
let employees: Employee[] = [
  { id: 101, name: "John", role: "Backend Developer", department: "Engineering", isActive: true },
  { id: 102, name: "Martha", role: "UI Designer", department: "Design", isActive: true },
  { id: 103, name: "Justin", role: "QA Engineer", department: "Quality", isActive: false },
];

const wait = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getEmployees(): Promise<Employee[]> {
  await wait();
  return [...employees];
}

export async function addEmployee(input: Omit<Employee, "id">): Promise<Employee> {
  await wait(250);
  const employee: Employee = { ...input, id: Date.now() };
  employees = [...employees, employee];
  return employee;
}

export async function removeEmployee(id: number): Promise<void> {
  await wait(200);
  employees = employees.filter((employee) => employee.id !== id);
}

export async function updateEmployeeStatus(id: number): Promise<Employee | undefined> {
  await wait(200);
  employees = employees.map((employee) =>
    employee.id === id ? { ...employee, isActive: !employee.isActive } : employee
  );
  return employees.find((employee) => employee.id === id);
}
