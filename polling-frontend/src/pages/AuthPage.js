
import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ChartBarIcon } from "@heroicons/react/outline";
import { useDarkMode } from "../context/DarkModeContext"; 
import { toast } from "react-toastify";

const API_URL = "http://localhost:4000";

// Auth Page Component
const AuthPage = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { isDark } = useDarkMode();
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      setIsLoading(true);
      setError("");
      
      try {
        if (isLogin) {
          const res = await axios.post(`${API_URL}/api/users/login`, { 
            email: form.email, 
            password: form.password 
          });
          onLogin(res.data.token);
          toast.success("Login successful");
        } else {
          await axios.post(`${API_URL}/api/users/register`, form);
          setIsLogin(true);
          setForm({ ...form, name: "" });
          toast.success("Registered successfully please login");
        }
      } catch (err) {
        setError(err.response?.data?.error || "Something went wrong");
        toast.error("Login failed");
      } finally {
        setIsLoading(false);
      }
    };
  
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        isDark 
          ? "bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900" 
          : "bg-gradient-to-br from-purple-400 via-blue-400 to-purple-400"
      }`}>
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring" }}
          className={`rounded-2xl shadow-2xl p-8 w-full max-w-md ${
            isDark ? "bg-gray-800 text-white" : "bg-white text-gray-800"
          }`}
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <ChartBarIcon className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-3xl font-bold mb-2">{isLogin ? "Welcome Back" : "Create Account"}</h1>
            <p className="text-sm opacity-75">
              {isLogin ? "Sign in to continue voting" : "Join us to create and vote on polls"}
            </p>
          </div>
  
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4 text-sm"
            >
              {error}
            </motion.div>
          )}
  
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label className="block text-sm font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className={`w-full p-3 rounded-lg border ${
                    isDark 
                      ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" 
                      : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                  } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required={!isLogin}
                />
              </motion.div>
            )}
  
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input
                type="email"
                placeholder="email@example.com"
                className={`w-full p-3 rounded-lg border ${
                  isDark 
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" 
                    : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </motion.div>
  
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <label className="block text-sm font-medium mb-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className={`w-full p-3 rounded-lg border ${
                  isDark 
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" 
                    : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </motion.div>
  
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-500 text-white py-3 rounded-lg font-medium hover:bg-blue-600 
                       focus:ring-4 focus:ring-blue-300 transition-all duration-200 flex items-center justify-center"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-t-2 border-r-2 border-white rounded-full animate-spin"></div>
              ) : isLogin ? (
                "Login"
              ) : (
                "Create Account"
              )}
            </motion.button>
          </form>
  
          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className={`text-sm font-medium ${
                isDark ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"
              } transition-colors`}
            >
              {isLogin 
                ? "Don't have an account? Sign up now" 
                : "Already have an account? Sign in"}
            </button>
          </div>
        </motion.div>
      </div>
    );
  };
  

  export default AuthPage;