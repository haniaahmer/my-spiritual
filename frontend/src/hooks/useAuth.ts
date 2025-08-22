import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setCredentials, logout, setLoading, setError } from '../store/slices/authSlice';
import { loginUser, signupUser } from '../services/api';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, loading, error } = useAppSelector((state) => state.auth);

  const login = async (email: string, password: string) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(''));
      
      console.log("Attempting login with:", { email, password });
      const response = await loginUser({ email, password });
      console.log("Login response:", response);
      
      // Store token in localStorage
      if (response.token) {
        localStorage.setItem('token', response.token);
        console.log("Token stored in localStorage:", response.token);
      }
      
      dispatch(setCredentials({
        user: response.user,
        token: response.token,
      }));
      
      return response;
    } catch (error: any) {
      const errorMessage = error.message || 'Login failed';
      console.error("Login error:", errorMessage);
      dispatch(setError(errorMessage));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(''));
      
      console.log("Attempting signup with:", { name, email });
      const response = await signupUser({ name, email, password });
      console.log("Signup response:", response);
      
      // Store token in localStorage
      if (response.token) {
        localStorage.setItem('token', response.token);
        console.log("Token stored in localStorage:", response.token);
      }
      
      dispatch(setCredentials({
        user: response.user,
        token: response.token,
      }));
      
      return response;
    } catch (error: any) {
      const errorMessage = error.message || 'Signup failed';
      console.error("Signup error:", errorMessage);
      dispatch(setError(errorMessage));
      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };

  const logoutUser = () => {
    console.log("Logging out user");
    localStorage.removeItem('token');
    dispatch(logout());
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    signup,
    logout: logoutUser,
  };
}; 