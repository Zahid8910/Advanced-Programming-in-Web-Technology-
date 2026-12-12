"use client";

import { useContext, useEffect, useState } from "react";
import DashboardHeader from "../components/DashboardHeader";
import AddStudentForm from "../components/AddStudentForm";
import SearchBar from "../components/SearchBar";
import SortControls from "../components/SortControls";
import StatBadge from "../components/StatBadge";
import StudentCard from "../components/StudentCard";
import { StudentContext } from "../context/StudentContext";
import { courseCatalog } from "../data/students";

export default function Home() {
  const {
    students,
    searchQuery,
    setSearchQuery,
    sortOption,
    setSortOption,
  } = useContext(StudentContext);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timeoutId);
  }, []);

  const searchTerm = searchQuery.trim().toLowerCase();
  const displayedStudents = students
    .filter(
      (student) =>
        student.name.toLowerCase().includes(searchTerm) ||
        student.major.toLowerCase().includes(searchTerm),
    )
    .sort((firstStudent, secondStudent) => {
      if (sortOption === "name") {
        return firstStudent.name.localeCompare(secondStudent.name);
      }

      if (sortOption === "gpa") {
        return secondStudent.gpa - firstStudent.gpa;
      }

      return 0;
    });

  useEffect(() => {
    const studentLabel = displayedStudents.length === 1 ? "Student" : "Students";
    document.title = `Dashboard - ${displayedStudents.length} ${studentLabel}`;
  }, [displayedStudents.length]);

  const overviewStats = [
    { label: "Students enrolled", value: students.length },
    { label: "Courses offered", value: courseCatalog.length },
    { label: "Average GPA", value: "3.80" },
  ];

  return (
    <>
      <DashboardHeader
        title="Student Dashboard"
        tagline="A clear view of student progress and course enrollment."
      />
      <main className="dashboard-main">
        <section
          className="overview-section"
          id="overview"
          aria-labelledby="overview-title"
        >
          <div className="section-heading">
            <p className="eyebrow">Semester overview</p>
            <h2 id="overview-title">Your academic community</h2>
            <p className="section-description">
              A snapshot of this semester&apos;s students and courses.
            </p>
          </div>
          <div className="stats-grid">
            {overviewStats.map((stat) => (
              <StatBadge
                key={stat.label}
                label={stat.label}
                value={stat.value}
              />
            ))}
          </div>
        </section>

        <AddStudentForm />

        <section
          className="students-section"
          id="students"
          aria-labelledby="students-title"
        >
          <div className="students-heading">
            <div className="section-heading">
              <p className="eyebrow">Student directory</p>
              <h2 id="students-title">Meet the students</h2>
              <p className="section-description">
                Review each student&apos;s academic details and enrolled courses.
              </p>
            </div>
            <p className="student-count">
              {isLoading
                ? "Loading students..."
                : `${displayedStudents.length} ${
                    displayedStudents.length === 1 ? "student" : "students"
                  }`}
            </p>
          </div>
          <div className="student-tools">
            <SearchBar />
            <SortControls />
          </div>
          <h3 className="course-list-heading" id="courses">
            Enrolled courses
          </h3>
          {isLoading ? (
            <div className="loading-state" role="status" aria-live="polite">
              <span className="loading-spinner" aria-hidden="true" />
              <span>Loading student records...</span>
            </div>
          ) : displayedStudents.length > 0 ? (
            <div className="student-grid">
              {displayedStudents.map((student) => (
                <StudentCard key={student.id} {...student} />
              ))}
            </div>
          ) : (
            <p className="empty-state" role="status">
              No students match your search. Try another name or major.
            </p>
          )}
        </section>
      </main>
      <footer className="dashboard-footer">
        <p>Student Dashboard - Academic overview</p>
      </footer>
    </>
  );
}
