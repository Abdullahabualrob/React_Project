import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import WorkIcon from '@mui/icons-material/Work';
import DescriptionIcon from '@mui/icons-material/Description'; 
import BarChartIcon from '@mui/icons-material/BarChart';   
import EventNoteIcon from '@mui/icons-material/EventNote'; 
import FlareIcon from '@mui/icons-material/Flare';        
import DateRangeIcon from '@mui/icons-material/DateRange'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useState } from 'react';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';

export default function Services() {
  const Servicesarr=[
{ "title":"Lorem Ipsum",
  "des":"Voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident",
"icon": <WorkIcon />
},
{ "title":"Dolor Sitema",
  "des":"Minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat tarad limino ata",
  "icon":<DescriptionIcon/>

},{ "title":"Sed ut perspiciatis",
  "des":"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur",
  "icon":<BarChartIcon />

},{ "title":"Magni Dolores",
  "des":"Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum",
  "icon":<EventNoteIcon/>

},{ "title":"Nemo Enim",
  "des":"At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque",
  "icon":<FlareIcon/>

},{ "title":"Eiusmod Tempor",
  "des":"Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi",
  "icon":<DateRangeIcon/>

},];
const testimonials = [
  {
    name: 'Saul Goodman',
    role: 'Ceo & Founder',
     img: "https://randomuser.me/api/portraits/men/1.jpg",
    text: 'Proin iaculis purus consequat sem cure digni ssim donec porttitora entum suscipit rhoncus. Accusantium quam, ultricies eget id, aliquam eget nibh et. Maecen aliquam, risus at semper.',
  },
  {
    name: 'Sara Wilsson',
    role: 'Designer',
    img: "https://randomuser.me/api/portraits/men/2.jpg",
    text: 'Export tempor illum tamen malis malis eram quae irure esse labore quem cillum quid malis quorum velit fore eram velit sunt aliqua noster fugiat irure amet legam anim culpa.',
  },
  {
    name: 'John Larson',
    role: 'Entrepreneur',
    img: "https://randomuser.me/api/portraits/men/3.jpg",
    text: 'Quis quorum aliqua sint quem legam fore sunt eram irure aliqua veniam tempor noster veniam sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.',
  },
  {
    name: 'Matt Brandon',
    role: 'Freelancer',
    img: "https://randomuser.me/api/portraits/men/4.jpg",
    text: 'Fugiat enim eram quae cillum dolore dolor amet nulla culpa multos export minim fugiat minim velit minim dolor enim duis veniam ipsum anim magna sunt elit fore.',
  },
  {
    name: 'Jena Karlis',
    role: 'Store Owner',
    img: "https://randomuser.me/api/portraits/men/5.jpg",
    text: 'Quis quorum aliqua sint quem legam fore sunt eram irure aliqua veniam tempor noster veniam sunt culpa nulla illum cillum fugiat legam esse veniam culpa fore nisi cillum quid.',
  },
];
const [activeIndex, setActiveIndex] = useState(0);
const visibleTestimonials = [
  testimonials[activeIndex % testimonials.length],
  testimonials[(activeIndex + 1) % testimonials.length],
  testimonials[(activeIndex + 2) % testimonials.length],
];
  return (
    <div> 
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff', color: '#111827', py: 6, px: { xs: 3, md: 6 },  marginBottom:0         }}         >
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
        Services
      </Typography>
      <Box sx={{ width: 60, height: 4, bgcolor: '#2563eb', borderRadius: 1, mb: 3 }} />
      <Typography>Magnam dolores commodi suscipit. Necessitatibus eius consequatur ex aliquid fuga eum quidem. 
        Sit sint consectetur velit. Quisquam quos quisquam cupiditate. Et nemo qui impedit suscipit alias ea.
         Quia fugiat sit in iste officiis commodi quidem hic quas.</Typography>

<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 5 , marginTop:10}}> 
{Servicesarr.map((task,index) =>{
return <Box  key={index}  sx={{ display: 'flex', gap: 2, width: '30%' }}>
<Box sx={{
  width: 100,
  height: 50,
  borderRadius: '50%',
  bgcolor: '#2563eb',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
}}>

{task.icon}

</Box>
<Box sx={{ display: 'flex', flexDirection: 'column' }}> 
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{task.title}</Typography>
          <Typography sx={{ lineHeight: 1.7, color: '#6b7280', fontSize: 14 }}>{task.des}</Typography>
        </Box>



</Box>
}
)}


</Box>



    </Box>


<Box sx={{ minHeight: '100vh', bgcolor: '#f3f5f7', color: '#111827', py: 6, px: { xs: 3, md: 6 } ,  marginTop:0           }}         >
<Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
Testimonials
</Typography>
<Box sx={{ width: 60, height: 4, bgcolor: '#2563eb', borderRadius: 1, mb: 3 }} />
<Typography>Necessitatibus eius consequatur ex aliquid fuga eum quidem sint consectetur velit</Typography>
<br></br>
<br></br>
<Box sx={{ display: 'flex', justifyContent:'space-between' , gap:10}}>
{visibleTestimonials.map((task,index) =>{
return <Box  key={index}  sx={{ display: 'flex', gap: 2, flexDirection:'column',justifyContent:'space-between' , alignItems:'center'
 }}>

<Card sx={{ minWidth: 275 }}>
      <CardContent>
        <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}> 
        <FormatQuoteIcon sx={{ 
    color: '#06b6d4', 
    fontSize: 40, 
    verticalAlign: 'middle', 
    mr: 0.5 ,
    transform: 'scale(-1)' 
  }} />
          {task.text}
          <FormatQuoteIcon sx={{ 
    color: '#06b6d4', 
    fontSize: 40, 
    verticalAlign: 'middle', 
    mr: 0.5 ,
     
  }} />
        </Typography>
      </CardContent>
    </Card>


<img
  style={{
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    objectFit: "cover"
  }}
  src={task.img}
  alt="profile"
/>


<Box sx={{ display: 'flex', flexDirection: 'column', alignItems:'center' }}> 
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{task.name}</Typography>
          <Typography sx={{ lineHeight: 1.7, color: '#6b7280', fontSize: 14 }}>{task.role}</Typography>
        </Box>



</Box>
}
)}



</Box>
<Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 4 }}>
          {testimonials.map((_, i) => (
            <Box
              key={i}
              onClick={() => setActiveIndex(i)}
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                bgcolor: i === activeIndex ? '#2563eb' : 'transparent',
                border: '2px solid #2563eb',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
            />
          ))}
        </Box>

   </Box>
   </div>
  );
}
