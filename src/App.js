import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import StudentList from "./components/StudentList";
import Footer from "./components/Footer";
import SearchBar from "./components/SearchBar";
import ThemeButton from "./components/ThemeButton";
import useDarkMode from "./hooks/useDarkMode";
import students from "./data/students";

function App() {
  // useState hook - keeps track of what the user typed in the search box
  const [searchTerm, setSearchTerm] = useState("");

  // custom hook - handles dark mode (uses useState + useEffect internally)
  const [darkMode, toggleDarkMode] = useDarkMode();

  const totalStudents = students.length;
  const failedStudents = students.filter((s) => s.marks < 40).length;

  // useEffect hook - updates the browser tab title whenever failedStudents changes
  useEffect(() => {
    document.title = `Dashboard - ${failedStudents} failed`;
  }, [failedStudents]);

  // filter the students list based on what's typed in the search bar
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-end mb-3">
        <ThemeButton darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      </div>

      <Header
        title="Student Result Dashboard"
        subtitle="Check the results of all students below"
      />

      <div className="card p-3 mb-4">
        <p className="mb-1">Total Students: {totalStudents}</p>

        {/* ternary operator - different message depending on failed count */}
        <p className="mb-1">
          {failedStudents === 0
            ? "All students passed! 🎉"
            : `${failedStudents} student(s) failed`}
        </p>

        {/* && operator - only show this warning line if someone failed */}
        {failedStudents > 0 && (
          <p className="text-danger fw-bold mb-0">
            Please check the failed students below.
          </p>
        )}
      </div>

      <SearchBar value={searchTerm} onChange={setSearchTerm} />

      <StudentList students={filteredStudents} />

      <Footer year={2026} />
    </div>
  );
}

export default App;
