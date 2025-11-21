import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors">
      <Navbar />
      <Home />
    </div>
  );
}
