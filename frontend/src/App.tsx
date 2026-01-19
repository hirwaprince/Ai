// src/App.tsx

import { useState, createContext, useContext, useEffect } from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import History from "./pages/History";
import NotFound from "./pages/NotFound";


// ============================================
// Types
// ============================================
type Theme = "dark" | "light";

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

interface SidebarContextType {
  isOpen: boolean;
  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

// ============================================
// Contexts
// ============================================
export const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  isDark: true,
  toggleTheme: () => {},
  setTheme: () => {},
});

export const SidebarContext = createContext<SidebarContextType>({
  isOpen: false,
  toggleSidebar: () => {},
  openSidebar: () => {},
  closeSidebar: () => {},
});

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => {},
  signup: async () => {},
  logout: () => {},
  updateProfile: () => {},
});

// Hooks
export const useTheme = () => useContext(ThemeContext);
export const useSidebar = () => useContext(SidebarContext);
export const useAuth = () => useContext(AuthContext);

// ============================================
// Protected Route
// ============================================
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-300/30 border-t-primary-300 rounded-full animate-spin" />
          <p className="text-text-muted text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

// ============================================
// Public Route (redirects if logged in)
// ============================================
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-300/30 border-t-primary-300 rounded-full animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

// ============================================
// App Component
// ============================================
function App() {
  // Theme State
  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = localStorage.getItem("intellitrade-theme") as Theme;
    return stored || "dark";
  });

  // Sidebar State
const [isOpen, setIsOpen] = useState(() => {
  const stored = localStorage.getItem("sidebar-open");
  return stored ? stored === "true" : true; // Default open on desktop
});

  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize theme
  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("intellitrade-theme", theme);
  }, [theme]);

  // Check existing auth session
  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem("intellitrade-user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        localStorage.removeItem("intellitrade-user");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Theme functions
  const toggleTheme = () => setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  const setTheme = (t: Theme) => setThemeState(t);

  // Sidebar functions
 // Update toggleSidebar function
const toggleSidebar = () => {
  setIsOpen((prev) => {
    const newValue = !prev;
    localStorage.setItem("sidebar-open", String(newValue));
    return newValue;
  });
};
  const openSidebar = () => setIsOpen(true);
  const closeSidebar = () => setIsOpen(false);

  // Auth functions
  const login = async (email: string, _password: string) => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with your backend
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const newUser: User = {
        id: crypto.randomUUID(),
        email,
        name: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
      };

      localStorage.setItem("intellitrade-user", JSON.stringify(newUser));
      setUser(newUser);
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, _password: string, name: string) => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with your backend
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const newUser: User = {
        id: crypto.randomUUID(),
        email,
        name,
      };

      localStorage.setItem("intellitrade-user", JSON.stringify(newUser));
      setUser(newUser);
    } catch (error) {
      console.error("Signup failed:", error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("intellitrade-user");
    setUser(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      localStorage.setItem("intellitrade-user", JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  // Context values
  const themeValue: ThemeContextType = {
    theme,
    isDark: theme === "dark",
    toggleTheme,
    setTheme,
  };

  const sidebarValue: SidebarContextType = {
    isOpen,
    toggleSidebar,
    openSidebar,
    closeSidebar,
  };

  const authValue: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    logout,
    updateProfile,
  };


  

  return (
    <AuthContext.Provider value={authValue}>
      <ThemeContext.Provider value={themeValue}>
        <SidebarContext.Provider value={sidebarValue}>
          <Routes>
            {/* Public Pages */}
            <Route path="/" element={<Home />} />
            
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />
            <Route
              path="/signup"
              element={
                <PublicRoute>
                  <Signup />
                </PublicRoute>
              }
            />

            {/* Protected Pages */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/history"
              element={
                <ProtectedRoute>
                  <History />
                </ProtectedRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </SidebarContext.Provider>
      </ThemeContext.Provider>
    </AuthContext.Provider>
  );
}

export default App;