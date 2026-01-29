import { useState, useEffect } from "react";
import { TextField, Button, Paper, Typography, Box, Chip, Stack } from "@mui/material";
import api from "../services/api";
import { toast } from "react-toastify";

const Profile = () => {
    const [profile, setProfile] = useState({
        name: "",
        email: "",
        about: "",
        linkedinUrl: "",
        skills: "", // Comma separated string for input
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            // 1. Get Basic User Info
            const userRes = await api.get("/users/me");
            // userRes.data has { email, roles: [...] } but maybe not name if /users/me only returns email/roles?
            // UserController.java: data.put("email", ...), data.put("roles", ...)
            // It DOES NOT return name in /users/me!
            // But AuthController login returns { name, email, role, token }.
            // We can get name from AuthContext user object if available.

            const basicData = userRes.data;

            // 2. Get Profile Info
            const profileRes = await api.get("/api/profile/me");
            const profileData = profileRes.data;

            setProfile({
                name: basicData.name || "", // Won't be there from /users/me
                email: basicData.email || "",
                about: profileData.about || "",
                linkedinUrl: profileData.linkedinUrl || "",
                skills: profileData.skills || "",
            });
        } catch (error) {
            console.error("Error fetching profile", error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.put("/api/profile/me", {
                about: profile.about,
                skills: profile.skills,
                linkedinUrl: profile.linkedinUrl
            });
            toast.success("Profile updated successfully!");
        } catch (error) {
            toast.error("Failed to update profile");
        }
    };

    if (loading) return <Typography>Loading...</Typography>;

    return (
        <Box sx={{ maxWidth: 600, mx: "auto" }}>
            <Paper elevation={3} sx={{ p: 4 }}>
                <Typography variant="h5" gutterBottom>My Profile</Typography>
                <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
                    <TextField
                        fullWidth
                        label="Name"
                        value={profile.name}
                        margin="normal"
                        disabled // Usually name is not editable or handled differently
                    />
                    <TextField
                        fullWidth
                        label="Email"
                        value={profile.email}
                        margin="normal"
                        disabled
                    />
                    <TextField
                        fullWidth
                        label="LinkedIn URL"
                        name="linkedinUrl"
                        margin="normal"
                        value={profile.linkedinUrl}
                        onChange={handleChange}
                        placeholder="https://linkedin.com/in/..."
                    />
                    <TextField
                        fullWidth
                        label="About"
                        name="about"
                        margin="normal"
                        value={profile.about}
                        onChange={handleChange}
                        multiline
                        rows={4}
                    />
                    <TextField
                        fullWidth
                        label="Skills (comma separated)"
                        name="skills"
                        margin="normal"
                        value={profile.skills}
                        onChange={handleChange}
                        helperText="E.g. Java, React, Python"
                    />
                    <Button
                        type="submit"
                        variant="contained"
                        sx={{ mt: 3 }}
                    >
                        Save Changes
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
};

export default Profile;
