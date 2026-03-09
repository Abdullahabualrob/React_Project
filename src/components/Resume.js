import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
const education = [
  {
    title: 'MASTER OF FINE ARTS & GRAPHIC DESIGN',
    period: '2015 - 2016',
    school: 'Rochester Institute of Technology, Rochester, NY',
    desc: 'Qui deserunt veniam. Et sed aliquam labore tempore sed quisquam iusto autem sit. Ea vero voluptatum qui ut dignissimos deleniti nerada porti sand markend',
  },
  {
    title: 'BACHELOR OF FINE ARTS & GRAPHIC DESIGN',
    period: '2010 - 2014',
    school: 'Rochester Institute of Technology, Rochester, NY',
    desc: 'Quia nobis sequi est occaecati aut. Repudiandae et iusto quae reiciendis et quis Eius vel ratione eius unde vitae renum voluptates asperiores voluptatem Earum molestiae consequatur neque etion sader mart dila',
  },
];

const experiences = [
  {
    title: 'SENIOR GRAPHIC DESIGN SPECIALIST',
    period: '2019 - Present',
    company: 'Experion, New York, NY',
    points: [
      'Lead in the design, development, and implementation of the graphic, layout, and production communication materials',
      'Delegate tasks to the 7 members of the design team and provide counsel on all aspects of the project',
      'Supervise the assessment of all graphic materials in order to ensure quality and accuracy of the design',
      'Oversee the efficient use of production project budgets ranging from $2,000 - $25,000',
    ],
  },
  {
    title: 'GRAPHIC DESIGN SPECIALIST',
    period: '2017 - 2018',
    company: 'Stepping Stone Advertising, New York, NY',
    points: [
      'Developed numerous marketing programs (logos, brochures, infographics, presentations, and advertisements).',
      'Managed up to 5 projects or tasks at a given time while under pressure',
      'Recommended and consulted with clients on the most appropriate graphic design',
      'Created 4+ design presentations and proposals a month for clients and account managers',
    ],
  },
];

export default function Resume() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#fff', color: '#111827', py: 6, px: { xs: 3, md: 6 } }}>
      <Box sx={{ maxWidth: 1100, mx: 'auto' }}>

        <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>Resume</Typography>
        <Box sx={{ width: 60, height: 4, bgcolor: '#2563eb', borderRadius: 1, mb: 3 }} />
        <Typography sx={{ mb: 4, lineHeight: 1.7,  }}>
          Magnam dolores commodi suscipit. Necessitatibus eius consequatur ex aliquid fuga eum quidem.
          Sit sint consectetur velit. Quisquam quos quisquam cupiditate. Et nemo qui impedit suscipit
          alias ea. Quia fugiat sit in iste officiis commodi quidem hic quas.
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 6 }}>

          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>Summary</Typography>
            

       
            <Timeline
    position="right"
    sx={{
      p: 0,
      m: 0,
      '& .MuiTimelineItem-root::before': {
        flex: 0,
        padding: 0,
      },
    }}
  >
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot variant="outlined" color="primary" sx={{ m: 0 }} />
                  <TimelineConnector sx={{ bgcolor: '#2563eb' }} />
                </TimelineSeparator>
                <TimelineContent sx={{ pb: 3 }}>
                  <Typography sx={{ fontWeight: 700, fontSize: 14, mb: 0.5 }}>BRANDON JOHNSON</Typography>
                  <Typography sx={{ fontSize: 13, color: '#6b7280', mb: 1, lineHeight: 1.7, fontStyle: 'italic' }}>
                    Innovative and deadline-driven Graphic Designer with 3+ years of experience designing
                    and developing user-centered digital/print marketing material from initial concept to
                    final, polished deliverable.
                  </Typography>
                  <ul style={{ margin: 0, paddingLeft: 20 ,listStyleType: 'disc' }}>
                    {['Portland par 127, Orlando, FL', '(123) 456-7891', 'alice.barkley@example.com'].map((item, i) => (
                      <li key={i}>
                        <Typography sx={{ fontSize: 13, color: '#374151' }}>{item}</Typography>
                      </li>
                    ))}
                  </ul>
                </TimelineContent>
              </TimelineItem>
            </Timeline>

            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, mt: 2 }}>Education</Typography>
            

            <Timeline
    position="right"
    sx={{
      p: 0,
      m: 0,
      '& .MuiTimelineItem-root::before': {
        flex: 0,
        padding: 0,
      },
    }} >
              {education.map((edu, i) => (
                <TimelineItem key={i}>
                  <TimelineSeparator>
                    <TimelineDot variant="outlined" color="primary" sx={{ m: 0 }} />
                    <TimelineConnector sx={{ bgcolor: '#2563eb' }} />
                  </TimelineSeparator>
                  <TimelineContent sx={{ pb: 3 }}>
                    <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{edu.title}</Typography>
                    <Typography sx={{ fontWeight: 700, fontSize: 13, mb: 0.5 }}>{edu.period}</Typography>
                    <Typography sx={{ fontStyle: 'italic', fontSize: 13, color: '#6b7280', mb: 1 }}>{edu.school}</Typography>
                    <Typography sx={{ fontSize: 13, color: '#374151', lineHeight: 1.7 }}>{edu.desc}</Typography>
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>Professional Experience</Typography>
            <Timeline
    position="right"
    sx={{
      p: 0,
      m: 0,
      '& .MuiTimelineItem-root::before': {
        flex: 0,
        padding: 0,
      },
    }}
  >
              {experiences.map((exp, i) => (
                <TimelineItem key={i}>
                  <TimelineSeparator>
                    <TimelineDot variant="outlined" color="primary"  sx={{ m: 0 }}/>
                    <TimelineConnector sx={{ bgcolor: '#2563eb' }} />
                  </TimelineSeparator>
                  <TimelineContent sx={{ pb: 3 }}>
                    <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{exp.title}</Typography>
                    <Typography sx={{ fontWeight: 700, fontSize: 13, mb: 0.5 }}>{exp.period}</Typography>
                    <Typography sx={{ fontStyle: 'italic', fontSize: 13, color: '#6b7280', mb: 1 }}>{exp.company}</Typography>
                    <ul style={{ margin: 0, paddingLeft: 20,listStyleType: 'disc' }}>
                      {exp.points.map((point, j) => (
                        <li key={j}>
                          <Typography sx={{ fontSize: 13, color: '#374151', mb: 0.5 }}>{point}</Typography>
                        </li>
                      ))}
                    </ul>
                  </TimelineContent>
                </TimelineItem>
              ))}
            </Timeline>
          </Box>

        </Box>
      </Box>
    </Box>
  );
}