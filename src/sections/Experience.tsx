import { Box, Typography, Paper, useTheme, useMediaQuery } from '@mui/material';
import { Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineDot } from '@mui/lab';
import { motion } from 'framer-motion';
import { School, Code, Assessment } from '@mui/icons-material';

const experienceData = [
  {
    year: '2024 - Present',
    title: 'Full Stack Development Journey',
    organization: 'Self-Paced Learning & Real Projects',
    description: 'Deep diving into ASP.NET Core and React ecosystems. Building scalable backends and modern frontends.',
    icon: <Code />,
  },
  {
    year: '2023 - 2024',
    title: 'Backend Systems & Architecture',
    organization: 'Advanced Learning Phase',
    description: 'Focused on Clean Architecture, REST API Design, and Authentication systems using JWT and OAuth.',
    icon: <Assessment />,
  },
  {
    year: '2022 - 2023',
    title: 'Web Technologies Foundation',
    organization: 'Education',
    description: 'Mastered JavaScript, C#, and SQL fundamentals. Started building simple CRUD applications.',
    icon: <School />,
  }
];

export const Experience = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box sx={{ py: 10 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Typography variant="h2" align="center" sx={{ mb: 2 }}>
          Experience & Learning
        </Typography>
        <Box sx={{ width: 60, height: 4, bgcolor: 'primary.main', mx: 'auto', mb: 8, borderRadius: 2 }} />

        {isMobile ? (
          <Box>
            {experienceData.map((exp, idx) => (
              <Paper 
                key={idx} 
                elevation={0} 
                sx={{ p: 3, mb: 3, border: '1px solid', borderColor: 'divider', borderRadius: 4 }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Box sx={{ color: 'primary.main' }}>{exp.icon}</Box>
                  <Typography variant="h6" color="primary" sx={{ fontWeight: 700 }}>{exp.title}</Typography>
                </Box>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>{exp.organization} | {exp.year}</Typography>
                <Typography variant="body2">{exp.description}</Typography>
              </Paper>
            ))}
          </Box>
        ) : (
          <Timeline position="alternate">
            {experienceData.map((exp, idx) => (
              <TimelineItem key={idx}>
                <Box sx={{ display: 'flex', width: '100%', mb: 4 }}>
                  {/* Left Side */}
                  <Box sx={{ flex: 1, textAlign: idx % 2 === 0 ? 'right' : 'left', pr: idx % 2 === 0 ? 4 : 0, pl: idx % 2 === 0 ? 0 : 4, mt: 2 }}>
                    {idx % 2 === 0 ? (
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                      >
                        <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>{exp.title}</Typography>
                          <Typography variant="subtitle1" color="primary">{exp.organization}</Typography>
                          <Typography variant="body2">{exp.description}</Typography>
                        </Paper>
                      </motion.div>
                    ) : (
                      <Typography variant="body2" color="text.secondary">{exp.year}</Typography>
                    )}
                  </Box>

                  {/* Separator */}
                  <TimelineSeparator sx={{ mt: 2 }}>
                    <TimelineConnector />
                    <TimelineDot color="primary" variant="outlined">
                      {exp.icon}
                    </TimelineDot>
                    <TimelineConnector />
                  </TimelineSeparator>

                  {/* Right Side */}
                  <Box sx={{ flex: 1, textAlign: idx % 2 === 0 ? 'left' : 'right', pr: idx % 2 === 0 ? 0 : 4, pl: idx % 2 === 0 ? 4 : 0, mt: 2 }}>
                    {idx % 2 === 0 ? (
                      <Typography variant="body2" color="text.secondary">{exp.year}</Typography>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                      >
                        <Paper elevation={0} sx={{ p: 3, border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
                          <Typography variant="h6" sx={{ fontWeight: 700 }}>{exp.title}</Typography>
                          <Typography variant="subtitle1" color="primary">{exp.organization}</Typography>
                          <Typography variant="body2">{exp.description}</Typography>
                        </Paper>
                      </motion.div>
                    )}
                  </Box>
                </Box>
              </TimelineItem>
            ))}
          </Timeline>
        )}
      </motion.div>
    </Box>
  );
};
