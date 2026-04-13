import { useState } from "react";
import "./EmployeeForm.css";

function EmployeeForm({ onAddEmployee }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    department: ""
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    onAddEmployee(formData);
    setFormData({ name: "", email: "", title: "", department: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <h2>New Employee Form</h2>

      <label>Name:</label>
      <input name="name" value={formData.name} onChange={handleChange} />

      <label>Email:</label>
      <input name="email" value={formData.email} onChange={handleChange} />

      <label>Title:</label>
      <input name="title" value={formData.title} onChange={handleChange} />

      <label>Department:</label>
      <input name="department" value={formData.department} onChange={handleChange} />

      <button type="submit">Submit</button>
    </form>
  );
}

export default EmployeeForm;
