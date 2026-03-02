import { useState } from 'react';
import api from '../api/axios';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFeedback('');

    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      const { data } = await api.post('/contact', form);
      setFeedback(data.message);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send message.');
    }
  };

  return (
    <section className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-3xl font-bold">Contact</h1>
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800"
      >
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 dark:border-slate-600"
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Your email"
          className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 dark:border-slate-600"
        />
        <textarea
          rows="5"
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Your message"
          className="w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 dark:border-slate-600"
        />
        <button className="rounded-lg bg-brand-600 px-5 py-3 font-semibold text-white">Send Message</button>
      </form>
      {feedback && <p className="mt-4 text-green-500">{feedback}</p>}
      {error && <p className="mt-4 text-red-500">{error}</p>}
    </section>
  );
};

export default Contact;
