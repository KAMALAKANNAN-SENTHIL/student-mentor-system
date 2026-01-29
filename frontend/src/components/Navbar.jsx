import { AppBar, Toolbar, Typography, Button, Box, Container, useTheme, Avatar, IconButton, Menu, MenuItem } from "@mui/material";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROLES } from "../utils/constants";
import GradientButton from "./GradientButton";
import { useState } from "react";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);

    const handleMenu = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleLogout = () => {
        handleClose();
        logout();
        navigate("/login");
    };

    const getDashboardLink = () => {
        switch (user?.role) {
            case ROLES.STUDENT: return "/student/dashboard";
            case ROLES.MENTOR: return "/mentor/dashboard";
            case ROLES.ADMIN: return "/admin/dashboard";
            default: return "/";
        }
    };

    const isActive = (path) => location.pathname === path;

    return (
        <AppBar position="fixed" sx={{
            background: 'rgba(26, 26, 46, 0.8)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
            boxShadow: 'none',
            top: 0,
            zIndex: 1100
        }}>
            <Container maxWidth="xl">
                <Toolbar disableGutters sx={{ minHeight: '70px !important' }}>
                    <Typography
                        variant="h5"
                        noWrap
                        component={Link}
                        to="/"
                        sx={{
                            mr: 2,
                            display: { xs: 'none', md: 'flex' },
                            fontWeight: 800,
                            letterSpacing: '.05rem',
                            textDecoration: 'none',
                            background: `linear-gradient(45deg, ${theme.palette.primary.main} 30%, ${theme.palette.primary.light} 90%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            flexGrow: 1
                        }}
                    >
                        MENTORCONNECT
                    </Typography>

                    <Box sx={{ flexGrow: 0, display: 'flex', gap: 1, alignItems: 'center' }}>
                        {!user ? (
                            <>
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to="/login"
                                    sx={{
                                        color: isActive('/login') ? theme.palette.primary.main : 'text.secondary',
                                        '&:hover': { color: theme.palette.primary.light }
                                    }}
                                >
                                    Login
                                </Button>
                                <GradientButton component={Link} to="/register" sx={{ ml: 1 }}>
                                    Get Started
                                </GradientButton>
                            </>
                        ) : (
                            <>
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to={getDashboardLink()}
                                    sx={{ color: isActive(getDashboardLink()) ? theme.palette.primary.main : 'text.secondary' }}
                                >
                                    Dashboard
                                </Button>

                                <IconButton
                                    size="large"
                                    aria-label="account of current user"
                                    aria-controls="menu-appbar"
                                    aria-haspopup="true"
                                    onClick={handleMenu}
                                    color="inherit"
                                    sx={{ ml: 1 }}
                                >
                                    <Avatar
                                        sx={{
                                            width: 35,
                                            height: 35,
                                            background: `linear-gradient(135deg, ${theme.palette.secondary.main}, ${theme.palette.secondary.dark})`
                                        }}
                                    >
                                        {user.name?.charAt(0).toUpperCase()}
                                    </Avatar>
                                </IconButton>
                                <Menu
                                    id="menu-appbar"
                                    anchorEl={anchorEl}
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'right',
                                    }}
                                    keepMounted
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'right',
                                    }}
                                    open={Boolean(anchorEl)}
                                    onClose={handleClose}
                                    PaperProps={{
                                        sx: {
                                            mt: 1.5,
                                            background: 'rgba(26, 26, 46, 0.95)',
                                            backdropFilter: 'blur(10px)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            minWidth: 150
                                        }
                                    }}
                                >
                                    <MenuItem onClick={() => { handleClose(); navigate('/profile'); }}>Profile</MenuItem>
                                    <MenuItem onClick={handleLogout} sx={{ color: theme.palette.primary.main }}>Logout</MenuItem>
                                </Menu>
                            </>
                        )}
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Navbar;
