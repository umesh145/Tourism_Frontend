import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faSearch,
  faTrash,
  faUserShield,
  faUser,
  faEnvelope,
  faCalendar,
  faUserTie,
  faCrown
} from '@fortawesome/free-solid-svg-icons';

const Users = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const isSuperadmin = currentUser?.role === 'superadmin';

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/admin/users`);
      setUsers(res.data.users);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/admin/users/${userId}`);
      setUsers(users.filter(user => user._id !== userId));
      toast.success('User deleted successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete user');
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      await axios.put(`${import.meta.env.VITE_API_URL}/admin/users/${userId}/role`, { role: newRole });
      setUsers(users.map(user => 
        user._id === userId ? { ...user, role: newRole } : user
      ));
      toast.success('User role updated!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update user role');
    }
  };

  const filteredUsers = users.filter(user =>
    user.firstName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.lastName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadge = (role) => {
    const badges = {
      superadmin: { bg: 'bg-purple-100 text-purple-800', icon: faCrown, label: 'Superadmin' },
      admin: { bg: 'bg-red-100 text-red-800', icon: faUserShield, label: 'Admin' },
      guide: { bg: 'bg-blue-100 text-blue-800', icon: faUserTie, label: 'Guide' },
      user: { bg: 'bg-green-100 text-green-800', icon: faUser, label: 'User' }
    };
    return badges[role] || badges.user;
  };

  const getAvailableRoles = (targetUserRole) => {
    const roles = [];
    
    // Everyone can assign user role
    roles.push({ value: 'user', label: 'User' });
    
    // Everyone can assign guide role
    roles.push({ value: 'guide', label: 'Guide' });
    
    // Only superadmin can assign admin role (and only to non-admins)
    if (isSuperadmin && targetUserRole !== 'admin') {
      roles.push({ value: 'admin', label: 'Admin' });
    }
    
    return roles;
  };

  const canEditRole = (targetUserRole) => {
    // Cannot edit superadmin role
    if (targetUserRole === 'superadmin') return false;
    
    // Admin can only edit user and guide roles
    if (!isSuperadmin && targetUserRole === 'admin') return false;
    
    return true;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manage Users</h1>
            <p className="text-gray-600 mt-2">
              {isSuperadmin 
                ? 'Manage users, guides, and admins' 
                : 'Manage users and guides'}
            </p>
          </div>
          {isSuperadmin && (
            <div className="mt-4 md:mt-0 flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full">
              <FontAwesomeIcon icon={faCrown} className="mr-2" />
              <span className="font-medium">Superadmin</span>
            </div>
          )}
          {!isSuperadmin && (
            <div className="mt-4 md:mt-0 flex items-center bg-red-100 text-red-800 px-4 py-2 rounded-full">
              <FontAwesomeIcon icon={faUserShield} className="mr-2" />
              <span className="font-medium">Admin</span>
            </div>
          )}
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <div className="relative">
            <FontAwesomeIcon icon={faSearch} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>

        {/* Users Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Users', value: users.filter(u => u.role === 'user').length, color: 'from-green-500 to-emerald-500' },
            { label: 'Guides', value: users.filter(u => u.role === 'guide').length, color: 'from-blue-500 to-cyan-500' },
            ...(isSuperadmin ? [{ label: 'Admins', value: users.filter(u => u.role === 'admin').length, color: 'from-red-500 to-orange-500' }] : [])
          ].map((stat, index) => (
            <div key={index} className={`bg-white rounded-xl p-4 shadow-lg bg-gradient-to-br ${stat.color}`}>
              <div className="text-white/80 text-sm">{stat.label}</div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Joined
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => {
                  const roleInfo = getRoleBadge(user.role);
                  const isCurrentUser = user._id === currentUser?._id;
                  const canEdit = canEditRole(user.role) && !isCurrentUser;
                  
                  return (
                    <tr key={user._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 flex items-center justify-center text-white font-semibold overflow-hidden">
                            {user.profileImage?.url ? (
                              <img
                                src={user.profileImage.url}
                                alt={user.firstName}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <FontAwesomeIcon icon={faUser} />
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">
                              {user.firstName} {user.lastName}
                            </div>
                            {isCurrentUser && (
                              <span className="text-xs text-blue-600">(You)</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-500">
                          <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
                          {user.email}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${roleInfo.bg} flex items-center gap-1`}>
                            <FontAwesomeIcon icon={roleInfo.icon} className="text-xs" />
                            {roleInfo.label}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-500">
                          <FontAwesomeIcon icon={faCalendar} className="mr-2" />
                          {new Date(user.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        {/* Role dropdown - only if can edit */}
                        {canEdit ? (
                          <select
                            value={user.role}
                            onChange={(e) => handleRoleChange(user._id, e.target.value)}
                            className="px-2 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                          >
                            {getAvailableRoles(user.role).map(role => (
                              <option key={role.value} value={role.value}>
                                {role.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-gray-400 text-xs">Cannot edit</span>
                        )}
                        
                        {/* Delete button - only if can delete */}
                        {canEdit && (
                          <button
                            onClick={() => handleDelete(user._id)}
                            className="ml-3 text-red-600 hover:text-red-900"
                            title="Delete user"
                          >
                            <FontAwesomeIcon icon={faTrash} />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <FontAwesomeIcon icon={faUsers} className="text-gray-300 text-4xl mb-4" />
              <p className="text-gray-500">No users found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Users;