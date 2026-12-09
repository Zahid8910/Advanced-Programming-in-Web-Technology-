import DashboardHeader from "../components/DashboardHeader";
import StatBadge from "../components/StatBadge";
import StudentCard from "../components/StudentCard";
import { courseCatalog, students } from "../data/students";

const overviewStats = [
  { label: "Students enrolled", value: students.length },
  { label: "Courses offered", value: courseCatalog.length },
  { label: "Average GPA", value: "3.80" },
];

export default function Home() {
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
            <p className="student-count">{students.length} students</p>
          </div>
          <h3 className="course-list-heading" id="courses">
            Enrolled courses
          </h3>
          <div className="student-grid">
            {students.map((student) => (
              <StudentCard key={student.id} {...student} />
            ))}
          </div>
        </section>
      </main>
      <footer className="dashboard-footer">
        <p>Student Dashboard - Academic overview</p>
      </footer>
    </>
  );
}

Home.propTypes = {};
