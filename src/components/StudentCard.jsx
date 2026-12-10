import PropTypes from "prop-types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

export default function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  credits,
  courses,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <article className="student-card">
      <div className="student-card-header">
        <div className="student-avatar" aria-hidden="true">
          {avatar}
        </div>
        <div className="student-identity">
          <h3>{name}</h3>
          <p>Student ID: {id}</p>
        </div>
        <button
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          type="button"
          aria-pressed={isFavorite}
          aria-label={`${isFavorite ? "Remove" : "Add"} ${name} ${
            isFavorite ? "from" : "to"
          } favorites`}
          onClick={() => onToggleFavorite(id)}
        >
          <span aria-hidden="true">{isFavorite ? "★" : "☆"}</span>
          <span>{isFavorite ? "Favorited" : "Favorite"}</span>
        </button>
      </div>
      <p className="student-major">{major}</p>
      <div className="student-stats">
        <StatBadge label="GPA" value={gpa.toFixed(2)} />
        <StatBadge label="Credits" value={credits} />
      </div>
      <div className="student-courses">
        <h4>Enrolled courses</h4>
        <ul className="course-list">
          {courses.map((course) => (
            <li key={course.courseName}>
              <CourseTag courseName={course.courseName} color={course.color} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  credits: PropTypes.number.isRequired,
  courses: PropTypes.arrayOf(
    PropTypes.shape({
      courseName: PropTypes.string.isRequired,
      color: PropTypes.string.isRequired,
    }),
  ).isRequired,
  isFavorite: PropTypes.bool.isRequired,
  onToggleFavorite: PropTypes.func.isRequired,
};
