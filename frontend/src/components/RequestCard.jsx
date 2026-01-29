import { Card, CardContent, Typography, Box, Chip, IconButton } from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

const RequestCard = ({ request, isMentor, onAccept, onReject }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'PENDING': return 'warning';
            case 'ACCEPTED': return 'success';
            case 'REJECTED': return 'error';
            default: return 'default';
        }
    };

    return (
        <Card sx={{ mb: 2 }}>
            <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                <Box>
                    <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
                        {request.topic}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {isMentor ? `From: ${request.student?.name}` : `To: ${request.mentor?.name}`}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 1, fontStyle: 'italic', opacity: 0.8 }}>
                        "{request.message}"
                    </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Chip
                        label={request.status}
                        color={getStatusColor(request.status)}
                        size="small"
                        sx={{ fontWeight: 700 }}
                    />

                    {isMentor && request.status === 'PENDING' && (
                        <Box>
                            <IconButton color="success" onClick={() => onAccept(request.id)}>
                                <CheckCircleIcon />
                            </IconButton>
                            <IconButton color="error" onClick={() => onReject(request.id)}>
                                <CancelIcon />
                            </IconButton>
                        </Box>
                    )}
                </Box>
            </CardContent>
        </Card>
    );
};

export default RequestCard;
