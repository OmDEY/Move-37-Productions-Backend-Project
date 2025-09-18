import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { useDarkMode } from "../context/DarkModeContext";
import { PlusIcon } from "@heroicons/react/outline";
import { toast } from "react-toastify";

const API_URL = 'http://localhost:4000'

export const CreatePollModal = ({ isOpen, onClose, token, onPollCreated }) => {
    const [question, setQuestion] = useState("");
    const [options, setOptions] = useState(["", ""]);
    const [isLoading, setIsLoading] = useState(false);
    const { isDark } = useDarkMode();
  
    const addOption = () => {
      setOptions([...options, ""]);
    };
  
    const updateOption = (index, value) => {
      const newOptions = [...options];
      newOptions[index] = value;
      setOptions(newOptions);
    };
  
    const removeOption = (index) => {
      if (options.length <= 2) return;
      const newOptions = [...options];
      newOptions.splice(index, 1);
      setOptions(newOptions);
    };
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      if (!question.trim() || options.some(opt => !opt.trim())) {
        return;
      }
  
      setIsLoading(true);
      try {
        const res = await axios.post(
          `${API_URL}/api/polls`,
          { 
            question, 
            options: options.filter(opt => opt.trim()), 
            isPublished: true 
          },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        onPollCreated(res.data);
        setQuestion("");
        setOptions(["", ""]);
        onClose();
        toast.success("Poll created successfully");
      } catch (error) {
        console.error("Failed to create poll:", error);
        toast.error(error.response?.data?.error || "Failed to create poll");
      } finally {
        setIsLoading(false);
      }
    };
  
    if (!isOpen) return null;
  
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`w-full max-w-md rounded-xl shadow-2xl p-6 ${
            isDark ? "bg-gray-800 text-white" : "bg-white text-gray-800"
          }`}
        >
          <h2 className="text-xl font-bold mb-4">Create New Poll</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Question</label>
              <input
                type="text"
                placeholder="What's your favorite color?"
                className={`w-full p-3 rounded-lg border ${
                  isDark 
                    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" 
                    : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                required
              />
            </div>
  
            <div>
              <label className="block text-sm font-medium mb-1">Options</label>
              <div className="space-y-2">
                {options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <input
                      type="text"
                      placeholder={`Option ${index + 1}`}
                      className={`flex-1 p-2 rounded-lg border ${
                        isDark 
                          ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400" 
                          : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500"
                      } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                      value={option}
                      onChange={(e) => updateOption(index, e.target.value)}
                      required
                    />
                    {options.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeOption(index)}
                        className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg"
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={addOption}
                className="mt-2 flex items-center text-sm text-blue-500 hover:text-blue-700 dark:hover:text-blue-300"
              >
                <PlusIcon className="w-4 h-4 mr-1" /> Add Option
              </button>
            </div>
  
            <div className="flex justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className={`px-4 py-2 rounded-lg ${
                  isDark 
                    ? "bg-gray-700 text-white hover:bg-gray-600" 
                    : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                } transition-colors`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 
                         disabled:opacity-50 transition-colors flex items-center"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-t-2 border-r-2 border-white rounded-full animate-spin mr-2"></div>
                    Creating...
                  </>
                ) : (
                  "Create Poll"
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    );
  };