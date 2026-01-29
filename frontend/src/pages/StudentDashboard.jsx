import { useState, useEffect } from "react";
import { Typography, Grid, Box, Tabs, Tab, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Chip } from "@mui/material";
import api from "../services/api";
import { toast } from "react-toastify";
import MentorCard from "../components/MentorCard";
import RequestCard from "../components/RequestCard";
import GradientButton from "../components/GradientButton";
import GlassCard from "../components/GlassCard";

const StudentDashboard = () => {
    const [mentors, setMentors] = useState([]);
    const [requests, setRequests] = useState([]);
    const [sessions, setSessions] = useState([]);
    const [tabValue, setTabValue] = useState(0);

    // Dialog State
    const [open, setOpen] = useState(false);
    const [selectedMentor, setSelectedMentor] = useState(null);
    const [formData, setFormData] = useState({ topic: "", message: "", meetingTime: "" });

    useEffect(() => {
        fetchMentors();
        fetchRequests();
        fetchSessions();
    }, []);

    const fetchMentors = async () => {
        try {
            const response = await api.get("/users/mentors");
            if (response.data) setMentors(response.data);
        } catch (error) {
            console.error("Error fetching mentors", error);
        }
    };

    const fetchRequests = async () => {
        try {
            const response = await api.get("/api/mentor/mentor-requests/student");
            setRequests(response.data);
        } catch (error) {
            console.error("Error fetching requests", error);
        }
    };

    const fetchSessions = async () => {
        try {
            const response = await api.get("/api/student/sessions");
            setSessions(response.data);
        } catch (error) {
            console.error("Error fetching sessions", error);
        }
    };

    const handleOpenDialog = (mentor) => {
        // Check if already requested
        if (requests.some(req => req.mentor?.id === mentor.id && req.status === 'PENDING')) {
            toast.info("You already have a pending request with this mentor.");
            return;
        }
        setSelectedMentor(mentor);
        setFormData({ topic: "", message: "", meetingTime: "" });
        setOpen(true);
    };

    const handleCloseDialog = () => {
        setOpen(false);
        setSelectedMentor(null);
    };

    const handleSubmitRequest = async () => {
        if (!formData.topic || !formData.message) {
            toast.warning("Please fill in Topic and Message");
            return;
        }

        const finalMessage = formData.meetingTime
            ? `${formData.message} \n\n[Preferred Time: ${new Date(formData.meetingTime).toLocaleString()}]`
            : formData.message;

        try {
            await api.post(`/api/mentor/mentor-requests/send/${selectedMentor.id}`, {
                topic: formData.topic,
                message: finalMessage
            });
            toast.success("Session request sent successfully!");
            handleCloseDialog();
            fetchRequests();
            setTabValue(1);
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to send request");
        }
    };

    const handleCancelSession = async (sessionId) => {
        if (!window.confirm("Are you sure you want to cancel this session?")) return;

        try {
            await api.post(`/api/${sessionId}/cancel`);
            toast.success("Session cancelled.");
            fetchSessions();
        } catch (error) {
            toast.error("Failed to cancel session.");
        }
    };

    return (
        <Box>
            <Typography variant="h3" gutterBottom sx={{
                fontWeight: 700,
                background: 'linear-gradient(45deg, #FF2E63 30%, #FF8E53 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 4
            }}>
                Student Dashboard
            </Typography>

            <Box sx={{ borderBottom: 1, borderColor: 'rgba(255, 255, 255, 0.1)', mb: 4 }}>
                <Tabs
                    value={tabValue}
                    onChange={(e, val) => setTabValue(val)}
                    textColor="primary"
                    indicatorColor="primary"
                    sx={{ '& .MuiTab-root': { fontSize: '1.1rem', color: 'text.secondary' } }}
                >
                    <Tab label="Explore Mentors" />
                    <Tab label="My Requests" />
                    <Tab label="My Sessions" />
                </Tabs>
            </Box>

            {/* TAB 0: MENTORS */}
            {tabValue === 0 && (
                <Grid container spacing={4}>
                    {mentors.map((mentor) => (
                        <Grid item xs={12} md={6} lg={4} key={mentor.id}>
                            <MentorCard
                                mentor={mentor}
                                onConnect={handleOpenDialog}
                            />
                        </Grid>
                    ))}
                    {mentors.length === 0 && (
                        <Grid item xs={12}>
                            <Typography variant="h6" color="text.secondary" textAlign="center">
                                No mentors found active right now.
                            </Typography>
                        </Grid>
                    )}
                </Grid>
            )}

            {/* TAB 1: REQUESTS */}
            {tabValue === 1 && (
                <Box>
                    {requests.map((request) => (
                        <RequestCard
                            key={request.id}
                            request={request}
                            isMentor={false}
                        />
                    ))}
                    {requests.length === 0 && (
                        <Typography variant="h6" color="text.secondary" textAlign="center">
                            No requests sent yet. Go explore mentors!
                        </Typography>
                    )}
                </Box>
            )}

            {/* TAB 2: SESSIONS */}
            {tabValue === 2 && (
                <Grid container spacing={3}>
                    {sessions.map((session) => (
                        <Grid item xs={12} md={6} key={session.id}>
                            <GlassCard>
                                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                                    <Typography variant="h6" color="primary">
                                        Session with {session.mentor?.name || "Mentor"}
                                    </Typography>
                                    <Chip
                                        label={session.active ? "SCHEDULED" : "CANCELLED"}
                                        color={session.active ? "success" : "default"}
                                        size="small"
                                    />
                                </Box>

                                <Typography variant="body1" gutterBottom sx={{ fontWeight: 600 }}>
                                    {new Date(session.meetingTime).toLocaleString()}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    Duration: {session.duration || 60} mins
                                </Typography>
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    Mode: <span style={{ color: '#fff' }}>{session.mode}</span>
                                </Typography>

                                <Box sx={{ mt: 2, p: 2, bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                                    <Typography variant="caption" color="text.secondary" display="block">
                                        DETAILS
                                    </Typography>
                                    <Typography variant="body2" sx={{ wordBreak: 'break-word' }}>
                                        {session.details || session.meetingLink || session.venue || "No details provided"}
                                    </Typography>
                                </Box>

                                {session.active && (
                                    <Box mt={3} display="flex" justifyContent="flex-end">
                                        <Button
                                            variant="outlined"
                                            color="error"
                                            size="small"
                                            onClick={() => handleCancelSession(session.id)}
                                        >
                                            Cancel Session
                                        </Button>
                                    </Box>
                                )}
                            </GlassCard>
                        </Grid>
                    ))}
                    {sessions.length === 0 && (
                        <Typography variant="h6" color="text.secondary" textAlign="center">
                            No active sessions found.
                        </Typography>
                    )}
                </Grid>
            )}

            <Dialog
                open={open}
                onClose={handleCloseDialog}
                fullWidth
                maxWidth="sm"
                PaperProps={{
                    style: {
                        background: 'rgba(26, 26, 46, 0.95)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: 16
                    }
                }}
            >
                <DialogTitle sx={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Request Session</DialogTitle>
                <DialogContent sx={{ mt: 2 }}>
                    <TextField
                        autoFocus
                        margin="dense"
                        label="Topic"
                        fullWidth
                        variant="outlined"
                        value={formData.topic}
                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Preferred Date & Time"
                        type="datetime-local"
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        variant="outlined"
                        value={formData.meetingTime}
                        onChange={(e) => setFormData({ ...formData, meetingTime: e.target.value })}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        margin="dense"
                        label="Message to Mentor"
                        fullWidth
                        multiline
                        rows={4}
                        variant="outlined"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                </DialogContent>
                <DialogActions sx={{ p: 3, pt: 0 }}>
                    <Button onClick={handleCloseDialog} color="inherit">Cancel</Button>
                    <GradientButton onClick={handleSubmitRequest}>Send Request</GradientButton>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default StudentDashboard;
