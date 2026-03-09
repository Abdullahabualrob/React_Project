import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import RoomIcon from '@mui/icons-material/Room';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
export default function Contact() {
  const Contactarr=[
{'name':'Address', 'des':'A108 Adam Street, New York, NY 535022', 'icon':<RoomIcon/>},
{'name':'Call Us', 'des':'+1 5589 55488 55', 'icon':<PhoneIcon/>},
{'name':'Email Us', 'des':'info@example.com', 'icon':<EmailIcon/>},
];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff', color: '#111827', py: 6, px: { xs: 3, md: 6 } }}>
  
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Contact</Typography>
      <Box sx={{ width: 60, height: 4, bgcolor: '#2563eb', borderRadius: 1, mb: 3 }} />

      <Typography sx={{ mb: 3, lineHeight: 1.7 }}>
      Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit
      </Typography>
      <br></br>
      <Box sx={{display:'flex', justifyContent:'space-between', gap:4}}                >
      <Card  sx={{ flex: 2 }}>
      
      <CardContent >

<Box sx={{ display:'flex', flexDirection:'column', alignItems:'center', 
         justifyContent:'space-around', alignItems:'flex-start' } }>


  {Contactarr.map((t,index) =>(
 <Box sx={{ display:'flex',  alignItems:'center', 
  justifyContent:'space-between', gap:3 }} key={index}>
      <Box sx={{
width: 45,
height: 45,
borderRadius: '50%',
bgcolor: 'rgba(147, 197, 253, 0.15)',
boxShadow: '0 0 15px rgba(147, 197, 253, 0.4)',
display: 'flex',
alignItems: 'center',
justifyContent: 'center',
color: '#7dd3fc',
}}> {t.icon}   </Box>

<Box> 
<Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{t.name}</Typography>

      <Typography sx={{ mb: 3, lineHeight: 1.3 }}>
      {t.des}
      </Typography>
      </Box>
    
</Box>

  ))}

</Box>
<Box sx={{ width: '100%', height: 300, borderRadius: 2, overflow: 'hidden' }}>
  <iframe
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878428698!3d40.71278937933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a22a3bda30d%3A0xb89d1fe6bc499443!2sDowntown%20Conference%20Center!5e0!3m2!1sen!2sus!4v1617001234567!5m2!1sen!2sus"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    title="map"
  />
</Box>

      </CardContent>
  
    </Card>

    <Card sx={{ flex: 3 }} >
      <CardContent>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 6 , justifyContent:'space-around'}}>

      
          <Box sx={{ display: "flex", gap: 2 }}>
            <TextField
              label="Your Name"
              variant="outlined"
              fullWidth
            />

            <TextField
              label="Your Email"
              variant="outlined"
              fullWidth
            />
          </Box>

       
          <TextField
            label="Subject"
            variant="outlined"
            fullWidth
          />

          <TextField
            label="Message"
            multiline
            rows={6}
            fullWidth
          />

          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#38bdf8",
                borderRadius: "25px",
                px: 4,
                py: 1,
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#0ea5e9"
                }
              }}
            >
              Send Message
            </Button>
          </Box>

        </Box>

      </CardContent>
    </Card>
























      </Box>
    </Box>
  );
}
