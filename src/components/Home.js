import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import heroImg from '../assets/hero-bg.jpg'
export default function  Home() {
  return (
    <Box
    component="main"
    sx={{
      flexGrow: 1,
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      backgroundImage: `url(${heroImg})`,
      backgroundRepeat: 'no-repeat',
        // الصورة على اليمين
      backgroundSize: 'contain',            // حجم مناسب بدون قصّ كثير
      display: 'flex',
      alignItems: 'center',
      px: 10,
      backgroundSize: 'cover',   // الصورة تغطي كل المساحة
      backgroundPosition: 'center',
    }}
  >
    <Box
      sx={{
        borderRadius: 2,
        p: 4,
        color: '#fff',
        maxWidth: '28rem',
      }}
    >
      <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
        Alex Smith
      </Typography>
      <Typography variant="h5">I'm Photographer</Typography>
    </Box>
  </Box>
  );
}
