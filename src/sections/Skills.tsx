import { Box, Typography, Grid2 as Grid, Paper, Chip, useTheme } from '@mui/material';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Backend',
    skills: ['ASP.NET Core', 'C#', 'Web API', 'EF Core', 'Auth & JWT', 'REST APIs']
  },
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'Material UI', 'JavaScript', 'HTML5', 'CSS3']
  },
  {
    title: 'Database',
    skills: ['SQL Server', 'MySQL', 'Redis']
  },
  {
    title: 'Tools & DevOps',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Visual Studio', 'VS Code']
  }
];

export const Skills = () => {
  const theme = useTheme();

  return (
    <Box sx={{ py: 10 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Typography variant="h2" align="center" sx={{ mb: 2 }}>
          Skills & Technologies
        </Typography>
        <Box sx={{ width: 60, height: 4, bgcolor: 'primary.main', mx: 'auto', mb: 8, borderRadius: 2 }} />

        <Grid container spacing={4}>
          {skillCategories.map((category, idx) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={category.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    height: '100%',
                    borderRadius: 4,
                    bgcolor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography variant="h6" sx={{ mb: 3, fontWeight: 700, color: 'primary.main' }}>
                    {category.title}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {category.skills.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        variant="outlined"
                        sx={{
                          borderRadius: 2,
                          fontWeight: 500,
                          '&:hover': {
                            bgcolor: 'primary.main',
                            color: '#fff',
                            borderColor: 'primary.main',
                          }
                        }}
                      />
                    ))}
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Box>
  );
};
