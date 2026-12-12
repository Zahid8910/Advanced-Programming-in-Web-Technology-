"use client";

import { createContext, useEffect, useState } from "react";
import { students as originalStudents } from "../data/students";

const STORAGE_KEY = "student-dashboard-students";

export const StudentContext = createContext(null);

function isValidStudentList(value) {
  if (!Array.isArray(value)) {
    return false;
  }

  const studentIds = new Set();

  return value.every((student) => {
    if (
      !student ||
      typeof student.name !== "string" ||
      typeof student.id !== "string" ||
      typeof student.avatar !== "string" ||
      typeof student.major !== "string" ||
      !Number.isFinite(student.gpa) ||
      student.gpa < 0 ||
      student.gpa > 4 ||
      !Number.isFinite(student.credits) ||
      !Array.isArray(student.courses) ||
      !student.courses.every(
        (course) =>
          course &&
          typeof course.courseName === "string" &&
          typeof course.color === "string",
      ) ||
      studentIds.has(student.id)
    ) {
      return false;
    }

    studentIds.add(student.id);
    return true;
  });
}

function readSavedStudents() {
  let savedData;

  try {
    savedData = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn("Unable to read saved student records.", error);
    return originalStudents;
  }

  if (savedData === null) {
    return originalStudents;
  }

  let parsedData;

  try {
    parsedData = JSON.parse(savedData);
  } catch (error) {
    console.warn("Saved student records are not valid JSON.", error);
    return originalStudents;
  }

  if (!isValidStudentList(parsedData)) {
    console.warn("Saved student records have an invalid format.");
    return originalStudents;
  }

  return parsedData;
}

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(originalStudents);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [isPersistenceReady, setIsPersistenceReady] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setStudents(readSavedStudents());
      setIsPersistenceReady(true);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!isPersistenceReady) {
      return;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch (error) {
      console.warn("Unable to save student records.", error);
    }
  }, [students, isPersistenceReady]);

  function toggleFavorite(studentId) {
    setFavoriteIds((currentFavoriteIds) =>
      currentFavoriteIds.includes(studentId)
        ? currentFavoriteIds.filter((id) => id !== studentId)
        : [...currentFavoriteIds, studentId],
    );
  }

  function addStudent(student) {
    setStudents((currentStudents) => [...currentStudents, student]);
  }

  function removeStudent(studentId) {
    setStudents((currentStudents) =>
      currentStudents.filter((student) => student.id !== studentId),
    );
    setFavoriteIds((currentFavoriteIds) =>
      currentFavoriteIds.filter((id) => id !== studentId),
    );
  }

  return (
    <StudentContext.Provider
      value={{
        students,
        searchQuery,
        setSearchQuery,
        sortOption,
        setSortOption,
        favoriteIds,
        toggleFavorite,
        addStudent,
        removeStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}
