import { Navigate } from 'react-router-dom';
import RequireAuth from './RequireAuth';
import { useAuth } from '../../context/AuthContext';
import { getRoleProfilePath } from '../../utils/roleRouting';

const RoleProfileRedirect = () => {
  const { user } = useAuth();

  return (
    <RequireAuth>
      <Navigate to={getRoleProfilePath(user)} replace />
    </RequireAuth>
  );
};

export default RoleProfileRedirect;
