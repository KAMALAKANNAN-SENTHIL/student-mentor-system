import { Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

const GlassCard = styled(Paper)(({ theme }) => ({
    background: 'rgba(30, 30, 30, 0.6)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    borderRadius: 16,
    padding: theme.spacing(3),
    color: theme.palette.text.primary,
}));

export default GlassCard;
