import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import EmployeeList from "./components/EmployeeList.jsx";
import EmployeeDetail from "./components/EmployeeDetail.jsx";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([
    { EmployeeId: 1, name: "Jaylyn Johnson", role: "Manager", department: "Sales" },
    { EmployeeId: 2, name: "Giovanni Menendez", role: "Developer", department: "IT" }
  ]);

  useEffect(() => {
    const saved = localStorage.getItem("employees");
    if (saved) {
      setEmployees(JSON.parse(saved));
    }
  }, []);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<EmployeeList employees={employees} />}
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
