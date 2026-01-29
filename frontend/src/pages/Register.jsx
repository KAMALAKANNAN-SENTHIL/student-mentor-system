import { useState } from "react";
import { TextField, Typography, Box, MenuItem, Select, FormControl, InputLabel, Link as MuiLink } from "@mui/material";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { ROLES } from "../utils/constants";
import GlassCard from "../components/GlassCard";
import GradientButton from "../components/GradientButton";

const Register = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: ROLES.STUDENT,
    });
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const success = await register(formData);
        if (success) {
            navigate("/login");
        }
    };

    return (
        <Box sx={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            py: 4
        }}>
            <GlassCard sx={{ maxWidth: 450, width: '100%', p: 5 }}>
                <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 700, mb: 4 }}>
                    Create Account
                </Typography>
                <Box component="form" onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        label="Full Name"
                        name="name"
                        margin="normal"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Email Address"
                        name="email"
                        margin="normal"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        type="email"
                        variant="outlined"
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Password"
                        name="password"
                        margin="normal"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        type="password"
                        variant="outlined"
                        sx={{ mb: 2 }}
                    />
                    <FormControl fullWidth margin="normal" sx={{ mb: 4 }}>
                        <InputLabel>I want to be a</InputLabel>
                        <Select
                            name="role"
                            value={formData.role}
                            label="I want to be a"
                            onChange={handleChange}
                        >
                            <MenuItem value={ROLES.STUDENT}>Student (Find a Mentor)</MenuItem>
                            <MenuItem value={ROLES.MENTOR}>Mentor (Help Students)</MenuItem>
                        </Select>
                    </FormControl>
                    <GradientButton
                        type="submit"
                        fullWidth
                        sx={{ mt: 1, mb: 3, py: 1.5, fontSize: '1.1rem' }}
                    >
                        Sign Up
                    </GradientButton>
                    <Box textAlign="center">
                        <Typography variant="body2" color="text.secondary">
                            Already have an account?{' '}
                            <MuiLink component={Link} to="/login" color="primary" sx={{ fontWeight: 600 }}>
                                Sign in
                            </MuiLink>
                        </Typography>
                    </Box>
                </Box>
            </GlassCard>
        </Box>
    );
};

export default Register;
