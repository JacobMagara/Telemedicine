import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/Input";
import Button from "../../components/Button";
import "../../index.css";

const Login = () => {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "", remember: false });

  const handleSubmit = (e) => {
    e.preventDefault();
    login(form.email, form.password);
  };

  return (
    <div className="flex-center">
      <div className="login-box">
        <form onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold mb-6 text-center">Patient Login</h2>

          {/* Email Input */}
          <div className="input-box mb-4">
            <span className="icon">
              <i className="fa-solid fa-user"></i>
            </span>
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          {/* Password Input */}
          <div className="input-box mb-4">
            <span className="icon">
              <i className="fa-solid fa-lock"></i>
            </span>
            <Input
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          {/* Remember & Forgot Password */}
          <div className="flex justify-between items-center mb-4 text-sm">
            <label>
              <input
                type="checkbox"
                checked={form.remember}
                onChange={(e) => setForm({ ...form, remember: e.target.checked })}
              />{" "}
              Remember me
            </label>
            <a href="#" className="text-blue-600 hover:text-blue-800">
              Forgot Password?
            </a>
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full mb-4">
            Login
          </Button>

          {/* Register Link */}
          <div className="register-link text-center text-sm">
            <p>
              Don’t have an account?{" "}
              <a href="/register" className="text-blue-600 hover:text-blue-800">
                Register
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
