import { useDarkMode } from "../context/DarkModeContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { motion } from "framer-motion";
import { PlusIcon, ChartBarIcon, SunIcon, MoonIcon, LogoutIcon } from "@heroicons/react/outline";
import { CreatePollModal } from "../modals/CreatePollModal";
import { toast } from "react-toastify";

const API_URL = 'http://localhost:4000'

// Polls Page Component
const PollsPage = ({ token, onLogout }) => {
    const [polls, setPolls] = useState([]);
    const [selectedPoll, setSelectedPoll] = useState(null);
    const [results, setResults] = useState([]);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const { isDark, toggleDarkMode } = useDarkMode();
  
    useEffect(() => {
      fetchPolls(); 
    }, []);
  
    const fetchPolls = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/polls`);
        toast.success("Polls fetched successfully");
        setPolls(res.data);
      } catch (error) {
        console.error("Failed to fetch polls:", error);
        toast.error(error.response?.data?.error || "Failed to fetch polls");
      } finally {
        setIsLoading(false);
      }
    };
  
    useEffect(() => {
      if (!selectedPoll) return;
  
      const socket = io(API_URL);
      socket.emit("joinPoll", selectedPoll.id);
  
      socket.on("pollUpdated", (data) => {
        if (data.pollId === selectedPoll.id) {
          setResults(data.options);
          
          // Update the poll in the list with new vote counts
          setPolls(prevPolls => 
            prevPolls.map(poll => 
              poll.id === selectedPoll.id 
                ? { ...poll, options: data.options } 
                : poll
            )
          );
        }
      });
  
      return () => {
        socket.emit("leavePoll", selectedPoll.id);
        socket.disconnect();
      };
    }, [selectedPoll]);
  
    const handleVote = async (id) => {
      try {
        await axios.post(
          `${API_URL}/api/votes`,
          { pollOptionId: id },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        toast.success("Vote casted successfully");
      } catch (error) {
        console.error("Failed to vote:", error);
        toast.error(error.response?.data?.error || "Failed to vote");
      }
    };
  
    const handlePollCreated = (newPoll) => {
      setPolls([newPoll, ...polls]);
    };
  
    const getTotalVotes = (options) => {
      return options.reduce((total, option) => total + (option.votes || 0), 0);
    };
  
    if (isLoading) {
      return (
        <div className={`min-h-screen flex items-center justify-center ${
          isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
        }`}>
          <div className="text-center">
            <div className="w-16 h-16 border-t-4 border-blue-500 border-solid rounded-full animate-spin mx-auto"></div>
            <p className="mt-4">Loading polls...</p>
          </div>
        </div>
      );
    }
  
    return (
      <div className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-800"
      }`}>
        {/* Header */}
        <header className={`sticky top-0 z-10 ${
          isDark ? "bg-gray-800" : "bg-white"
        } shadow-md`}>
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center">
              <motion.div 
                whileHover={{ rotate: 10 }}
                className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-3"
              >
                <ChartBarIcon className="w-6 h-6 text-white" />
              </motion.div>
              <h1 className="text-2xl font-bold">Real-Time Polling</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="flex items-center bg-blue-500 text-white px-4 py-2 rounded-lg 
                         hover:bg-blue-600 transition-colors"
              >
                <PlusIcon className="w-5 h-5 mr-1" /> New Poll
              </button>
              
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-full ${
                  isDark ? "bg-gray-700 text-yellow-300" : "bg-gray-200 text-gray-700"
                } hover:opacity-80 transition-all`}
              >
                {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
              </button>
              
              <button
                onClick={onLogout}
                className={`p-2 rounded-full ${
                  isDark ? "bg-gray-700 text-red-400" : "bg-gray-200 text-red-600"
                } hover:opacity-80 transition-all`}
              >
                <LogoutIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>
  
        <main className="container mx-auto px-4 py-8">
          {!selectedPoll ? (
            <>
              <h2 className="text-2xl font-semibold mb-6">Available Polls</h2>
              
              {polls.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-4 text-gray-400">
                    <ChartBarIcon className="w-full h-full opacity-50" />
                  </div>
                  <h3 className="text-xl font-medium mb-2">No polls available</h3>
                  <p className="mb-4">Be the first to create a poll!</p>
                  <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Create Your First Poll
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {polls.map((poll) => {
                    const totalVotes = getTotalVotes(poll.options);
                    return (
                      <motion.div
                        key={poll.id}
                        whileHover={{ y: -5, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`rounded-xl overflow-hidden shadow-lg cursor-pointer ${
                          isDark ? "bg-gray-800" : "bg-white"
                        }`}
                        onClick={() => {
                          setSelectedPoll(poll);
                          setResults(poll.options);
                        }}
                      >
                        <div className="p-6">
                          <h3 className="text-xl font-semibold mb-2 line-clamp-2">{poll.question}</h3>
                          <div className="flex justify-between items-center text-sm mb-4">
                            <span>{poll.options.length} options</span>
                            <span>{totalVotes} votes</span>
                          </div>
                          
                          {totalVotes > 0 && (
                            <div className="space-y-1 mb-4">
                              {poll.options.slice(0, 2).map((option) => {
                                const percentage = totalVotes > 0 
                                  ? Math.round((option.votes / totalVotes) * 100) 
                                  : 0;
                                return (
                                  <div key={option.id} className="flex items-center">
                                    <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                      <div 
                                        className="bg-blue-500 h-2 rounded-full"
                                        style={{ width: `${percentage}%` }}
                                      ></div>
                                    </div>
                                    <span className="text-xs ml-2 w-10 text-right">{percentage}%</span>
                                  </div>
                                );
                              })}
                              {poll.options.length > 2 && (
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                  +{poll.options.length - 2} more options
                                </div>
                              )}
                            </div>
                          )}
                          
                          <div className="flex justify-between items-center text-xs">
                            <span>
                              {new Date(poll.createdAt).toLocaleDateString()}
                            </span>
                            <span className={`px-2 py-1 rounded-full ${
                              poll.isPublished 
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" 
                                : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            }`}>
                              {poll.isPublished ? "Published" : "Draft"}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`rounded-xl shadow-lg p-6 max-w-2xl mx-auto ${
                isDark ? "bg-gray-800" : "bg-white"
              }`}
            >
              <button
                onClick={() => setSelectedPoll(null)}
                className={`flex items-center mb-6 ${
                  isDark ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-800"
                } transition-colors`}
              >
                ← Back to polls
              </button>
  
              <h2 className="text-2xl font-bold mb-6">{selectedPoll.question}</h2>
              
              <div className="space-y-4">
                {results.map((opt) => {
                  const totalVotes = getTotalVotes(results);
                  const percentage = totalVotes > 0 
                    ? Math.round((opt.votes / totalVotes) * 100) 
                    : 0;
                  
                  return (
                    <motion.div 
                      key={opt.id}
                      whileHover={{ scale: 1.02 }}
                      className={`p-4 rounded-lg border ${
                        isDark 
                          ? "border-gray-700 bg-gray-750" 
                          : "border-gray-200 bg-gray-50"
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{opt.text}</span>
                        <span className="text-sm">{opt.votes} votes ({percentage}%)</span>
                      </div>
                      
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-3">
                        <motion.div 
                          className="bg-blue-500 h-3 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                        ></motion.div>
                      </div>
                      
                      <button
                        onClick={() => handleVote(opt.id)}
                        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 
                                 transition-colors font-medium"
                      >
                        Vote for this option
                      </button>
                    </motion.div>
                  );
                })}
              </div>
              
              <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                Total votes: {getTotalVotes(results)}
              </div>
            </motion.div>
          )}
        </main>
  
        <CreatePollModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          token={token}
          onPollCreated={handlePollCreated}
        />
      </div>
    );
  };

  export default PollsPage;