const courseColors = {
  blue: "#dceafe",
  green: "#dcf3e8",
  yellow: "#fff1cc",
  purple: "#eee3fb",
  rose: "#fde2e4",
  teal: "#d8f1ef",
};

export const courseCatalog = [
  { courseName: "Data Structures", color: courseColors.blue },
  { courseName: "Web Development", color: courseColors.green },
  { courseName: "Database Systems", color: courseColors.yellow },
  { courseName: "Computer Networks", color: courseColors.purple },
  { courseName: "Human-Computer Interaction", color: courseColors.rose },
  { courseName: "Software Engineering", color: courseColors.teal },
];

export const students = [
  {
    name: "Ava Patel",
    id: "STU-2041",
    avatar: "AP",
    gpa: 3.85,
    major: "Computer Science",
    credits: 90,
    courses: [
      courseCatalog[0],
      courseCatalog[1],
      courseCatalog[2],
    ],
  },
  {
    name: "Noah Kim",
    id: "STU-2042",
    avatar: "NK",
    gpa: 3.72,
    major: "Information Systems",
    credits: 84,
    courses: [
      courseCatalog[1],
      courseCatalog[3],
      courseCatalog[4],
    ],
  },
  {
    name: "Mia Johnson",
    id: "STU-2043",
    avatar: "MJ",
    gpa: 3.94,
    major: "Software Engineering",
    credits: 96,
    courses: [
      courseCatalog[0],
      courseCatalog[2],
      courseCatalog[5],
    ],
  },
  {
    name: "Ethan Chen",
    id: "STU-2044",
    avatar: "EC",
    gpa: 3.68,
    major: "Computer Science",
    credits: 78,
    courses: [
      courseCatalog[1],
      courseCatalog[3],
      courseCatalog[5],
    ],
  },
];
