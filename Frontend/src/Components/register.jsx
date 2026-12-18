import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {

  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  async function handleRegister(e) {
    e.preventDefault();
    const form = e.target;
    const employee = {
      firstName: form.firstName.value.trim(),
      lastName: form.lastName.value.trim(),
      age: form.age.value,
      gender: form.gender.value,
      phone: form.phone.value,
      email: form.email.value.trim(),
      password: form.password.value
    };
    if (employee.age <= 0 || !Number.isInteger(Number(employee.age))) {
      setMessage("Enter a valid age");
      return;
    }
    if (!/^[0-9]{10}$/.test(employee.phone)) {
      setMessage("Enter a valid 10-digit phone number");
      return;
    }
    if (employee.password.length < 8) {
      setMessage("Password must contain at least 8 characters");
      return;
    }
    try {
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
      });
      const data = await response.text();
      if (response.ok) {
        alert(data);
        navigate("/login");
      } else {
        setMessage(data);
      }
    } catch (error) {
      setMessage("Server connection failed");
    }
  }
  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Employee Registration</h2>
      <form className="row g-3" onSubmit={handleRegister}>
        <div className="col-md-6">
          <label className="form-label">First Name</label>
          <input type="text" className="form-control" name="firstName" placeholder="First Name" required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Last Name</label>
          <input type="text" className="form-control" name="lastName" placeholder="Last Name" required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Age</label>
          <input type="number" className="form-control" name="age" placeholder="Age" min="1" step="1" required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Gender</label>
          <select className="form-select" name="gender" required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label">Phone Number</label>
          <input type="tel" className="form-control" name="phone"
            placeholder="Phone Number" pattern="[0-9]{10}" maxLength="10" required />
        </div>
        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" name="email"
            placeholder="Email Address" required />
        </div>
        <div className="col-12">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" name="password"
            placeholder="Password" minLength="8" required />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-primary">Register</button>
        </div>
        <p className="text-danger text-center">{message}</p>
        <p className="text-center">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
export default Register;