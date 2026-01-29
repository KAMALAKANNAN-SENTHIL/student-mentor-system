import { Card, CardContent, Typography, Box, Avatar, Chip } from "@mui/material";
import GradientButton from "./GradientButton";

const MentorCard = ({ mentor, onConnect }) => {
    return (
        <Card sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            overflow: 'visible',
            mt: 4
        }}>
            <Box sx={{
                position: 'absolute',
                top: -30,
                left: '50%',
                transform: 'translateX(-50%)',
            }}>
                <Avatar
                    sx={{
                        width: 80,
                        height: 80,
                        border: '4px solid #1A1A2E',
                        background: 'linear-gradient(45deg, #FF2E63, #FF8E53)',
                        fontSize: '2rem',
                        fontWeight: 700
                    }}
                >
                    {mentor.name?.charAt(0).toUpperCase() || 'M'}
                </Avatar>
            </Box>

            <CardContent sx={{ pt: 7, flexGrow: 1, textAlign: 'center' }}>
                <Typography variant="h6" component="div" gutterBottom sx={{ fontWeight: 700 }}>
                    {mentor.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                    {mentor.email}
                </Typography>

                <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
                    <Chip label="Mentor" size="small" color="secondary" variant="outlined" />
                    {mentor.specialization && (
                        <Chip label={mentor.specialization} size="small" color="primary" variant="outlined" />
                    )}
                </Box>

                <Box sx={{ mt: 3 }}>
                    <GradientButton fullWidth onClick={() => onConnect(mentor)}>
                        Connect
                    </GradientButton>
                </Box>
            </CardContent>
        </Card>
    );
};

export default MentorCard;
