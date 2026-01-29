import { Button } from '@mui/material';
import { styled } from '@mui/material/styles';

const GradientButton = styled(Button)(({ theme }) => ({
    background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
    border: 0,
    borderRadius: 12,
    boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
    color: 'white',
    height: 48,
    padding: '0 30px',
    transition: 'transform 0.2s',
    '&:hover': {
        transform: 'scale(1.02)',
        background: 'linear-gradient(45deg, #FE6B8B 50%, #FF8E53 90%)',
    },
}));

export default GradientButton;
