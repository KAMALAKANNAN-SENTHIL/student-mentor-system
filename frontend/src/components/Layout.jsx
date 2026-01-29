import { Box, Container } from "@mui/material";
import Navbar from "./Navbar";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Layout = ({ children }) => {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar />
            <Container component="main" sx={{ flexGrow: 1, py: 3 }}>
                {children}
            </Container>
            <ToastContainer position="bottom-right" />
        </Box>
    );
};

export default Layout;
