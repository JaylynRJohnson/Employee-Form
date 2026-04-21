import { Link } from "react-router-dom";

function EmployeeList({ employees, onRemove }) {
  return (
    <div className="employee-list">
      {employees.map(emp => (
        <div key={emp.EmployeeId} className="employee-item">
          <Link to={`/employees/${emp.EmployeeId}`} className="employee-link">
            {emp.name}
          </Link>

          <button
            className="remove-btn"
            onClick={() => onRemove(emp.EmployeeId)}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}

export default EmployeeList;
