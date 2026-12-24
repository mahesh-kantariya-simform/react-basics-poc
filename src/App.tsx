import { useEffect, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";
import StatCard from "./components/StatCard";
import TopicLabel from "./components/TopicLabel";
import { addEmployee, getEmployees, removeEmployee, updateEmployeeStatus } from "./services/employeeApi";
import type { Employee } from "./types/Employee";

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Simulates loading data from an API when the component first renders.
  useEffect(() => {
    async function loadEmployees() {
      try {
        setError("");
        const data = await getEmployees();
        setEmployees(data);
      } catch {
        setError("Unable to load employees. Please try again.");
      } finally {
        setIsLoading(false);
      }
    }
    void loadEmployees();
  }, []);

  const activeCount = employees.filter((employee) => employee.isActive).length;

  // Derived data: no separate state is needed for the filtered list.
  const query = searchTerm.trim().toLowerCase();
  const filteredEmployees = employees.filter((employee) =>
    [employee.name, employee.role, employee.department].some((value) => value.toLowerCase().includes(query))
  );

  async function handleAdd(input: Omit<Employee, "id">) {
    const created = await addEmployee(input);
    setEmployees((current) => [...current, created]);
  }

  async function handleDelete(id: number) {
    await removeEmployee(id);
    setEmployees((current) => current.filter((employee) => employee.id !== id));
  }

  async function handleToggleStatus(id: number) {
    const updated = await updateEmployeeStatus(id);
    if (!updated) return;
    setEmployees((current) => current.map((employee) => employee.id === id ? updated : employee));
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-mark">R</div>
        <div className="brand-copy"><strong>React Basics POC</strong><span>Interactive learning sample</span></div>
        <span className="stack-tag">React + TypeScript + Vite</span>
      </header>

      <section className="intro">
        <div>
          
          <h1>Employee directory</h1>
          <p className="intro-copy">Explore core React concepts through a small, working application. Each section identifies the concepts it demonstrates.</p>
        </div>
        <TopicLabel>JSX + Components + Composition</TopicLabel>
      </section>

      <section className="stats-grid">
        <StatCard title="Total employees" value={employees.length} helper="Employees in the directory" />
        <StatCard title="Active employees" value={activeCount} helper="Currently marked as active" />
        <StatCard title="Inactive employees" value={employees.length - activeCount} helper="Currently marked as inactive" />
      </section>

      <div className="content-grid">
        <div className="main-column">
          <EmployeeForm onAdd={handleAdd} />

          <section className="panel search-panel">
            <div className="section-heading">
              <div><h2>Find an employee</h2><p className="muted">Search by name, role or department</p></div>
              <TopicLabel>Controlled input + Derived data + filter()</TopicLabel>
            </div>
            <input className="search-input" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search employees..." />
          </section>

          {isLoading ? (
            <section className="panel feedback"><span className="spinner" /> Loading employees… <TopicLabel>Conditional rendering</TopicLabel></section>
          ) : error ? (
            <section className="panel feedback error-message">{error}</section>
          ) : (
            <EmployeeTable employees={filteredEmployees} onToggleStatus={(id) => void handleToggleStatus(id)} onDelete={(id) => void handleDelete(id)} />
          )}
        </div>

        <aside className="side-column">
          <section className="panel concept-panel">
            <p className="eyebrow">CONCEPT MAP</p>
            <h2>What this POC demonstrates</h2>
            <ul className="concept-list">
              <li><span>01</span><div><strong>Components & JSX</strong><small>Split UI into reusable pieces</small></div></li>
              <li><span>02</span><div><strong>Props & callbacks</strong><small>Pass data down, notify parent up</small></div></li>
              <li><span>03</span><div><strong>useState</strong><small>Store and update UI state</small></div></li>
              <li><span>04</span><div><strong>Events & forms</strong><small>Respond to user interaction</small></div></li>
              <li><span>05</span><div><strong>Lists & keys</strong><small>Render collections predictably</small></div></li>
              <li><span>06</span><div><strong>Conditional rendering</strong><small>Loading, error and empty states</small></div></li>
              <li><span>07</span><div><strong>useEffect & mock API</strong><small>Load data asynchronously</small></div></li>
            </ul>
          </section>

          <section className="note-card">
            <strong>Mock API note</strong>
            <p>Data is served by asynchronous functions in <code>src/services/employeeApi.ts</code>. No backend or database is required. Refreshing the page resets the sample data.</p>
          </section>
        </aside>
      </div>
    </main>
  );
}
