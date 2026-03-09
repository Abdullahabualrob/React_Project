import Box from "@mui/material/Box";

const imgStyle = {
  width: '30%',
  height: 200,
  objectFit: 'cover',
  borderRadius: 8
};

export default function APP() {
  return (
    <Box sx={{ display: "flex", justifyContent: 'space-between', gap: 2, mt: 3 }}>
      <img 
        src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600" 
        alt="App 1" 
        style={imgStyle} 
      />
      <img 
        src="https://images.pexels.com/photos/3888151/pexels-photo-3888151.jpeg?auto=compress&cs=tinysrgb&w=600" 
        alt="App 2" 
        style={imgStyle} 
      />
      <img 
        src="https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=600" 
        alt="App 3" 
        style={imgStyle} 
      />
    </Box>
  );
}