import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied';
import DescriptionIcon from '@mui/icons-material/Description';
import HeadsetIcon from '@mui/icons-material/Headset';
import GroupIcon from '@mui/icons-material/Group';
import profileImg from '../assets/profile.jpg';

const details = [
  { label: 'Birthday', value: '1 May 1995' },
  { label: 'Age', value: '30' },
  { label: 'Website', value: 'www.example.com' },
  { label: 'Degree', value: 'Master' },
  { label: 'Phone', value: '+123 456 7890' },
  { label: 'Email', value: 'email@example.com' },
  { label: 'City', value: 'New York, USA' },
  { label: 'Freelance', value: 'Available' },
];

const stats = [
  { icon: <SentimentSatisfiedIcon />, value: '232', label: 'Happy Clients' },
  { icon: <DescriptionIcon />, value: '521', label: 'Projects' },
  { icon: <HeadsetIcon />, value: '1453', label: 'Hours Of Support' },
  { icon: <GroupIcon />, value: '32', label: 'Hard Workers' },
];

export default function About() {
  const leftDetails = details.slice(0, 4);
  const rightDetails = details.slice(4);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff', color: '#111827', py: 6, px: { xs: 3, md: 6 } }}>
      <Box sx={{ maxWidth: 1100, mx: 'auto' }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>About</Typography>
        <Box sx={{ width: 60, height: 4, bgcolor: '#2563eb', borderRadius: 1, mb: 3 }} />

        <Typography sx={{ mb: 3, lineHeight: 1.7 }}>
          Magnam dolores commodi suscipit. Necessitatibus eius consequatur ex aliquid fuga eum quidem. Sit sint consectetur velit.
        </Typography>

        <Box sx={{ 
  display: 'flex', 
  flexDirection: { xs: 'column', md: 'row' }, 
  gap: 4, 
  alignItems: 'flex-start' ,
  justifyContent:'space-between'
}}>
          <Box
            item
            xs={12}
            md={4}
            sx={{
              display: 'flex',
              justifyContent: { xs: 'center', md: 'flex-start' },
              alignItems: 'flex-start',
            }}
          >
            <Box
              sx={{
                width: { xs: '100%', md: 260 },     
                flexShrink: 0,
                position: 'relative',
              }}
            >
              <Box
                component="img"
                src={profileImg}
                alt="profile"
                sx={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: 2,
                  objectFit: 'cover',
                  boxShadow: '0 8px 20px rgba(2,6,23,0.08)',
                  display: 'block',
                }}
              />

            </Box>
          </Box>

          {/* Content column */}
          <Grid item xs={12} md={8} sx={{ pl: { md: 3 } }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1.5, fontSize: 20 }}>
              UI/UX Designer & Web Developer.
            </Typography>

            <Typography sx={{  mb: 3, lineHeight: 1.7 }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </Typography>

            <Grid container>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  {leftDetails.map(({ label, value }) => (
                    <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <ChevronRightIcon sx={{ color: '#94a3b8', fontSize: 20 }} />
                      <Typography sx={{ color: '#2563eb', fontWeight: 600, minWidth: 110 }}>{label}:</Typography>
                      <Typography sx={{ color: '#111827' }}>{value}</Typography>
                    </Box>
                  ))}
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                  {rightDetails.map(({ label, value }) => (
                    <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <ChevronRightIcon sx={{ color: '#94a3b8', fontSize: 20 }} />
                      <Typography sx={{ color: '#2563eb', fontWeight: 600, minWidth: 110 }}>{label}:</Typography>
                      <Typography sx={{ color: '#111827' }}>{value}</Typography>
                    </Box>
                  ))}
                </Box>
              </Grid>
            </Grid>

            <Typography sx={{ mt: 3, lineHeight: 1.7 }}>
            Officiis eligendi itaque labore et dolorum molitia officis optio vero. Quisquam sunt adipisci omnis et ut. Nulla
accusantium dolor incidunt offlicia tempore. Et elus omnis. Cupiditate ut dicta maxime officiis quidem quia. Sed
et consectetur qui quia repellendus itaque neque.
            </Typography>
          </Grid>
        </Box>

        <Divider sx={{ my: 4, borderColor: '#f1f5f9' }} />

        <Grid container spacing={3}  sx={{display: 'flex',justifyContent:'space-around'} }>
          {stats.map(({ icon, value, label }) => (
            <Grid item xs={6} sm={3} key={label} >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  p: 2.5,
                  borderRadius: 2,
                  bgcolor: '#fff',
                  border: '1px solid #eef6ff',
                  boxShadow: '0 6px 20px rgba(2,6,23,0.04)',
                }}
              >
                <Box
                  sx={{
                    width: 56,
                    height: 56,
                    borderRadius: 2,
                    bgcolor: '#f3f7fb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#2563eb',
                    fontSize: 28,
                  }}
                >
                  {icon}
                </Box>

                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: 18 }}>{value}</Typography>
                  <Typography sx={{ fontSize: 13, color: '#6b7280' }}>{label}</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
        <Box sx={{backgroundColor:'#f3f5f7', marginTop:'100px' , display:'flex',
flexDirection:'column', justifyContent:'space-evenly'

         }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Skills</Typography>
        <Box sx={{ width: 60, height: 4, bgcolor: '#2563eb', borderRadius: 1, mb: 3 }} />

        <Typography sx={{  mb: 3, lineHeight: 1.7 }}>
        Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit.
        </Typography>
<Box sx={{ display: 'flex', justifyContent: 'space-between', gap:4 }}> 



  <Box  sx={{ flex: 1 }}> 
        <Box sx={{ mb: 2 }}>

  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5,}}>
    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>HTML</Typography>
    <Typography sx={{ fontSize: 14 }}>100%</Typography>
  </Box>


  <Box sx={{ bgcolor: '#d1d5db', borderRadius: 0, height: 6 }}>
    <Box sx={{
      width: '100%',
      height: '100%',
      bgcolor: '#2563eb',
      borderRadius: 0,
    }} />
  </Box>
