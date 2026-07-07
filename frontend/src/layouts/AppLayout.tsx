import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import Dashboard from "../pages/Dashboard";

export default function AppLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-[var(--background)]">

      <Sidebar />

      <div className="flex flex-1 flex-col overflow-hidden">

        <Navbar />

        <main
          className="
            relative
            flex-1
            overflow-y-auto
            px-5
            pb-5
            pt-4
          "
        >
          {/* Ambient Glow */}

          <div className="pointer-events-none absolute left-20 top-0 h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-[180px]" />

          <div className="pointer-events-none absolute right-10 top-20 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[180px]" />

          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />

          </Routes>

        </main>

      </div>

    </div>
  );
}