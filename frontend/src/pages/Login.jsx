import { useState, useEffect } from "react";
import { TextField, Typography, Box, Link as MuiLink } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login, user } = useAuth();
    const navigate = useNavigate();

    // Auto-redirect if already logged in
    useEffect(() => {
        if (user) {
            handleRedirect(user.role);
        }
    }, [user, navigate]);

    const handleRedirect = (role) => {
        if (!role) return;
        switch (role) {
            case "STUDENT":
            case "ROLE_STUDENT":
                navigate("/student/dashboard");
                break;
            case "MENTOR":
            case "ROLE_MENTOR":
                navigate("/mentor/dashboard");
                break;
            case "ADMIN":
            case "ROLE_ADMIN":
                navigate("/admin/dashboard");
                break;
            default:
                navigate("/");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const role = await login(email, password);
        if (role) {
            handleRedirect(role);
        }
    };

    return (
        <Box sx={{
            height: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <GlassCard sx={{ maxWidth: 450, width: '100%', p: 5 }}>
                <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 700, mb: 4 }}>
                    Welcome Back
                </Typography>
                <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        label="Email Address"
                        margin="normal"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoFocus
                        variant="outlined"
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Password"
                        type="password"
                        margin="normal"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        variant="outlined"
                        sx={{ mb: 3 }}
                    />
                    <GradientButton
                        type="submit"
                        fullWidth
                        sx={{ mt: 1, mb: 3, py: 1.5, fontSize: '1.1rem' }}
                    >
                        Sign In
                    </GradientButton>
                    <Box textAlign="center">
                        <Typography variant="body2" color="text.secondary">
                            Don't have an account?{' '}
                            <MuiLink component={Link} to="/register" color="primary" sx={{ fontWeight: 600 }}>
                                Register now
                            </MuiLink>
                        </Typography>
                    </Box>
                </Box>
            </GlassCard>
        </Box>
    );
};

export default Login;
