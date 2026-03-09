import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ALL from './ALL.';
import App from './APP';
import PRODUCT from './PRODUCT';
import BRANDING from './BRANDING';
import Books from './BOOKS';
export default function Portfolio() {
  return (
    <BrowserRouter>
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff', color: '#111827', py: 6, px: { xs: 3, md: 6 } }}>
   
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Portfolio
      </Typography>
      <Box sx={{ width: 60, height: 4, bgcolor: '#2563eb', borderRadius: 1, mb: 3 }} />
      <Typography  sx={{ mb: 3, lineHeight: 1.7 }}> Magnam dolores commodi suscipit. Necessitatibus eius consequatur ex aliquid fuga
         eum quidem. Sit sint consectetur velit. Quisquam quos quisquam cupiditate. Et nemo qui impedit suscipit alias ea. Quia fugiat 
        sit in iste officiis commodi quidem hic quas.</Typography>

<Box sx={{display:'flex', justifyContent:'center',gap:3}}>         
<Link  to="/"  style={{color:'blue', textDecoration: 'none'}}    > ALL</Link>
<Link   to="/app"  style={{color:'blue', textDecoration: 'none'}}    > APP</Link>
<Link    to="/pRODUCT" style={{color:'blue', textDecoration: 'none'}}   > PRODUCT</Link>
<Link   to="/bRANDING"  style={{color:'blue', textDecoration: 'none'}}    > BRANDING</Link>
<Link     to="/books"  style={{color:'blue', textDecoration: 'none'}}  > BOOKS</Link>

</Box>

      <Routes>
        <Route path="/" element={<ALL/>} />
        <Route path="/app" element={<App/>} />
        <Route path="/pRODUCT" element={<PRODUCT/>} />
        <Route path="/bRANDING" element={<BRANDING/>} />
        <Route path="/books" element={<Books/>} />
      </Routes>
  






    </Box>
    </BrowserRouter>



   
  );
}