</Box>
<Box sx={{ mb: 2 }}>
 
  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>CSS</Typography>
    <Typography sx={{ fontSize: 14 }}>90%</Typography>
  </Box>


  <Box sx={{ bgcolor: '#d1d5db', borderRadius: 0, height: 6 }}>
    <Box sx={{
      width: '95%',
      height: '100%',
      bgcolor: '#2563eb',
      borderRadius: 0,
    }} />
  </Box>
</Box>
<Box sx={{ mb: 2 }}>

  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>JavaScript</Typography>
    <Typography sx={{ fontSize: 14 }}>75%</Typography>
  </Box>

 
  <Box sx={{ bgcolor: '#d1d5db', borderRadius: 0, height: 6 }}>
    <Box sx={{
      width: '85%',
      height: '100%',
      bgcolor: '#2563eb',
      borderRadius: 0,
    }} />
  </Box>
</Box>



</Box>

<Box  sx={{ flex: 1 }}> 
        <Box sx={{ mb: 2 }}>
  
  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>PHP</Typography>
    <Typography sx={{ fontSize: 14 }}>80%</Typography>
  </Box>


  <Box sx={{ bgcolor: '#d1d5db', borderRadius: 0, height: 6 }}>
    <Box sx={{
      width: '90%',
      height: '100%',
      bgcolor: '#2563eb',
      borderRadius: 0,
    }} />
  </Box>
</Box>
<Box sx={{ mb: 2 }}>
 
  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>WORDPRESS/CMS</Typography>
    <Typography sx={{ fontSize: 14 }}>90%</Typography>
  </Box>

 
  <Box sx={{ bgcolor: '#d1d5db', borderRadius: 0, height: 6 }}>
    <Box sx={{
      width: '95%',
      height: '100%',
      bgcolor: '#2563eb',
      borderRadius: 0,
    }} />
  </Box>
</Box>
<Box sx={{ mb: 2 }}>
 
  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
    <Typography sx={{ fontWeight: 600, fontSize: 14 }}>PHOTOSHOP</Typography>
    <Typography sx={{ fontSize: 14 }}>55%</Typography>
  </Box>

  <Box sx={{ bgcolor: '#d1d5db', borderRadius: 0, height: 6 }}>
    <Box sx={{
      width: '60%',
      height: '100%',
      bgcolor: '#2563eb',
      borderRadius: 0,
    }} />
  </Box>
</Box>



</Box>




</Box>

        </Box>
      </Box>
    </Box>
  );
}