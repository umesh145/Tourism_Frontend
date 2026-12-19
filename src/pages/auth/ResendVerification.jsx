import { useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCircleCheck,
  faClock,
  faEnvelopeCircleCheck,
  faPaperPlane,
  faRightToBracket
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../context/AuthContext';

const ResendVerification = () => {
  const { resendVerification } = useAuth();
  const location = useLocation();
  const [loading, setLoading] = useState(false);
  const [devVerificationToken, setDevVerificationToken] = useState('');

  const query = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const initialEmail = query.get('email') || '';
  const role = query.get('role') || 'user';
  const [email, setEmail] = useState(initialEmail);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setDevVerificationToken('');

    const result = await resendVerification(email);
    setLoading(false);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    if (result.devVerificationToken) {
      setDevVerificationToken(result.devVerificationToken);
    }

    toast.success(result.message);
  };

  return (
    <section className="min-h-screen bg-[radial-gradient(circle_at_0%_0%,#ccfbf1,transparent_35%),radial-gradient(circle_at_100%_0%,#bfdbfe,transparent_35%),linear-gradient(180deg,#f8fafc,#f1f5f9)] px-4 py-10">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl lg:grid-cols-2">
        <div className="bg-gradient-to-br from-emerald-900 via-teal-900 to-cyan-900 p-8 text-white">
          <h1 className="text-3xl font-black">Email Verification Flow</h1>
          <p className="mt-2 text-sm text-cyan-100">
            Complete verification before login. Your account is activated only after successful email confirmation.
          </p>

          <div className="mt-7 space-y-3">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-sm">
              <FontAwesomeIcon icon={faEnvelopeCircleCheck} className="mr-2" />
              Step 1: Open verification email
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-sm">
              <FontAwesomeIcon icon={faRightToBracket} className="mr-2" />
              Step 2: Login after verification
            </div>
            {role === 'guide' && (
              <div className="rounded-2xl border border-amber-200/40 bg-amber-100/20 p-3 text-sm">
                <FontAwesomeIcon icon={faCircleCheck} className="mr-2" />
                Step 3 (Guide): Request admin approval in guide verification center
                <div className="mt-1 text-xs text-amber-100">
                  <FontAwesomeIcon icon={faClock} className="mr-1" />
                  Target review window: 1 hour
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-black text-slate-900">Resend Verification Email</h2>
          <p className="mt-1 text-sm text-slate-600">
            Enter your registered email to receive a fresh verification link.
          </p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold text-slate-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-teal-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FontAwesomeIcon icon={faPaperPlane} className="mr-2 text-xs" />
              {loading ? 'Sending...' : 'Send Verification Email'}
            </button>
          </form>

          {devVerificationToken && (
            <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
              Dev verification token: <code className="break-all">{devVerificationToken}</code>
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Back to Login
            </Link>
            <Link to="/register" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
              Create another account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResendVerification;
