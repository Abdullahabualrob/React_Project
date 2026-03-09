import { useState } from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import DescriptionIcon from '@mui/icons-material/Description';
import WorkIcon from '@mui/icons-material/Work';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices';
import ArrowDropDownCircleIcon from '@mui/icons-material/ArrowDropDownCircle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import profileImg from '../assets/profile.jpg';

const drawerWidth = 260;

const menuItems = [
  { label: 'Home', icon: <HomeIcon />, sectionId: 'home' },
  { label: 'About', icon: <PersonIcon />, sectionId: 'about' },
  { label: 'Resume', icon: <DescriptionIcon />, sectionId: 'resume' },
  { label: 'Portfolio', icon: <WorkIcon />, sectionId: 'portfolio' },
  { label: 'Services', icon: <MiscellaneousServicesIcon />, sectionId: 'services' },
  {
    label: 'Dropdown',
    icon: <ArrowDropDownCircleIcon />,
    children: [
      { label: 'Dropdown 1' },
      {
        label: 'Deep Dropdown',
        children: [
          { label: 'Deep Dropdown 1' },
          { label: 'Deep Dropdown 2' },
          { label: 'Deep Dropdown 3' },
        ],
      },
      { label: 'Dropdown 2' },
      { label: 'Dropdown 3' },
    ],
  },
  { label: 'Contact', icon: <EmailIcon />, sectionId: 'contact' },
];

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function PermanentDrawerLeft({ children }) {
  const [activeSection, setActiveSection] = useState('home');
  const [openDropdown, setOpenDropdown] = useState(false);
  const [openDeep, setOpenDeep] = useState(false);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#000' }}>
      <CssBaseline />
      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#020617',
            color: '#fff',
            borderRight: 'none',
            paddingY: 3,
            paddingX: 2,
            height: '100vh',
          },
        }}
      >
      
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, mb: 4 }}>
          <Box component="img" src={profileImg} alt="Profile"
            sx={{ width: 90, height: 90, borderRadius: '50%', objectFit: 'cover', border: '3px solid #1d4ed8' }}
          />
          <Typography variant="h6" sx={{ fontWeight: 600, fontSize: 18, mt: 1 }}>Alex Smith</Typography>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            {[<XIcon />, <FacebookIcon />, <InstagramIcon />, <LinkedInIcon />].map((icon, i) => (
              <IconButton key={i} size="small"
                sx={{ bgcolor: '#020617', color: '#9ca3af', '&:hover': { bgcolor: '#111827', color: '#fff' } }}>
                {icon}
              </IconButton>
            ))}
          </Box>
        </Box>

        <List sx={{ p: 0 }}>
          {menuItems.map((item) => {
            const isActive = activeSection === item.sectionId;
            return (
              <ListItem key={item.label} disablePadding sx={{ mb: 0.5, flexDirection: 'column' }}>
                <ListItemButton
                  onClick={() => {
                    if (item.children) {
                      setOpenDropdown(!openDropdown);
                      setOpenDeep(false);
                    } else {
                      setActiveSection(item.sectionId);
                      scrollToSection(item.sectionId);
                    }
                  }}
                  sx={{
                    width: '100%',
                    borderRadius: 2,
                    px: 2,
                    py: 0.8,
                    color: isActive ? '#fff' : '#9ca3af',
                    backgroundColor: isActive ? '#1d4ed8' : 'transparent',
                    '&:hover': { backgroundColor: isActive ? '#2563eb' : '#111827', color: '#fff' },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, width: '100%' }}>
                    <Box sx={{ color: 'inherit' }}>{item.icon}</Box>
                    <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14 }} />
                    {item.children && (
                      <ExpandMoreIcon fontSize="small"
                        sx={{ transform: openDropdown ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }}
                      />
                    )}
                  </Box>
                </ListItemButton>

              
                {item.children && openDropdown && (
                  <Box sx={{ width: '100%', pl: 2 }}>
                    {item.children.map((child, j) => (
                      <Box key={j}>

                       
                        <ListItemButton
                          onClick={() => child.children && setOpenDeep(!openDeep)}
                          sx={{ borderRadius: 2, py: 0.5, color: '#9ca3af', '&:hover': { bgcolor: '#111827', color: '#fff' } }}
                        >
                          <ListItemText primary={child.label} primaryTypographyProps={{ fontSize: 13 }} />
                          {child.children && (
                            <ExpandMoreIcon fontSize="small"
                              sx={{ transform: openDeep ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }}
                            />
                          )}
                        </ListItemButton>

                      
                        {child.children && openDeep && (
                          <Box sx={{ pl: 2 }}>
                            {child.children.map((deep, k) => (
                              <ListItemButton key={k}
                                sx={{ borderRadius: 2, py: 0.5, color: '#9ca3af', '&:hover': { bgcolor: '#111827', color: '#fff' } }}
                              >
                                <ListItemText primary={deep.label} primaryTypographyProps={{ fontSize: 12 }} />
                              </ListItemButton>
                            ))}
                          </Box>
                        )}

                      </Box>
                    ))}
                  </Box>
                )}

              </ListItem>
            );
          })}
        </List>
      </Drawer>

    
      <Box component="main" sx={{ flexGrow: 1, minHeight: '100vh', overflow: 'auto' }}>
        {children}
      </Box>
    </Box>
  );
}