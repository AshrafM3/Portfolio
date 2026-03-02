import { useEffect, useState } from 'react';
import api from '../api/axios';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await api.get('/projects');
        setProjects(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load projects.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) return <p>Loading projects...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Projects</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project._id}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-800"
          >
            <img src={project.image} alt={project.title} className="h-44 w-full object-cover" />
            <div className="space-y-3 p-5">
              <h2 className="text-xl font-semibold">{project.title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.techStack?.map((tech) => (
                  <span key={tech} className="rounded-full bg-slate-100 px-3 py-1 text-xs dark:bg-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-3 text-sm font-semibold text-brand-600 dark:text-brand-400">
                <a href={project.githubLink} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <a href={project.liveLink} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
