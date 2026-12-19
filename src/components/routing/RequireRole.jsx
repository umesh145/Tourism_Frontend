import { Navigate } from 'react-router-dom';
import RequireAuth from './RequireAuth';
import { useAuth } from '../../context/AuthContext';
import { getRoleHomePath } from '../../utils/roleRouting';

const RequireRole = ({ roles = [], children }) => {
  const { user } = useAuth();

  return (
    <RequireAuth>
      {roles.includes(user?.role) ? children : <Navigate to={getRoleHomePath(user)} replace />}
    </RequireAuth>
  );
};

export default RequireRole;
