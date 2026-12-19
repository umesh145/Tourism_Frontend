import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const EmailCenter = () => {
  const [mode, setMode] = useState('all');
  const [to, setTo] = useState('');
  const [role, setRole] = useState('guide');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!subject.trim() || !message.trim()) {
      toast.error('Subject and message are required');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'all') {
        await axios.post(`${API_BASE_URL}/admin/email`, { to: 'all', subject, message });
      } else if (mode === 'role') {
        await axios.post(`${API_BASE_URL}/admin/email/role/${role}`, { subject, message });
      } else {
        await axios.post(`${API_BASE_URL}/admin/email`, { to, subject, message });
      }
      toast.success('Email request sent');
      setSubject('');
      setMessage('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-black text-slate-900">Email Center</h1>
      <p className="mt-2 text-sm text-slate-600">
        Send updates to all users, by role, or to a specific email.
      </p>

      <form className="mt-6 space-y-4" onSubmit={submit}>
        <div>
          <label htmlFor="mode" className="mb-1 block text-sm font-semibold text-slate-700">
            Recipient Mode
          </label>
          <select
            id="mode"
            value={mode}
            onChange={(event) => setMode(event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-rose-700"
          >
            <option value="all">All users</option>
            <option value="role">By role</option>
            <option value="single">Single email</option>
          </select>
        </div>

        {mode === 'role' && (
          <div>
            <label htmlFor="role" className="mb-1 block text-sm font-semibold text-slate-700">
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-rose-700"
            >
              <option value="user">Traveler</option>
              <option value="guide">Guide</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        )}

        {mode === 'single' && (
          <div>
            <label htmlFor="to" className="mb-1 block text-sm font-semibold text-slate-700">
              Recipient Email
            </label>
            <input
              id="to"
              type="email"
              value={to}
              onChange={(event) => setTo(event.target.value)}
              required
              className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-rose-700"
              placeholder="person@example.com"
            />
          </div>
        )}

        <div>
          <label htmlFor="subject" className="mb-1 block text-sm font-semibold text-slate-700">
            Subject
          </label>
          <input
            id="subject"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-rose-700"
            placeholder="Platform update"
          />
        </div>

        <div>
          <label htmlFor="message" className="mb-1 block text-sm font-semibold text-slate-700">
            HTML Message
          </label>
          <textarea
            id="message"
            rows={8}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-rose-700"
            placeholder="<p>Hello Travelers...</p>"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-rose-800 px-5 py-3 text-sm font-bold text-white transition hover:bg-rose-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Sending...' : 'Send Email'}
        </button>
      </form>
    </section>
  );
};

export default EmailCenter;
