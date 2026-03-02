const About = () => (
  <section className="space-y-6">
    <h1 className="text-3xl font-bold">About Me</h1>
    <p className="text-slate-600 dark:text-slate-300">
      I am a senior full-stack MERN developer focused on shipping production-grade products with
      robust architecture and polished user experiences.
    </p>
    <div className="grid gap-4 md:grid-cols-3">
      {['Node.js', 'React', 'MongoDB'].map((skill) => (
        <article
          key={skill}
          className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800"
        >
          <h2 className="font-semibold">{skill}</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
            Building maintainable solutions with best practices and performance in mind.
          </p>
        </article>
      ))}
    </div>
  </section>
);

export default About;
