import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'dark',
        primary: {
            main: '#FF2E63', // Vibrant Pink
            light: '#FF8E53', // Orange
            contrastText: '#fff',
        },
        secondary: {
            main: '#08D9D6', // Cyan/Teal
            light: '#252A34',
            contrastText: '#fff',
        },
        background: {
            default: '#1A1A2E', // Deep Navy
            paper: 'rgba(26, 26, 46, 0.6)', // Semi-transparent for glassmorphism
        },
        text: {
            primary: '#EAEAEA',
            secondary: 'rgba(234, 234, 234, 0.7)',
        },
    },
    typography: {
        fontFamily: '"Outfit", "Roboto", "Helvetica", "Arial", sans-serif',
        h1: {
            fontWeight: 800,
            background: 'linear-gradient(135deg, #FF2E63 0%, #FF8E53 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
        },
        h2: {
            fontWeight: 700,
            letterSpacing: '-0.02em',
        },
        h3: {
            fontWeight: 700,
        },
        h4: {
            fontWeight: 700,
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '1rem',
        },
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    background: 'radial-gradient(circle at 50% 10%, #252A34 0%, #1A1A2E 100%)',
                    backgroundAttachment: 'fixed',
                    minHeight: '100vh',
                    scrollbarColor: '#FF2E63 #1A1A2E',
                    '&::-webkit-scrollbar': {
                        width: '8px',
                    },
                    '&::-webkit-scrollbar-track': {
                        background: '#1A1A2E',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: '#FF2E63',
                        borderRadius: '4px',
                    },
                },
            },
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backdropFilter: 'blur(16px)',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
                    borderRadius: 16,
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    boxShadow: 'none',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 10px 20px -10px rgba(255, 46, 99, 0.5)',
                    },
                },
                containedPrimary: {
                    background: 'linear-gradient(45deg, #FF2E63 30%, #FF8E53 90%)',
                    '&:hover': {
                        background: 'linear-gradient(45deg, #FF2E63 10%, #FF8E53 90%)',
                    },
                },
                containedSecondary: {
                    background: 'linear-gradient(45deg, #08D9D6 30%, #00ADB5 90%)',
                    color: '#1A1A2E',
                    '&:hover': {
                        background: 'linear-gradient(45deg, #08D9D6 10%, #00ADB5 90%)',
                    },
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 12,
                        '& fieldset': {
                            borderColor: 'rgba(255, 255, 255, 0.1)',
                        },
                        '&:hover fieldset': {
                            borderColor: '#FF2E63',
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: '#FF2E63',
                            borderWidth: 2,
                        },
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    fontWeight: 600,
                },
                filled: {
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                },
            },
        },
    },
});

export default theme;
