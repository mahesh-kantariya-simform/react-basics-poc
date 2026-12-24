import { useState, type FormEvent } from "react";
import TopicLabel from "./TopicLabel";

interface EmployeeFormProps {
  onAdd: (employee: { name: string; role: string; department: string; isActive: boolean }) => Promise<void>;
}

export default function EmployeeForm({ onAdd }: EmployeeFormProps) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !role.trim()) return;

    setSaving(true);
    try {
      await onAdd({ name: name.trim(), role: role.trim(), department, isActive: true });
      setName("");
      setRole("");
      setDepartment("Engineering");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>Add an employee</h2>
          <p className="muted">A small controlled form</p>
        </div>
        <TopicLabel>useState + Controlled inputs + Events</TopicLabel>
      </div>

      <form className="employee-form" onSubmit={handleSubmit}>
        <label>
          Name
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Neha Joshi" />
        </label>
        <label>
          Role
          <input value={role} onChange={(event) => setRole(event.target.value)} placeholder="e.g. .NET Developer" />
        </label>
        <label>
          Department
          <select value={department} onChange={(event) => setDepartment(event.target.value)}>
            <option>Engineering</option>
            <option>Design</option>
            <option>Quality</option>
            <option>Human Resources</option>
          </select>
        </label>
        <button className="primary-button" type="submit" disabled={saving || !name.trim() || !role.trim()}>
          {saving ? "Adding..." : "Add employee"}
        </button>
      </form>
    </section>
  );
}
