import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const handledVerificationTokens = new Set();

const VerifyEmail = () => {
  const { verifyEmail } = useAuth();
  const location = useLocation();
  const [status, setStatus] = useState('pending');
  const [message, setMessage] = useState('Verifying your email...');

  const token = useMemo(() => {
    const query = new URLSearchParams(location.search);
    return query.get('token');
  }, [location.search]);

  useEffect(() => {
    let mounted = true;
    const run = async () => {
      if (!token) {
        setStatus('error');
        setMessage('Verification token is missing.');
        return;
      }

      if (handledVerificationTokens.has(token)) {
        setStatus('success');
        setMessage('Verification already processed. You can login now.');
        return;
      }

      handledVerificationTokens.add(token);

      const result = await verifyEmail(token);
      if (!mounted) return;

      if (result.success) {
        setStatus('success');
        setMessage(result.message);
      } else {
        setStatus('error');
        setMessage(result.message || 'Verification failed');
        handledVerificationTokens.delete(token);
      }
    };

    run();
    return () => {
      mounted = false;
    };
  }, [token, verifyEmail]);

  return (
    <section className="min-h-screen bg-slate-50 px-4 py-16">
      <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">
        <img src="/tourism.svg" alt="Tourism" className="mx-auto h-14 w-14" />
        <h1 className="mt-4 text-2xl font-black text-slate-900">Email Verification</h1>
        <p className="mt-3 text-sm text-slate-700">{message}</p>

        {status === 'pending' && (
          <div className="mx-auto mt-6 h-10 w-10 animate-spin rounded-full border-b-2 border-teal-700"></div>
        )}

        {status !== 'pending' && (
          <div className="mt-6 flex flex-col gap-3">
            <Link
              to="/login"
              className="rounded-xl bg-teal-700 px-4 py-3 text-sm font-bold text-white hover:bg-teal-800"
            >
              Go to Login
            </Link>
            <Link
              to="/auth/resend-verification"
              className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            >
              Resend Verification
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default VerifyEmail;
