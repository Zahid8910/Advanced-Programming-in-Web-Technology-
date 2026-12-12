import "./globals.css";
import "../styles/dashboard.css";
import { StudentProvider } from "../context/StudentContext";
import { ThemeProvider } from "../context/ThemeContext";

export const metadata = {
  title: "Student Dashboard",
  description: "A student overview of academic progress and course enrollment.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <StudentProvider>{children}</StudentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
