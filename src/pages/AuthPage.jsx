import { useState } from 'react';
import { useAuth } from '../context/AuthContex';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { 
    Container, Box, Typography, TextField, Button, Alert, Paper, 
    Tabs, Tab, Fade, InputAdornment, IconButton 
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/VisibilityRounded';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOffRounded';
import ArrowForwardIcon from '@mui/icons-material/ArrowForwardRounded';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true); // Toggle State
    const [showPassword, setShowPassword] = useState(false);
    
    // Form Data
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    // Handle Input Change
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Toggle between Login and Signup
    const handleTabChange = (event, newValue) => {
        setIsLogin(newValue === 0);
        setError('');
        setFormData({ name: '', email: '', password: '', confirmPassword: '' }); // Clear form
    };

    // Submit Handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Basic Validation
        if (!isLogin && formData.password !== formData.confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        try {
            if (isLogin) {
                // --- LOGIN LOGIC ---
                await login(formData.email, formData.password);
                navigate('/dashboard');
            } else {
                // --- SIGNUP LOGIC (FIXED) ---
                
                // 1. Send data to Backend to create user
                // Make sure your backend Controller expects 'name', 'email', 'password'
                await api.post('/auth/signup', {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password
                });
                
                // 2. If successful, automatically Log In
                await login(formData.email, formData.password); 
                navigate('/dashboard');
            }
        } catch (err) {
            console.error(err);
            // Check if it's a specific backend message
            if (err.response && err.response.data) {
                // Use the message sent from Spring Boot if available
                setError(typeof err.response.data === 'string' ? err.response.data : 'Authentication failed');
            } else {
                setError(isLogin ? 'Invalid credentials.' : 'Signup failed. Email might be taken.');
            }
        }
    };

    return (
        <Box sx={{ 
            minHeight: '100vh', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            bgcolor: '#f0f4f8',
            backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #f0f4f8 100%)'
        }}>
            <Container component="main" maxWidth="xs">
                <Paper 
                    elevation={0} 
                    sx={{ 
                        p: 4, 
                        borderRadius: 6, 
                        bgcolor: 'rgba(255,255,255,0.8)', 
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(255,255,255,0.6)',
                        boxShadow: '0 20px 80px rgba(0,0,0,0.05)'
                    }}
                >
                    {/* Header */}
                    <Typography variant="h4" fontWeight="800" align="center" gutterBottom color="primary">
                        TrafficOpt
                    </Typography>
                    <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
                        {isLogin ? 'Welcome back, Commander.' : 'Join the optimization network.'}
                    </Typography>

                    {/* Toggle Tabs */}
                    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                        <Tabs value={isLogin ? 0 : 1} onChange={handleTabChange} variant="fullWidth">
                            <Tab label="Log In" sx={{ fontWeight: 'bold' }} />
                            <Tab label="Sign Up" sx={{ fontWeight: 'bold' }} />
                        </Tabs>
                    </Box>

                    {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 3 }}>{error}</Alert>}

                    <form onSubmit={handleSubmit}>
                        <Stack spacing={2.5}>
                            
                            {/* SIGN UP FIELD: Name */}
                            {!isLogin && (
                                <Fade in={!isLogin}>
                                    <TextField
                                        required
                                        fullWidth
                                        label="Full Name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        sx={{ bgcolor: 'white' }}
                                    />
                                </Fade>
                            )}

                            {/* COMMON FIELD: Email */}
                            <TextField
                                required
                                fullWidth
                                label="Email Address"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                sx={{ bgcolor: 'white' }}
                            />

                            {/* COMMON FIELD: Password */}
                            <TextField
                                required
                                fullWidth
                                label="Password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={handleChange}
                                sx={{ bgcolor: 'white' }}
                                InputProps={{
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                                                {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                }}
                            />

                            {/* SIGN UP FIELD: Confirm Password */}
                            {!isLogin && (
                                <Fade in={!isLogin}>
                                    <TextField
                                        required
                                        fullWidth
                                        label="Confirm Password"
                                        name="confirmPassword"
                                        type="password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        sx={{ bgcolor: 'white' }}
                                    />
                                </Fade>
                            )}

                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                size="large"
                                endIcon={isLogin && <ArrowForwardIcon />}
                                sx={{ 
                                    py: 1.5, mt: 2, 
                                    bgcolor: '#1a1c1e', 
                                    fontSize: '1rem',
                                    boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
                                }}
                            >
                                {isLogin ? 'Access Dashboard' : 'Create Account'}
                            </Button>
                        </Stack>
                    </form>
                </Paper>
                
                {/* Footer Link */}
                <Box textAlign="center" mt={3}>
                    <Button 
                        size="small" 
                        color="inherit" 
                        onClick={() => navigate('/')} 
                        sx={{ opacity: 0.6 }}
                    >
                        Back to Home
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

// Helper for Stack spacing
const Stack = ({ children, spacing }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing * 8 }}>{children}</div>
);

export default AuthPage;