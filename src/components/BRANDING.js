import Box from "@mui/material/Box";
const imgStyle = {
    width: '30%',
    height: 200,
    objectFit: 'cover',
    borderRadius: 8
  };
  
  export default function BRANDING() {
    return (
      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, mt: 3 }}>
        <img 
          src="https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=600" 
          alt="Branding 1" 
          style={imgStyle} 
        />
        <img 
          src="https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=600" 
          alt="Branding 2" 
          style={imgStyle} 
        />
        <img 
          src="https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=600" 
          alt="Branding 3" 
          style={imgStyle} 
        />
      </Box>
    );
  }