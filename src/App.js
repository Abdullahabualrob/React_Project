import React from 'react';
import Box from '@mui/material/Box';
import './App.css';
import PermanentDrawerLeft from './components/PermanentDrawer';
import Home from './components/Home';
import About from './components/About';
import Resume from './components/Resume';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Contact from './components/Contact';



function App() {
  return (
    <div className="App" style={{ overflowX: 'hidden' }}>
      <PermanentDrawerLeft>
        <Box id="home" component="section" sx={{ minHeight: '100vh' }}>
          <Home />
        </Box>
        <Box id="about" component="section" sx={{ minHeight: '100vh' }}>
          <About />
        </Box>
        <Box id="resume" component="section" sx={{ minHeight: '100vh' }}>
          <Resume />
        </Box>
        <Box id="portfolio" component="section" sx={{ minHeight: '100vh' }}>
          <Portfolio />
        </Box>
        <Box id="services" component="section" sx={{ minHeight: '100vh' }}>
          <Services />
        </Box>
        <Box id="contact" component="section" sx={{ minHeight: '100vh' }}>
          <Contact />
        </Box>
      </PermanentDrawerLeft>
    </div>
  );
}

export default App;
