import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBell,
  faArrowRight,
  faEnvelopeCircleCheck,
  faLock,
  faRectangleList,
  faRightToBracket,
  faShieldHalved
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../context/AuthContext';
import { getRoleHomePath } from '../../utils/roleRouting';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [pendingVerificationEmail, setPendingVerificationEmail] = useState('');
  const [verificationAutoSent, setVerificationAutoSent] = useState(false);
  const [devVerificationToken, setDevVerificationToken] = useState('');
  const [infoTab, setInfoTab] = useState('overview');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from?.pathname;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setPendingVerificationEmail('');
    setVerificationAutoSent(false);
    setDevVerificationToken('');

    const result = await login(form.email, form.password);
    setLoading(false);

    if (!result.success) {
      if (result.requiresEmailVerification) {
        setPendingVerificationEmail(form.email);
        setVerificationAutoSent(Boolean(result.verificationEmailSent));
        setDevVerificationToken(result.devVerificationToken || '');
      }
      toast.error(result.message);
      return;
    }

    toast.success('Login successful');
    if (fromPath && !['/login', '/register'].includes(fromPath)) {
      navigate(fromPath, { replace: true });
      return;
    }

    navigate(getRoleHomePath(result.user), { replace: true });
  };

  return (
    <section className="bg-[radial-gradient(circle_at_0%_0%,#ccfbf1,transparent_35%),radial-gradient(circle_at_100%_0%,#bfdbfe,transparent_35%),linear-gradient(180deg,#f8fafc,#f1f5f9)] px-4 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-120px)] w-full max-w-5xl items-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl lg:grid-cols-2">
        <div className="bg-gradient-to-br from-teal-900 via-cyan-900 to-slate-900 p-8 text-white">
          <img src="/tourism.svg" alt="Tourism" className="h-12 w-12 rounded-lg bg-white p-1" />
          <h1 className="mt-6 text-3xl font-black leading-tight">Welcome Back</h1>
          <p className="mt-2 text-sm text-cyan-100">
            Sign in to open your dedicated role portal with separate navigation and actions.
          </p>

          <div className="mt-7 inline-flex rounded-xl border border-white/20 bg-white/10 p-1">
            <button
              type="button"
              onClick={() => setInfoTab('overview')}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                infoTab === 'overview' ? 'bg-white text-slate-900' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <FontAwesomeIcon icon={faRectangleList} className="mr-2" />
              Overview
            </button>
            <button
              type="button"
              onClick={() => setInfoTab('verification')}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                infoTab === 'verification' ? 'bg-white text-slate-900' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              <FontAwesomeIcon icon={faBell} className="mr-2" />
              Verification
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {infoTab === 'overview' && (
              <>
                <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-sm">
                  <FontAwesomeIcon icon={faShieldHalved} className="mr-2" />
                  Role access protection is active
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-sm">
                  Separate traveler, guide, admin, and super-admin routes are enforced.
                </div>
              </>
            )}
            {infoTab === 'verification' && (
              <>
                <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-sm">
                  <FontAwesomeIcon icon={faEnvelopeCircleCheck} className="mr-2" />
                  Email verification required before login
                </div>
                <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-sm">
                  If email is unverified, login will auto-send a fresh verification email.
                </div>
              </>
            )}
          </div>

          <p className="mt-10 text-xs text-cyan-100">
            Don’t have an account?{' '}
            <Link to="/register" className="font-bold text-white underline">
              Create one here
            </Link>
          </p>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-black text-slate-900">Login</h2>
          <p className="mt-1 text-sm text-slate-600">Enter your credentials to continue.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold text-slate-700">
                Email
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                  @
                </span>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                  className="w-full rounded-xl border border-slate-300 px-9 py-3 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-semibold text-slate-700">
                Password
              </label>
              <div className="relative">
                <FontAwesomeIcon icon={faLock} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type="password"
                  value={form.password}
                  onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                  className="w-full rounded-xl border border-slate-300 px-9 py-3 outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
                  placeholder="********"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-teal-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FontAwesomeIcon icon={faRightToBracket} className="mr-2 text-xs" />
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {pendingVerificationEmail && (
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
              Email is not verified for <strong>{pendingVerificationEmail}</strong>.{' '}
              {verificationAutoSent && <span>We just sent a fresh verification email automatically. </span>}
              <Link
                to={`/auth/resend-verification?email=${encodeURIComponent(pendingVerificationEmail)}`}
                className="font-bold underline"
              >
                Resend email again
              </Link>
            </div>
          )}

          {devVerificationToken && (
            <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
              Dev verification token: <code className="break-all">{devVerificationToken}</code>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between text-sm">
            <Link to="/forgot-password" className="font-semibold text-teal-700 hover:text-teal-800">
              Forgot password?
            </Link>
            <Link to="/register" className="font-semibold text-slate-700 hover:text-slate-900">
              Create account <FontAwesomeIcon icon={faArrowRight} className="ml-1 text-xs" />
            </Link>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Login;
