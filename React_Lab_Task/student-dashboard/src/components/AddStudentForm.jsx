"use client";

import { useContext, useEffect, useState } from "react";
import { StudentContext } from "../context/StudentContext";
import { courseCatalog } from "../data/students";

const emptyForm = {
  name: "",
  studentId: "",
  major: "",
  gpa: "",
  courses: "",
};

function normalizeStudentId(studentId) {
  return studentId.replace(/^STU-/i, "").replace(/^0+(?=\d)/, "");
}

function createCourses(courseInput) {
  return courseInput
    .split(",")
    .map((courseName) => courseName.trim())
    .filter(Boolean)
    .map((courseName, index) => {
      const catalogCourse = courseCatalog.find(
        (course) =>
          course.courseName.toLowerCase() === courseName.toLowerCase(),
      );

      return {
        courseName,
        color:
          catalogCourse?.color ??
          courseCatalog[index % courseCatalog.length].color,
      };
    });
}

export default function AddStudentForm() {
  const { students, addStudent } = useContext(StudentContext);
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [successNotification, setSuccessNotification] = useState(null);

  useEffect(() => {
    if (!successNotification) {
      return undefined;
    }

    const timeoutId = setTimeout(() => setSuccessNotification(null), 3000);
    return () => clearTimeout(timeoutId);
  }, [successNotification]);

  function updateField(field, value) {
    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [field]: "" }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = {};
    const name = values.name.trim();
    const studentId = values.studentId.trim();
    const major = values.major.trim();
    const gpa = Number(values.gpa);

    if (!name) {
      nextErrors.name = "Full name is required.";
    }

    if (!/^\d+$/.test(studentId)) {
      nextErrors.studentId = "Enter a numeric student ID.";
    } else if (
      students.some(
        (student) =>
          normalizeStudentId(student.id) === normalizeStudentId(studentId),
      )
    ) {
      nextErrors.studentId = "A student with this ID already exists.";
    }

    if (!major) {
      nextErrors.major = "Major is required.";
    }

    if (
      values.gpa.trim() === "" ||
      !Number.isFinite(gpa) ||
      gpa < 0 ||
      gpa > 4
    ) {
      nextErrors.gpa = "Enter a GPA between 0 and 4.0.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    addStudent({
      name,
      id: `STU-${studentId}`,
      avatar: name
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join(""),
      gpa,
      major,
      credits: 0,
      courses: createCourses(values.courses),
    });

    setValues(emptyForm);
    setErrors({});
    setSuccessNotification({
      id: Date.now(),
      message: `${name} was added to the student directory.`,
    });
  }

  return (
    <section
      className="add-student-section"
      id="add-student"
      aria-labelledby="add-student-title"
    >
      <div className="section-heading">
        <p className="eyebrow">Student registration</p>
        <h2 id="add-student-title">Add a student</h2>
        <p className="section-description">
          Enter the student details to add them to the directory.
        </p>
      </div>

      <form className="student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <label className="form-field" htmlFor="student-name">
            <span>Full Name</span>
            <input
              id="student-name"
              type="text"
              autoComplete="name"
              value={values.name}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "student-name-error" : undefined}
              onChange={(event) => updateField("name", event.target.value)}
            />
            {errors.name && (
              <span className="field-error" id="student-name-error">
                {errors.name}
              </span>
            )}
          </label>

          <label className="form-field" htmlFor="student-id">
            <span>Student ID</span>
            <input
              id="student-id"
              type="text"
              inputMode="numeric"
              value={values.studentId}
              aria-invalid={Boolean(errors.studentId)}
              aria-describedby={
                errors.studentId ? "student-id-error" : undefined
              }
              onChange={(event) =>
                updateField("studentId", event.target.value)
              }
            />
            {errors.studentId && (
              <span className="field-error" id="student-id-error">
                {errors.studentId}
              </span>
            )}
          </label>

          <label className="form-field" htmlFor="student-major">
            <span>Major</span>
            <input
              id="student-major"
              type="text"
              value={values.major}
              aria-invalid={Boolean(errors.major)}
              aria-describedby={
                errors.major ? "student-major-error" : undefined
              }
              onChange={(event) => updateField("major", event.target.value)}
            />
            {errors.major && (
              <span className="field-error" id="student-major-error">
                {errors.major}
              </span>
            )}
          </label>

          <label className="form-field" htmlFor="student-gpa">
            <span>GPA</span>
            <input
              id="student-gpa"
              type="number"
              min="0"
              max="4"
              step="any"
              value={values.gpa}
              aria-invalid={Boolean(errors.gpa)}
              aria-describedby={errors.gpa ? "student-gpa-error" : undefined}
              onChange={(event) => updateField("gpa", event.target.value)}
            />
            {errors.gpa && (
              <span className="field-error" id="student-gpa-error">
                {errors.gpa}
              </span>
            )}
          </label>

          <label
            className="form-field form-field-wide"
            htmlFor="student-courses"
          >
            <span>Courses</span>
            <textarea
              id="student-courses"
              rows="3"
              value={values.courses}
              onChange={(event) => updateField("courses", event.target.value)}
              placeholder="Separate course names with commas"
            />
          </label>
        </div>

        <div className="form-actions">
          <button className="primary-button" type="submit">
            Add student
          </button>
        </div>
        {successNotification && (
          <p className="success-message" role="status" aria-live="polite">
            {successNotification.message}
          </p>
        )}
      </form>
    </section>
  );
}
