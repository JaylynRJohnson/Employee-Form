import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import EmployeeList from "./components/EmployeeList.jsx";
import EmployeeDetail from "./components/EmployeeDetail.jsx";
import AddEmployeeForm from "./components/AddEmployeeForm.jsx";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState(() => {
    const saved = localStorage.getItem("employees");
    return saved
      ? JSON.parse(saved)
      : [
          { EmployeeId: 1, name: "Jaylyn Johnson", role: "Manager", department: "Sales" },
          { EmployeeId: 2, name: "Giovanni Menendez", role: "Developer", department: "IT" }
        ];
  });

  // Save to localStorage whenever employees change
  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  // Add employee
  const addEmployee = (name, role, department) => {
    const newEmployee = {
      EmployeeId: Date.now(),
      name,
      role,
      department
    };
    setEmployees([...employees, newEmployee]);
  };

  // Remove employee
  const removeEmployee = (id) => {
    setEmployees(employees.filter(emp => emp.EmployeeId !== id));
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
			  <div className="page-container">
				<h1 className="page-title">Employee Management</h1>

				<AddEmployeeForm onAdd={addEmployee} />
				<EmployeeList employees={employees} onRemove={removeEmployee} />
			  </div>
			}
        />
        <Route
          path="/employees/:id"
          element={<EmployeeDetail employees={employees} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
