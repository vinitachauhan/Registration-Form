import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    birthDate: "",
    gender: "",
    address1: "",
    address2: "",
    country: "",
    city: "",
    region: "",
    postalCode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, mobile, birthDate, gender, country } = formData;

    if (!name || !email || !mobile || !birthDate || !gender || country === "") {
      alert("Please fill in all required fields.");
      return;
    }

    alert("Form submitted successfully!");
    setFormData({
      name: "",
      email: "",
      mobile: "",
      birthDate: "",
      gender: "",
      address1: "",
      address2: "",
      country: "",
      city: "",
      region: "",
      postalCode: "",
    });
  };

  return (
    <section className="container">
      <header>Registration Form</header>
      <form className="form" onSubmit={handleSubmit}>
        <div className="input-box">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="input-box">
          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="column">
          <div className="input-box">
            <label>Mobile Number</label>
            <input
              type="text"
              name="mobile"
              placeholder="Enter mobile number"
              value={formData.mobile}
              onChange={handleChange}
            />
          </div>
          <div className="input-box">
            <label>Birth Date</label>
            <input
              type="date"
              name="birthDate"
              value={formData.birthDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="gender-box">
          <h3>Gender</h3>
          <div className="gender-option">
            {["Male", "Female", "Prefer not to say"].map((g) => (
              <div className="gender" key={g}>
                <input
                  type="radio"
                  id={`check-${g}`}
                  name="gender"
                  value={g}
                  checked={formData.gender === g}
                  onChange={handleChange}
                />
                <label htmlFor={`check-${g}`}>{g}</label>
              </div>
            ))}
          </div>
        </div>

        <div className="input-box address">
          <label>Address</label>
          <input
            type="text"
            name="address1"
            placeholder="Enter street address"
            value={formData.address1}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="address2"
            placeholder="Enter street address line 2"
            value={formData.address2}
            onChange={handleChange}
            required
          />
          <div className="column">
            <div className="select-box">
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
              >
                <option value="">Country</option>
                <option>India</option>
                <option>America</option>
                <option>Russia</option>
                <option>Australia</option>
                <option>Japan</option>
                <option>China</option>
                <option>Nepal</option>
                <option>Italy</option>
              </select>
            </div>
            <input
              type="text"
              name="city"
              placeholder="Enter your city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>
          <div className="column">
            <input
              type="text"
              name="region"
              placeholder="Enter your region"
              value={formData.region}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="postalCode"
              placeholder="Enter postal code"
              value={formData.postalCode}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button type="submit">Submit</button>
      </form>
    </section>
  );
}

export default App;