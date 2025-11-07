import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login - in production, this would call an API
    const mockUser = {
      id: 1,
      name: 'John Doe',
      email: email,
      phone: '+1 234 567 8900',
      membershipType: 'Premium',
      membershipExpiry: '2025-12-31',
      joinDate: '2024-01-15',
      bookedClasses: []
    };
    setUser(mockUser);
    localStorage.setItem('user', JSON.stringify(mockUser));
    return { success: true, user: mockUser };
  };

  const signup = (userData) => {
    // Mock signup - in production, this would call an API
    const newUser = {
      id: Date.now(),
      ...userData,
      membershipType: 'Basic',
      membershipExpiry: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      joinDate: new Date().toISOString().split('T')[0],
      bookedClasses: []
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateProfile = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const bookClass = (classData) => {
    const updatedUser = {
      ...user,
      bookedClasses: [...(user.bookedClasses || []), { ...classData, bookingId: Date.now() }]
    };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const cancelBooking = (bookingId) => {
    const updatedUser = {
      ...user,
      bookedClasses: user.bookedClasses.filter(booking => booking.bookingId !== bookingId)
    };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    bookClass,
    cancelBooking,
    isAuthenticated: !!user,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};