import { Box, Typography, Grid2 as Grid, Card, CardContent, CardMedia, CardActions, Button, Chip, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import { GitHub, OpenInNew } from '@mui/icons-material';

const projects = [
  {
    title: 'TripShare',
    description: 'A full-stack travel collaboration platform for expense sharing and group trip management. Features Google Auth, Expense Calculation, and real-time location sharing.',
    tech: ['React', 'TypeScript', '.NET Web API', 'SQL Server'],
    github: 'https://github.com',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Authentication System',
    description: 'Production-ready authentication backend with Email + OTP, Google OAuth, JWT with Refresh Tokens, and secure password hashing with BCrypt.',
    tech: ['.NET Core', 'EF Core', 'SQL Server', 'MailKit'],
    github: 'https://github.com',
    demo: '#',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80'
  }
];

export const Projects = () => {
  return (
    <Box sx={{ py: 10 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Typography variant="h2" align="center" sx={{ mb: 2 }}>
          Featured Projects
        </Typography>
        <Box sx={{ width: 60, height: 4, bgcolor: 'primary.main', mx: 'auto', mb: 8, borderRadius: 2 }} />

        <Grid container spacing={4}>
          {projects.map((project, idx) => (
            <Grid size={{ xs: 12, md: 6 }} key={project.title}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    borderRadius: 4,
                    overflow: 'hidden',
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: '0.3s',
                    '&:hover': {
                      transform: 'translateY(-10px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                      '& .MuiCardMedia-root': {
                        transform: 'scale(1.1)',
                      }
                    }
                  }}
                >
                  <Box sx={{ overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      height="240"
                      image={project.image}
                      alt={project.title}
                      sx={{ transition: '0.5s' }}
                    />
                  </Box>
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Typography gutterBottom variant="h5" component="h2" sx={{ fontWeight: 700 }}>
                      {project.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {project.description}
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
                      {project.tech.map((t) => (
                        <Chip key={t} label={t} size="small" variant="outlined" sx={{ borderRadius: 1 }} />
                      ))}
                    </Stack>
                  </CardContent>
                  <CardActions sx={{ p: 3, pt: 0 }}>
                    <Button 
                      size="small" 
                      startIcon={<GitHub />} 
                      href={project.github}
                      sx={{ mr: 1 }}
                    >
                      Code
                    </Button>
                    <Button 
                      size="small" 
                      variant="contained" 
                      startIcon={<OpenInNew />} 
                      href={project.demo}
                    >
                      Demo
                    </Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Box>
  );
};
