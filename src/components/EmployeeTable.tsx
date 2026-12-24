import type { Employee } from "../types/Employee";
import TopicLabel from "./TopicLabel";

interface EmployeeTableProps {
  employees: Employee[];
  onToggleStatus: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function EmployeeTable({ employees, onToggleStatus, onDelete }: EmployeeTableProps) {
  return (
    <section className="panel">
      <div className="section-heading table-heading">
        <div>
          <h2>Employee directory</h2>
          <p className="muted">Search, change status or remove an employee</p>
        </div>
        <TopicLabel>Props + map() + Keys + Conditional rendering</TopicLabel>
      </div>

      {employees.length === 0 ? (
        <div className="empty-state">
          <strong>No employees found</strong>
          <p className="muted">Try another search or add an employee.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Employee</th><th>Department</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>
                    <div className="person-cell">
                      <span className="avatar">{employee.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span>
                      <span><strong>{employee.name}</strong><small>{employee.role}</small></span>
                    </div>
                  </td>
                  <td>{employee.department}</td>
                  <td><span className={employee.isActive ? "status active" : "status inactive"}>{employee.isActive ? "Active" : "Inactive"}</span></td>
                  <td>
                    <div className="actions">
                      <button className="text-button" onClick={() => onToggleStatus(employee.id)}>
                        Toggle status
                      </button>
                      <button className="text-button danger" onClick={() => onDelete(employee.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
