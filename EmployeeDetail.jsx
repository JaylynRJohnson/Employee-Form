import React from "react";
import { useParams, Link } from "react-router-dom";

function EmployeeDetail({ employees }) {
  const { id } = useParams();
  const employee = employees.find(
    (emp) => emp.EmployeeId === parseInt(id)
  );

  if (!employee) {
    return (
      <div>
        <p>Employee not found.</p>
        <Link to="/">Back to List</Link>
      </div>
    );
  }

  return (
    <div className="employee-detail">
      <h2>{employee.name}</h2>
      <p>Role: {employee.role}</p>
      <p>Department: {employee.department}</p>

      <Link to="/">Back to Employee List</Link>
    </div>
  );
}

export default EmployeeDetail;
