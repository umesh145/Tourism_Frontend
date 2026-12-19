import { Navigate } from 'react-router-dom';
import RequireAuth from './RequireAuth';
import { useAuth } from '../../context/AuthContext';
import { getRoleHomePath } from '../../utils/roleRouting';

const RolePortalRedirect = () => {
  const { user } = useAuth();

  return (
    <RequireAuth>
      <Navigate to={getRoleHomePath(user)} replace />
    </RequireAuth>
  );
};

export default RolePortalRedirect;
