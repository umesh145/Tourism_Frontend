import { Outlet } from 'react-router-dom';
import PublicNavbar from './PublicNavbar';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <PublicNavbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default AuthLayout;
