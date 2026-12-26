export default function AboutPage() {
  return (
    <div className="fade-in mx-auto max-w-3xl space-y-6">
      <h1 className="text-3xl font-bold">About Inventory.</h1>
      <section><h2 className="text-xl font-bold">Project overview</h2><p className="mt-2 text-slate-600 dark:text-slate-300">Inventory. is a responsive product management application for organizing and monitoring products.</p></section>
      <section><h2 className="text-xl font-bold">Project objectives</h2><p className="mt-2 text-slate-600 dark:text-slate-300">Practice Next.js routing, React state, API integration, responsive design and three rendering strategies.</p></section>
      <section><h2 className="text-xl font-bold">Technologies</h2><p className="mt-2">Next.js, React, TypeScript, Tailwind CSS, Axios, NestJS and PostgreSQL.</p></section>
      <section><h2 className="text-xl font-bold">Student information</h2><p className="mt-2">Student Name: [INSERT MY FULL NAME]</p><p>Student ID: [INSERT MY STUDENT ID]</p></section>
      <section><h2 className="text-xl font-bold">Academic purpose</h2><p className="mt-2 text-slate-600 dark:text-slate-300">This project demonstrates practical Next.js routing, API integration, responsive design and rendering techniques for academic study.</p></section>
    </div>
  );
}
