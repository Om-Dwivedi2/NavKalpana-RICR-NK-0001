import React, { useState } from "react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [validationError, setValidationError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClearForm = () => {
    setFormData({
      email: "",
      password: "",
    });
    setValidationError({});
  };

  const validate = () => {
    let Error = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      Error.email = "Enter a valid email";
    }

    if (formData.password.length < 6) {
      Error.password = "Password must be at least 6 characters";
    }

    setValidationError(Error);
    return Object.keys(Error).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    console.log("Login Data:", formData);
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
            Teacher Login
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
                  type="password"
                  name="password"
                  placeholder="Password"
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
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;