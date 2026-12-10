import "./globals.css";
import "../styles/dashboard.css";

export const metadata = {
  title: "Student Dashboard",
  description: "A student overview of academic progress and course enrollment.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
