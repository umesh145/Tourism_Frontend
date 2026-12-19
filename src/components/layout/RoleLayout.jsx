import { Outlet } from 'react-router-dom';

const RoleLayout = ({ navbar }) => {
  return (
    <div className="min-h-screen bg-slate-100">
      {navbar}
      <main className="px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
};

export default RoleLayout;
