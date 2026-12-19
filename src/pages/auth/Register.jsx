import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCircleCheck,
  faEnvelopeCircleCheck,
  faIdCard,
  faLock,
  faShieldHalved,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../../context/AuthContext';

const initialState = {
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  city: '',
  country: '',
  role: 'user'
};

const Register = () => {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [registrationMeta, setRegistrationMeta] = useState(null);
  const { register } = useAuth();

  const helperText = useMemo(
    () =>
      form.role === 'guide'
        ? 'Guide flow: signup -> email verification -> login -> admin approval request.'
        : 'Traveler flow: signup -> email verification -> login.',
    [form.role]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    const { confirmPassword, ...payload } = form;
    const result = await register(payload);
    setLoading(false);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    setRegistrationMeta({
      email: result.email || form.email,
      role: form.role,
      devVerificationToken: result.devVerificationToken || ''
    });
    toast.success('Account created. Complete email verification to continue.');
  };

  if (registrationMeta) {
    return (
    <section className="bg-[radial-gradient(circle_at_0%_0%,#ccfbf1,transparent_35%),radial-gradient(circle_at_100%_0%,#bfdbfe,transparent_35%),linear-gradient(180deg,#f8fafc,#f1f5f9)] px-4 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-120px)] max-w-2xl items-center">
        <div className="w-full rounded-3xl border border-slate-200 bg-white p-8 shadow-2xl">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <FontAwesomeIcon icon={faCircleCheck} className="text-2xl" />
          </div>
          <h1 className="mt-4 text-3xl font-black text-slate-900">Account Created Successfully</h1>
          <p className="mt-2 text-sm text-slate-600">
            Verification email has been prepared for <strong>{registrationMeta.email}</strong>.
          </p>

          <div className="mt-6 space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-bold text-slate-900">
                <FontAwesomeIcon icon={faEnvelopeCircleCheck} className="mr-2 text-teal-700" />
                Step 1: Verify your email
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Click the verification link in your inbox before attempting to login.
              </p>
            </div>

            {registrationMeta.role === 'guide' && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4">
                <p className="text-sm font-bold text-amber-900">
                  <FontAwesomeIcon icon={faCircleCheck} className="mr-2" />
                  Step 2 (Guide): Request admin approval after login
                </p>
                <p className="mt-1 text-sm text-amber-800">
                  Guide profiles are recognized only after admin approval in the guide verification center.
                </p>
              </div>
            )}
          </div>

          {registrationMeta.devVerificationToken && (
            <div className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900">
              Dev verification token: <code className="break-all">{registrationMeta.devVerificationToken}</code>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={`/auth/resend-verification?email=${encodeURIComponent(registrationMeta.email)}&role=${registrationMeta.role}`}
              className="rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white hover:bg-teal-900"
            >
              Open Verification Flow
            </Link>
            <Link
              to="/login"
              className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-100"
            >
              Go to Login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

  return (
    <section className="bg-[radial-gradient(circle_at_0%_0%,#ccfbf1,transparent_35%),radial-gradient(circle_at_100%_0%,#bfdbfe,transparent_35%),linear-gradient(180deg,#f8fafc,#f1f5f9)] px-4 py-8">
      <div className="mx-auto flex min-h-[calc(100vh-120px)] w-full max-w-5xl items-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl lg:grid-cols-2">
        <div className="bg-gradient-to-br from-slate-900 via-teal-900 to-cyan-900 p-8 text-white">
          <img src="/tourism.svg" alt="Tourism" className="h-12 w-12 rounded-lg bg-white p-1" />
          <h1 className="mt-6 text-3xl font-black leading-tight">Create Your Account</h1>
          <p className="mt-2 text-sm text-cyan-100">
            Start with strict role-based access and guided verification.
          </p>

          <div className="mt-8 space-y-3">
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-sm">
              <FontAwesomeIcon icon={faShieldHalved} className="mr-2" />
              Role-separated routes and portals
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-sm">
              <FontAwesomeIcon icon={faEnvelopeCircleCheck} className="mr-2" />
              Mandatory email verification
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-3 text-sm">
              <FontAwesomeIcon icon={faIdCard} className="mr-2" />
              Guide approval workflow managed by admin
            </div>
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-black text-slate-900">Sign Up</h2>
          <p className="mt-1 text-sm text-slate-600">Fill your profile details to continue.</p>

          <form className="mt-5 space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="First Name"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              />
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Phone (optional)"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="relative">
                <FontAwesomeIcon icon={faLock} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Password"
                  minLength={6}
                  required
                  className="w-full rounded-xl border border-slate-300 px-9 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
                />
              </div>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                minLength={6}
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="City"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              />
              <input
                name="country"
                value={form.country}
                onChange={handleChange}
                placeholder="Country"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              />
            </div>

            <div>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100"
              >
                <option value="user">Traveler</option>
                <option value="guide">Guide</option>
              </select>
              <p className="mt-2 text-xs font-semibold text-slate-600">{helperText}</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-teal-800 px-4 py-3 text-sm font-bold text-white transition hover:bg-teal-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FontAwesomeIcon icon={faUserPlus} className="mr-2 text-xs" />
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-slate-600">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-teal-700 hover:text-teal-800">
              Sign in
            </Link>
          </p>
        </div>
      </div>
      </div>
    </section>
  );
};

export default Register;
