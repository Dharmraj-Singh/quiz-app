// App sets up the shell (header/main/footer) and client-side routes.
// Why: separates routing and layout from feature screens.
import React from "react";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white shadow-sm" role="banner">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl font-semibold text-gray-800">Quiz App</Link>
          <nav className="text-sm text-gray-600" aria-label="Primary">
            <Link className="mr-4" to="/">Home</Link>
            <Link to="/quiz">Quiz</Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8" role="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/results" element={<Results />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="bg-white border-t py-4" role="contentinfo">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          Built with React + Vite • Good luck!
        </div>
      </footer>
    </div>
  );
}
