import { createContext, useContext, useReducer, useCallback } from 'react';
import { mockUser, mockTrainer, mockAdmin } from '../data/mockData';

const AuthContext = createContext(null);

const initialState = {
  user: null,
  role: null, // 'member' | 'trainer' | 'admin'
  isAuthenticated: false,
  loading: false,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        role: action.payload.role,
        isAuthenticated: true,
        loading: false,
      };
    case 'LOGOUT':
      return { ...initialState };
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'UPDATE_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = useCallback((role) => {
    dispatch({ type: 'LOGIN_START' });
    // Simulate API call
    setTimeout(() => {
      const users = { member: mockUser, trainer: mockTrainer, admin: mockAdmin };
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user: users[role], role },
      });
    }, 500);
  }, []);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);

  const setRole = useCallback((role) => {
    dispatch({ type: 'SET_ROLE', payload: role });
  }, []);

  const updateUser = useCallback((data) => {
    dispatch({ type: 'UPDATE_USER', payload: data });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout, setRole, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export default AuthContext;
