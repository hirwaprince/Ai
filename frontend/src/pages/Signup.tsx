// src/pages/Signup.tsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaUser,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
  FaGoogle,
  FaApple,
  FaChartLine,
  FaCheck,
} from "react-icons/fa";
import { useAuth } from "../App";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  // Password strength checks
  const passwordChecks = [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "One uppercase letter", met: /[A-Z]/.test(password) },
    { label: "One lowercase letter", met: /[a-z]/.test(password) },
    { label: "One number", met: /\d/.test(password) },
  ];

  const passwordStrength = passwordChecks.filter((c) => c.met).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (passwordStrength < 3) {
      setError("Please create a stronger password");
      return;
    }

    if (!agreedToTerms) {
      setError("Please agree to the terms and conditions");
      return;
    }

    setIsLoading(true);

    try {
      await signup(email, password, name);
      navigate("/dashboard");
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-primary-300/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 left-1/4 w-[400px] h-[400px] bg-primary-400/5 rounded-full blur-3xl" />
        </div>

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(121, 218, 211, 0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(121, 218, 211, 0.3) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 lg:px-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center shadow-glow-teal">
              <FaChartLine className="text-2xl text-dark-900" />
            </div>
            <span className="font-display font-extrabold text-2xl text-primary-300">
              IntelliTrade
            </span>
          </Link>

          {/* Headline */}
          <h1 className="font-display font-bold text-4xl lg:text-5xl text-text-primary leading-tight mb-6">
            Start Your
            <br />
            <span className="text-primary-300">Trading Journey</span>
          </h1>

          <p className="text-text-muted text-lg max-w-md mb-12">
            Join thousands of traders who use ALTIE to make smarter decisions and maximize their profits.
          </p>

          {/* Features */}
          <div className="space-y-4">
            {[
              "AI-powered market analysis",
              "Real-time trading signals",
              "Risk management tools",
              "24/7 portfolio monitoring",
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-primary-300/20 flex items-center justify-center">
                  <FaCheck className="text-xs text-primary-300" />
                </div>
                <span className="text-text-secondary">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-20 right-20 opacity-20">
          <div className="w-32 h-32 border border-primary-300/50 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 overflow-y-auto">
        <div className="w-full max-w-md py-8">
          {/* Mobile Logo */}
          <Link to="/" className="flex lg:hidden items-center justify-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center">
              <FaChartLine className="text-xl text-dark-900" />
            </div>
            <span className="font-display font-extrabold text-xl text-primary-300">
              IntelliTrade
            </span>
          </Link>

          {/* Form Card */}
          <div className="card p-8 lg:p-10">
            <div className="text-center mb-8">
              <h2 className="font-display font-bold text-2xl text-text-primary mb-2">
                Create Account
              </h2>
              <p className="text-text-muted text-sm">
                Start trading smarter with AI assistance
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-text-muted mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                    className="input pl-12"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-text-muted mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="input pl-12"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-text-muted mb-2">
                  Password
                </label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create a password"
                    required
                    className="input pl-12 pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-dark hover:text-text-muted transition-colors"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                {/* Password Strength */}
                {password && (
                  <div className="mt-3 space-y-2">
                    {/* Strength Bar */}
                    <div className="flex gap-1">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded-full transition-colors ${
                            passwordStrength >= level
                              ? passwordStrength === 4
                                ? "bg-green-400"
                                : passwordStrength >= 3
                                ? "bg-yellow-400"
                                : "bg-red-400"
                              : "bg-dark-600"
                          }`}
                        />
                      ))}
                    </div>

                    {/* Checks */}
                    <div className="grid grid-cols-2 gap-2">
                      {passwordChecks.map((check, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center gap-2 text-xs ${
                            check.met ? "text-green-400" : "text-text-dark"
                          }`}
                        >
                          <FaCheck className={check.met ? "opacity-100" : "opacity-30"} />
                          <span>{check.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-text-muted mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-dark" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
                    required
                    className={`input pl-12 pr-12 ${
                      confirmPassword && password !== confirmPassword
                        ? "border-red-500/50 focus:border-red-500"
                        : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-dark hover:text-text-muted transition-colors"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-red-400 text-xs mt-2">Passwords do not match</p>
                )}
              </div>

              {/* Terms */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded border-white/20 bg-dark-700 text-primary-300 focus:ring-primary-300/50"
                />
                <span className="text-sm text-text-muted leading-relaxed">
                  I agree to the{" "}
                  <a href="#" className="text-primary-300 hover:underline">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-primary-300 hover:underline">
                    Privacy Policy
                  </a>
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || !agreedToTerms}
                className="w-full btn-primary py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-dark-900/30 border-t-dark-900 rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Create Account</span>
                    <FaArrowRight />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="divider" />
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-4 bg-dark-800 text-text-dark text-sm">
                or sign up with
              </span>
            </div>

            {/* Social Signup */}
            <div className="grid grid-cols-2 gap-4">
              <button className="btn-secondary py-3">
                <FaGoogle className="text-lg" />
                <span>Google</span>
              </button>
              <button className="btn-secondary py-3">
                <FaApple className="text-lg" />
                <span>Apple</span>
              </button>
            </div>

            {/* Login Link */}
            <p className="text-center text-text-muted text-sm mt-8">
              Already have an account?{" "}
              <Link to="/login" className="text-primary-300 font-medium hover:underline">
                Sign in
              </Link>
            </p>
          </div>

          {/* Footer */}
          <p className="text-center text-text-dark text-xs mt-8">
            Protected by reCAPTCHA and subject to our{" "}
            <a href="#" className="text-text-muted hover:text-primary-300">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}