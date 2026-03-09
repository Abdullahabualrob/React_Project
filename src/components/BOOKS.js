import Box from "@mui/material/Box";

const imgStyle = {
  width: "30%",
  height: 200,
  objectFit: "cover",
  borderRadius: 8
};

const bookImages = [
  { src: "https://images.pexels.com/photos/1765033/pexels-photo-1765033.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Book 1" },
  { src: "https://images.pexels.com/photos/694740/pexels-photo-694740.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Book 2" },
  { src: "https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=600", alt: "Book 3" },
];

export default function BOOKS() {
  return (
    <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
      {bookImages.map((book, index) => (
        <img
          key={index}
          src={book.src}
          alt={book.alt}
          style={imgStyle}
        />
      ))}
    </Box>
  );
}