import Box from "@mui/material/Box";

const imgStyle = {
  width: '30%',
  height: 200,
  objectFit: 'cover',
  borderRadius: 8
};

export default function PRODUCT() {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, mt: 3 }}>
      <img 
        src="https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600"
        alt="Apple Watch Red" 
        style={imgStyle} 
      />
      <img 
        src="https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600" 
        alt="Camera flat lay" 
        style={imgStyle} 
      />
      <img 
        src="https://images.pexels.com/photos/1123262/pexels-photo-1123262.jpeg?auto=compress&cs=tinysrgb&w=600" 
        alt="Yellow lamp" 
        style={imgStyle} 
      />
    </Box>
  );
}


