import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContex';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { theme } from './theme';
import Login from './pages/Login';
import Home from './pages/Home'; // The "Dashboard"
import LandingPage from './pages/LandingPage'; // <--- NEW IMPORT
import AuthPage from './pages/AuthPage';
import MapPage from './pages/MapPage';
// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();
    if (!user) return <Navigate to="/login" replace />;
    return children;
};

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <AuthProvider>
                <Router>
                    <Routes>
                        {/* 1. PUBLIC LANDING PAGE (Root URL) */}
                        <Route path="/" element={<LandingPage />} />

                        {/* 2. AUTH PAGES */}
                        <Route path="/login" element={<AuthPage />} />
                        <Route path="/signup" element={<AuthPage />} />
                        <Route path="/map" element={
                            <ProtectedRoute>
                                <MapPage />
                                </ProtectedRoute>}/>
                        {/* 3. PROTECTED DASHBOARD */}
                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        } />

                        {/* Fallback */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Router>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;