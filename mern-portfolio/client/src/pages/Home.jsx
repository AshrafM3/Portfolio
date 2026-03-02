import { Link } from 'react-router-dom';

const Home = () => (
  <section className="grid gap-8 md:grid-cols-2 md:items-center">
    <div className="space-y-4">
      <p className="text-sm uppercase tracking-widest text-brand-500">Full-Stack MERN Developer</p>
      <h1 className="text-4xl font-bold md:text-5xl">I build scalable web apps with modern UX.</h1>
      <p className="text-slate-600 dark:text-slate-300">
        Welcome to my production-ready portfolio. Explore projects, technical stack, and get in touch.
      </p>
      <div className="flex gap-3">
        <Link to="/projects" className="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white">
          View Projects
        </Link>
        <Link
          to="/contact"
          className="rounded-lg border border-slate-300 px-5 py-3 font-semibold dark:border-slate-700"
        >
          Contact Me
        </Link>
      </div>
    </div>
    <div className="rounded-2xl bg-gradient-to-br from-brand-500 to-sky-500 p-8 text-white shadow-xl">
      <h2 className="text-2xl font-semibold">Tech Highlights</h2>
      <ul className="mt-4 space-y-2 text-sm">
        <li>• MERN architecture with secure JWT auth</li>
        <li>• Responsive Tailwind components</li>
        <li>• Clean API design and modular backend</li>
      </ul>
    </div>
  </section>
);

export default Home;
