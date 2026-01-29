import { useState, useEffect } from "react";
import { Typography, Grid, Chip, Box, Tabs, Tab, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Button } from "@mui/material";
import api from "../services/api";
import { toast } from "react-toastify";
import GlassCard from "../components/GlassCard";
import RequestCard from "../components/RequestCard";
import GradientButton from "../components/GradientButton";

const MentorDashboard = () => {
    const [requests, setRequests] = useState([]);
    const [sessions, setSessions] = useState([]);
    const [tabValue, setTabValue] = useState(0);

    // Dialog State
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [acceptForm, setAcceptForm] = useState({
        meetingTime: "",
        duration: 60,
        mode: "ONLINE",
        details: ""
    });

    useEffect(() => {
        fetchRequests();
        fetchSessions();
    }, []);

    const fetchRequests = async () => {
        try {
            const response = await api.get("/api/mentor/mentor-requests/all");
            setRequests(response.data);
        } catch (error) {
            console.error("Error fetching requests", error);
        }
    };

    const fetchSessions = async () => {
        try {
            const response = await api.get("/api/mentor/sessions");
            setSessions(response.data);
        } catch (error) {
            console.error("Error fetching sessions", error);
        }
    };

    const handleOpenAcceptDialog = (request) => {
        setSelectedRequest(request);
        setAcceptForm({
            meetingTime: "",
            duration: 60,
            mode: "ONLINE",
            details: ""
        });
        setOpenDialog(true);
    };

    const handleAcceptSubmit = async () => {
        if (!acceptForm.meetingTime || !acceptForm.details) {
            toast.warning("Please fill in all fields");
            return;
        }

        try {
            await api.post(`/api/mentor/mentor-requests/${selectedRequest.id}/accept`, {
                meetingTime: new Date(acceptForm.meetingTime).toISOString(),
                duration: acceptForm.duration,
                mode: acceptForm.mode,
                details: acceptForm.details
            });
            toast.success("Request accepted successfully!");
            setOpenDialog(false);
            fetchRequests();
            fetchSessions();
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to accept request");
        }
    };

    const handleReject = async (requestId) => {
        try {
            await api.post(`/api/mentor/mentor-requests/${requestId}/reject`, "Busy");
            toast.info("Request rejected.");
            fetchRequests();
        } catch (error) {
            toast.error(error.response?.data?.message || "Action failed");
        }
    };

    return (
        <Box>
            <Typography variant="h3" gutterBottom sx={{
                fontWeight: 700,
                background: 'linear-gradient(45deg, #08D9D6 30%, #252A34 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 4
            }}>
                Mentor Dashboard
            </Typography>

            <Box sx={{ borderBottom: 1, borderColor: 'rgba(255, 255, 255, 0.1)', mb: 4 }}>
                <Tabs
                    value={tabValue}
                    onChange={(e, val) => setTabValue(val)}
                    textColor="secondary"
                    indicatorColor="secondary"
                    sx={{ '& .MuiTab-root': { fontSize: '1.1rem', color: 'text.secondary' } }}
                >
                    <Tab label="Incoming Requests" />
                    <Tab label="My Sessions" />
                </Tabs>
            </Box>

            {/* TAB 0: REQUESTS */}
            {tabValue === 0 && (
                <Box>
                    {requests.map((request) => (
                        <RequestCard
                            key={request.id}
                            request={request}
                            isMentor={true}
                            onAccept={() => handleOpenAcceptDialog(request)}
                            onReject={handleReject}
                        />
                    ))}
                    {requests.length === 0 && (
                        <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
                            No pending requests at the moment.
                        </Typography>
                    )}
                </Box>
            )}

            {/* TAB 1: SESSIONS */}
            {tabValue === 1 && (
                <Grid container spacing={3}>
                    {sessions.map((session) => (
                        <Grid item xs={12} md={6} key={session.id}>
                            <GlassCard>
                                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                                    <Typography variant="h6" color="secondary">
                                        Session with {session.student?.name || "Student"}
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

                                {session.endTime && (
                                    <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block' }}>
                                        Ended: {new Date(session.endTime).toLocaleString()}
                                    </Typography>
                                )}
                            </GlassCard>
                        </Grid>
                    ))}
                    {sessions.length === 0 && (
                        <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
                            No active sessions found.
                        </Typography>
                    )}
                </Grid>
            )}

            {/* ACCEPTANCE DIALOG */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} PaperComponent={GlassCard}>
                <DialogTitle sx={{ color: 'white' }}>Accept Request</DialogTitle>
                <DialogContent>
                    <Box sx={{ minWidth: 350, mt: 1 }}>
                        <TextField
                            label="Meeting Date & Time"
                            type="datetime-local"
                            fullWidth
                            margin="normal"
                            InputLabelProps={{ shrink: true }}
                            value={acceptForm.meetingTime}
                            onChange={(e) => setAcceptForm({ ...acceptForm, meetingTime: e.target.value })}
                        />
                        <TextField
                            label="Duration (minutes)"
                            type="number"
                            fullWidth
                            margin="normal"
                            value={acceptForm.duration}
                            onChange={(e) => setAcceptForm({ ...acceptForm, duration: e.target.value })}
                        />
                        <TextField
                            select
                            label="Mode"
                            fullWidth
                            margin="normal"
                            value={acceptForm.mode}
                            onChange={(e) => setAcceptForm({ ...acceptForm, mode: e.target.value })}
                        >
                            <MenuItem value="ONLINE">Online</MenuItem>
                            <MenuItem value="OFFLINE">Offline</MenuItem>
                        </TextField>
                        <TextField
                            label={acceptForm.mode === "ONLINE" ? "Zoom/Meet Link" : "Venue Address"}
                            fullWidth
                            margin="normal"
                            multiline
                            rows={2}
                            value={acceptForm.details}
                            onChange={(e) => setAcceptForm({ ...acceptForm, details: e.target.value })}
                        />
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)} sx={{ color: 'text.secondary' }}>Cancel</Button>
                    <GradientButton onClick={handleAcceptSubmit}>
                        Confirm & Schedule
                    </GradientButton>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default MentorDashboard;
