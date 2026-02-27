import React, { useState } from "react";

const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    designation: "",
    password: "",
    confirmPassword: "",
  });

  const [validationError, setValidationError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClearForm = () => {
    setFormData({
      name: "",
      email: "",
      designation: "",
      password: "",
      confirmPassword: "",
    });
    setValidationError({});
  };

  const validate = () => {
    let Error = {};

    if (formData.name.trim().length < 3) {
      Error.name = "Name must be at least 3 characters";
    } else if (!/^[A-Za-z ]+$/.test(formData.name)) {
      Error.name = "Only alphabets and spaces allowed";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      Error.email = "Enter a valid email";
    }

    if (formData.designation.trim().length < 3) {
      Error.designation = "Designation must be at least 3 characters";
    }

    if (!/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{6,}$/.test(formData.password)) {
      Error.password =
        "Password must include uppercase, lowercase, number & 6+ chars";
    }

    if (formData.password !== formData.confirmPassword) {
      Error.confirmPassword = "Passwords do not match";
    }

    setValidationError(Error);
    return Object.keys(Error).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    console.log("Form Data:", formData);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-8"
      style={{ background: "var(--color-bg)" }}
    >
      <div className="max-w-xl w-full">
        <div className="text-center mb-8">
          <h1
            className="text-3xl font-semibold mb-2"
            style={{ color: "var(--color-text-main)" }}
          >
            Teacher Registration
          </h1>
        </div>

        <div
          className="rounded-xl p-8"
          style={{
            background: "var(--color-card)",
            border: "1px solid var(--color-border)",
            boxShadow: "var(--shadow-card)",
          }}
        >
          <form onSubmit={handleSubmit} onReset={handleClearForm}>
            <div className="space-y-4">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg outline-none"
                  style={{ border: "1px solid var(--input-border)" }}
                />
                {validationError.name && (
                  <span className="text-xs text-red-500">
                    {validationError.name}
                  </span>
                )}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg outline-none"
                  style={{ border: "1px solid var(--input-border)" }}
                />
                {validationError.email && (
                  <span className="text-xs text-red-500">
                    {validationError.email}
                  </span>
                )}
              </div>

              <div>
                <input
                  type="text"
                  name="designation"
                  placeholder="Designation"
                  value={formData.designation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg outline-none"
                  style={{ border: "1px solid var(--input-border)" }}
                />
                {validationError.designation && (
                  <span className="text-xs text-red-500">
                    {validationError.designation}
                  </span>
                )}
              </div>

              <div>
                <input
                  type="password"
                  name="password"
                  placeholder="Create Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg outline-none"
                  style={{ border: "1px solid var(--input-border)" }}
                />
                {validationError.password && (
                  <span className="text-xs text-red-500">
                    {validationError.password}
                  </span>
                )}
              </div>

              <div>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg outline-none"
                  style={{ border: "1px solid var(--input-border)" }}
                />
                {validationError.confirmPassword && (
                  <span className="text-xs text-red-500">
                    {validationError.confirmPassword}
                  </span>
                )}
              </div>
            </div>

            <div className="flex gap-4 pt-8 mt-6 border-t border-gray-200">
              <button
                type="reset"
                className="flex-1 py-3 rounded-lg font-medium bg-gray-200"
              >
                Clear Form
              </button>

              <button
                type="submit"
                className="flex-1 py-3 rounded-lg text-white font-medium"
                style={{ background: "var(--color-primary)" }}
              >
                Register
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Registration;