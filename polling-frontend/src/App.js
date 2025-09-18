import React, { useState } from "react";
import AuthPage from "./pages/AuthPage";
import PollsPage from "./pages/PollsPage";
import { DarkModeProvider } from "./context/DarkModeContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const App = () => {
  const [token, setToken] = useState(localStorage.getItem("token"));

  if (!token) {
    return (
      <>
        <ToastContainer theme="colored"/>
        <DarkModeProvider>
          <AuthPage
            onLogin={(t) => {
              localStorage.setItem("token", t);
              setToken(t);
            }}
          />
        </DarkModeProvider>
      </>
    );
  }

  return (
    <>
    <ToastContainer theme="colored"/>
    <DarkModeProvider>
      <PollsPage
        token={token}
        onLogout={() => {
          localStorage.removeItem("token");
          setToken(null);
        }}
      />
    </DarkModeProvider>
    </>
  );
};

export default App;
