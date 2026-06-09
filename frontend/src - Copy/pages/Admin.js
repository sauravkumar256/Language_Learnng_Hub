import React, { useState, useEffect } from 'react';
import { adminAPI } from '../utils/api';
import {
  FaSpinner,
  FaSignOutAlt,
  FaSignInAlt
} from 'react-icons/fa';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [statistics, setStatistics] = useState({});
  const [activityLogs, setActivityLogs] = useState([]);
  const [loginLogoutStats, setLoginLogoutStats] = useState({
    recentLogins: [],
    recentLogouts: [],
    failedLogins: []
  });

  const [loading, setLoading] = useState(true);

  const [message, setMessage] = useState({
    text: '',
    type: ''
  });

  useEffect(() => {
    fetchAdminData();
  }, [activeTab]);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });

    setTimeout(() => {
      setMessage({
        text: '',
        type: ''
      });
    }, 4000);
  };

  const fetchAdminData = async () => {
    try {
      setLoading(true);

      if (activeTab === 'overview') {
        const [statsRes, logsRes] = await Promise.all([
          adminAPI.getStatistics(),
          adminAPI.getLoginLogoutStats()
        ]);

        setStatistics(statsRes?.data || {});

        setLoginLogoutStats(
          logsRes?.data || {
            recentLogins: [],
            recentLogouts: [],
            failedLogins: []
          }
        );

      } else if (activeTab === 'users') {

        const response = await adminAPI.getAllUsers();

        setUsers(response?.data || []);

      } else if (activeTab === 'activity') {

        const response = await adminAPI.getActivityLogs(100, 1);

        setActivityLogs(response?.data?.logs || []);
      }

    } catch (error) {

      console.error(error);

      showMessage(
        'Error fetching data: ' +
          (error?.response?.data?.message || error.message),
        'error'
      );

    } finally {

      setLoading(false);
    }
  };

  const toggleAdminStatus = async (userId, currentStatus) => {
    try {

      await adminAPI.updateUserRole(userId, {
        isAdmin: !currentStatus
      });

      showMessage('User role updated successfully');

      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u._id === userId
            ? { ...u, isAdmin: !currentStatus }
            : u
        )
      );

    } catch (error) {

      showMessage(
        'Error updating user: ' +
          (error?.response?.data?.message || error.message),
        'error'
      );
    }
  };

  const deleteUser = async (userId) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this user?'
    );

    if (!confirmDelete) return;

    try {

      await adminAPI.deleteUser(userId);

      showMessage('User deleted successfully');

      setUsers((prevUsers) =>
        prevUsers.filter((u) => u._id !== userId)
      );

    } catch (error) {

      showMessage(
        'Error deleting user: ' +
          (error?.response?.data?.message || error.message),
        'error'
      );
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        padding: '30px'
      }}
    >
      <h1>🔒 Admin Dashboard</h1>

      {/* Message */}
      {message.text && (
        <div
          style={{
            padding: '12px',
            marginBottom: '20px',
            borderRadius: '5px',
            backgroundColor:
              message.type === 'error'
                ? '#ffebee'
                : '#e8f5e9',
            color:
              message.type === 'error'
                ? '#c62828'
                : '#2e7d32'
          }}
        >
          {message.text}
        </div>
      )}

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '20px'
        }}
      >
        {['overview', 'users', 'activity'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '10px 15px',
              border: 'none',
              cursor: 'pointer',
              borderRadius: '5px',
              backgroundColor:
                activeTab === tab ? '#4caf50' : '#ddd',
              color:
                activeTab === tab ? 'white' : 'black'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Loading */}
      {loading ? (
        <div style={{ textAlign: 'center' }}>
          <FaSpinner
            style={{
              fontSize: '40px'
            }}
          />
        </div>
      ) : (
        <>
          {/* Overview */}
          {activeTab === 'overview' && (
            <div>
              <h2>Overview</h2>

              <p>
                Total Users:
                {' '}
                {statistics?.totalUsers || 0}
              </p>

              <p>
                Total Admins:
                {' '}
                {statistics?.totalAdmins || 0}
              </p>

              <p>
                Average Score:
                {' '}
                {statistics?.averageScore || 0}%
              </p>

              <h3>
                <FaSignInAlt />
                {' '}
                Recent Logins
              </h3>

              {loginLogoutStats?.recentLogins?.length > 0 ? (
                loginLogoutStats.recentLogins.map((log, idx) => (
                  <div key={idx}>
                    {log.userName || log.userEmail}
                  </div>
                ))
              ) : (
                <p>No recent logins</p>
              )}

              <h3>
                <FaSignOutAlt />
                {' '}
                Recent Logouts
              </h3>

              {loginLogoutStats?.recentLogouts?.length > 0 ? (
                loginLogoutStats.recentLogouts.map((log, idx) => (
                  <div key={idx}>
                    {log.userName || log.userEmail}
                  </div>
                ))
              ) : (
                <p>No recent logouts</p>
              )}
            </div>
          )}

          {/* Users */}
          {activeTab === 'users' && (
            <div>
              <h2>Users</h2>

              {users.length > 0 ? (
                users.map((user) => (
                  <div
                    key={user._id}
                    style={{
                      backgroundColor: 'white',
                      padding: '15px',
                      marginBottom: '10px',
                      borderRadius: '5px'
                    }}
                  >
                    <p>Name: {user.name}</p>
                    <p>Email: {user.email}</p>

                    <button
                      onClick={() =>
                        toggleAdminStatus(
                          user._id,
                          user.isAdmin
                        )
                      }
                    >
                      {user.isAdmin
                        ? 'Remove Admin'
                        : 'Make Admin'}
                    </button>

                    <button
                      onClick={() => deleteUser(user._id)}
                      style={{
                        marginLeft: '10px'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                ))
              ) : (
                <p>No users found</p>
              )}
            </div>
          )}

          {/* Activity */}
          {activeTab === 'activity' && (
            <div>
              <h2>Activity Logs</h2>

              {activityLogs.length > 0 ? (
                activityLogs.map((log, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: 'white',
                      padding: '10px',
                      marginBottom: '10px',
                      borderRadius: '5px'
                    }}
                  >
                    <p>
                      {log.userName || log.userEmail}
                    </p>

                    <p>{log.action}</p>

                    <p>{log.actionDetails}</p>
                  </div>
                ))
              ) : (
                <p>No activity logs found</p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Admin;