/* =============================================
   NSSE SMS — Authentication Module
   Role-Based Access Control (RBAC) simulation
   ============================================= */

'use strict';

const Auth = (() => {

  const SESSION_KEY = 'nsse_session';

  /* Role → dashboard page mapping */
  const ROLE_ROUTES = {
    super_admin: 'admin.html',
    director:    'admin.html',
    principal:   'admin.html',
    teacher:     'teacher.html',
    accounts:    'admin.html',
    admission:   'admin.html',
    student:     'student.html',
  };

  /* Role display labels */
  const ROLE_LABELS = {
    super_admin: 'Super Administrator',
    director:    'Director',
    principal:   'Principal',
    teacher:     'Teacher',
    accounts:    'Accounts Officer',
    admission:   'Admission Officer',
    student:     'Student',
  };

  function login(username, password, role) {
    const user = NSSE_DATA.users.find(
      u => u.username === username.trim() &&
           u.password === password &&
           u.role === role
    );
    if (!user) return { success: false, message: 'Invalid credentials. Please try again.' };

    const session = {
      userId:    user.id,
      name:      user.name,
      role:      user.role,
      roleLabel: ROLE_LABELS[user.role],
      avatar:    user.avatar,
      email:     user.email,
      rollNo:    user.rollNo || null,
      class:     user.class  || null,
      loginTime: new Date().toISOString(),
    };

    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { success: true, session, redirect: ROLE_ROUTES[user.role] };
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = 'index.html';
  }

  function getSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }

  function requireAuth(allowedRoles) {
    const session = getSession();
    if (!session) { window.location.href = 'index.html'; return null; }
    if (allowedRoles && !allowedRoles.includes(session.role)) {
      window.location.href = 'index.html'; return null;
    }
    return session;
  }

  function isAdminRole(role) {
    return ['super_admin','director','principal','accounts','admission'].includes(role);
  }

  return { login, logout, getSession, requireAuth, isAdminRole, ROLE_LABELS, ROLE_ROUTES };

})();
