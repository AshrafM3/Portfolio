import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const emptyProject = {
  title: '',
  description: '',
  githubLink: '',
  liveLink: '',
  techStack: '',
  image: '',
};

const AdminDashboard = () => {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyProject);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  const buttonText = useMemo(() => (editId ? 'Update Project' : 'Add Project'), [editId]);

  useEffect(() => {
    if (!token) {
      navigate('/admin/login');
      return;
    }

    const fetchProjects = async () => {
      try {
        const { data } = await api.get('/projects');
        setProjects(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load projects.');
      }
    };

    fetchProjects();
  }, [navigate, token]);

  const resetForm = () => {
    setForm(emptyProject);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const payload = {
      ...form,
      techStack: form.techStack
        .split(',')
        .map((tech) => tech.trim())
        .filter(Boolean),
    };

    try {
      if (editId) {
        await api.put(`/projects/${editId}`, payload);
      } else {
        await api.post('/projects', payload);
      }

      const { data } = await api.get('/projects');
      setProjects(data);
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || 'Project action failed.');
    }
  };

  const onEdit = (project) => {
    setEditId(project._id);
    setForm({
      title: project.title,
      description: project.description,
      githubLink: project.githubLink,
      liveLink: project.liveLink,
      techStack: project.techStack.join(', '),
      image: project.image,
    });
  };

  const onDelete = async (id) => {
    try {
      await api.delete(`/projects/${id}`);
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Delete failed.');
    }
  };

  return (
    <section className="space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <form
        onSubmit={handleSubmit}
        className="grid gap-3 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800"
      >
        {Object.entries(form).map(([key, value]) => (
          <input
            key={key}
            value={value}
            onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
            placeholder={key}
            className="rounded-lg border border-slate-300 bg-transparent px-4 py-3 capitalize dark:border-slate-600"
          />
        ))}
        <div className="flex gap-3">
          <button className="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white">{buttonText}</button>
          {editId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border border-slate-300 px-5 py-3 dark:border-slate-600"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      {error && <p className="text-red-500">{error}</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project._id}
            className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
          >
            <h2 className="font-semibold">{project.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{project.description}</p>
            <div className="mt-4 flex gap-3">
              <button onClick={() => onEdit(project)} className="text-sm text-brand-600 dark:text-brand-400">
                Edit
              </button>
              <button onClick={() => onDelete(project._id)} className="text-sm text-red-500">
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AdminDashboard;
