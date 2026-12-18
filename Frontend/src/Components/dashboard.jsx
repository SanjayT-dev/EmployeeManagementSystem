import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard({ setLogin }) {
  
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  useEffect(() => {
    async function getProfile() {
      const token = localStorage.getItem("token");
      try{
        const response = await fetch("http://localhost:5000/api/profile", {
          headers: {
            Authorization: token
          }
        });
        if (response.ok) {
          const data = await response.json();
          setEmployee(data);
        } else {
          localStorage.removeItem("token");
          setLogin(false);
          navigate("/login");
        }
      } catch (error) {
        console.log("Error:", error);
      }
    }
    getProfile();
  }, []);

  function handleLogout() {
    localStorage.removeItem("token");
    setLogin(false);
    navigate("/login");
  }
  if (!employee) {
    return <h3 className="text-center mt-5">Loading employee details...</h3>;
  }
  return (
  <div className="container mt-5">
    <h2 className="text-center mb-4">Employee Dashboard</h2>
    <div className="card p-4">
      <h4>Employee Details</h4>
      <p><strong>First Name:</strong> {employee.firstName}</p>
      <p><strong>Last Name:</strong> {employee.lastName}</p>
      <p><strong>Age:</strong> {employee.age}</p>
      <p><strong>Gender:</strong> {employee.gender}</p>
      <p><strong>Phone:</strong> {employee.phone}</p>
      <p><strong>Email:</strong> {employee.email}</p>
      <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}
export default Dashboard;

