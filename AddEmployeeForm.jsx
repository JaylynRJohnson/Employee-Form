import { useState } from "react";

function AddEmployeeForm({ onAdd }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAdd(name, role, department);

    setName("");
    setRole("");
    setDepartment("");
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        className="input-box"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Employee Name"
      />

      <input
        className="input-box"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        placeholder="Role"
      />

      <input
        className="input-box"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        placeholder="Department"
      />

      <button className="add-btn" type="submit">
        Add Employee
      </button>
    </form>
  );
}

export default AddEmployeeForm;
