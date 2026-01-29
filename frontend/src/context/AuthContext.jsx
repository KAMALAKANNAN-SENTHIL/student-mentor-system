import { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import { toast } from "react-toastify";
import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            if (token) {
                try {
                    const decoded = jwtDecode(token);
                    if (decoded.exp * 1000 < Date.now()) {
                        logout();
                    } else {
                        // Fetch user details to get Role and Name
                        const response = await api.get("/users/me");
                        const backendUser = response.data;
                        // Handle role mapping (ROLE_STUDENT -> STUDENT)
                        const rawRole = backendUser.roles && backendUser.roles[0];
                        const role = rawRole ? rawRole.replace("ROLE_", "") : "";

                        setUser({
                            ...decoded, // keep sub, iat, etc
                            ...backendUser,
                            role: role
                        });
                        localStorage.setItem("token", token);
                    }
                } catch (error) {
                    console.error("Invalid token or auth check failed:", error);
                    logout();
                }
            } else {
                localStorage.removeItem("token");
                setUser(null);
            }
            setLoading(false);
        }
        initAuth();
    }, [token]);

    const login = async (email, password) => {
        try {
            const response = await api.post("/auth/login", { email, password });
            const { token, role } = response.data; // role is available in UserResponseDto

            localStorage.setItem("token", token);
            setToken(token);

            toast.success("Login successful!");
            // Return role for immediate redirect
            return role;
        } catch (error) {
            console.error("Login error:", error);
            toast.error(error.response?.data?.message || "Login failed");
            return null; // Return null instead of false for consistency check
        }
    };

    const register = async (userData) => {
        try {
            await api.post("/auth/register", userData);
            toast.success("Registration successful! Please login.");
            return true;
        } catch (error) {
            console.error("Registration error:", error);
            toast.error(error.response?.data?.message || "Registration failed");
            return false;
        }
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem("token");
        toast.info("Logged out");
    };

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
