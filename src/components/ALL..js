import Box from "@mui/material/Box";

const imgStyle = {
  width: '30%',
  height: 200,
  objectFit: 'cover',
  borderRadius: 8
};

const appImages = [
  { src: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "App 1" },
  { src: "https://images.pexels.com/photos/3888151/pexels-photo-3888151.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "App 2" },
  { src: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "App 3" },
];

const productImages = [
  { src: "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Product 1" },
  { src: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Product 2" },
  { src: "https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Product 3" },
];

const brandingImages = [
  { src: "https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Branding 1" },
  { src: "https://images.pexels.com/photos/4202325/pexels-photo-4202325.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Branding 2" },
  { src: "https://images.pexels.com/photos/5632399/pexels-photo-5632399.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Branding 3" },
];

const bookImages = [
  { src: "https://images.pexels.com/photos/1765033/pexels-photo-1765033.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Book 1" },
  { src: "https://images.pexels.com/photos/694740/pexels-photo-694740.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Book 2" },
  { src: "https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Book 3" },
];

export const allImages = [
  ...appImages,
  ...productImages,
  ...brandingImages,
  ...bookImages,
];

export default function ALL() {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 2, mt: 3 }}>
      {allImages.map((img, i) => (
        <img key={i} src={img.src} alt={img.alt} style={imgStyle} />
      ))}
    </Box>
  );
}