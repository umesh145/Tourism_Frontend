import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import PublicNavbar from './PublicNavbar';

const PublicLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <PublicNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default PublicLayout;
