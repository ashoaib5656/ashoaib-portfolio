import { Box, Typography, Grid2 as Grid, Paper, useTheme } from '@mui/material';
import { motion } from 'framer-motion';
import { Code, Storage, Speed, Security } from '@mui/icons-material';

const AboutCard = ({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) => (
  <Paper
    sx={{
      p: 3,
      height: '100%',
      transition: 'transform 0.3s ease',
      '&:hover': {
        transform: 'translateY(-8px)',
        borderColor: 'primary.main',
        boxShadow: (theme) => `0 10px 30px ${theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.1)'}`,
      },
      border: '1px solid',
      borderColor: 'divider',
      bgcolor: 'background.paper',
    }}
  >
    <Box sx={{ color: 'primary.main', mb: 2 }}>{icon}</Box>
    <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>{title}</Typography>
    <Typography variant="body2" color="text.secondary">{text}</Typography>
  </Paper>
);

export const About = () => {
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
          About Me
        </Typography>
        <Box sx={{ width: 60, height: 4, bgcolor: 'primary.main', mx: 'auto', mb: 6, borderRadius: 2 }} />

        <Grid container spacing={6} alignItems="center">
          <Grid size={{ xs: 12, lg: 6 }}>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
              Specializing in <span style={{ color: theme.palette.primary.main }}>Full Stack</span> Development
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph sx={{ fontSize: '1.1rem' }}>
              I am a dedicated software engineer with a strong focus on building robust and scalable web applications. 
              My expertise lies in combining the power of <b>ASP.NET Core</b> for high-performance backends with 
              modern <b>React + TypeScript</b> for intuitive and dynamic frontends.
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph sx={{ fontSize: '1.1rem' }}>
              I believe in clean architecture, performance optimization, and writing maintainable, production-ready code. 
              Whether it's designing secure REST APIs, implementing complex authentication systems, or building 
              responsive user interfaces, I strive for excellence in every layer of the stack.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <AboutCard 
                  icon={<Code fontSize="large" />} 
                  title="Frontend" 
                  text="Crafting responsive and interactive UIs using React, TypeScript, and modern styling libraries." 
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <AboutCard 
                  icon={<Storage fontSize="large" />} 
                  title="Backend" 
                  text="Architecting scalable APIs with ASP.NET Core, focusing on REST principles and Clean Architecture." 
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <AboutCard 
                  icon={<Security fontSize="large" />} 
                  title="Authentication" 
                  text="Implementing secure Auth systems using JWT, OAuth, and multi-factor authentication." 
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <AboutCard 
                  icon={<Speed fontSize="large" />} 
                  title="Optimization" 
                  text="Focusing on performance, SEO, and accessibility to deliver high-quality web experiences." 
                />
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </motion.div>
    </Box>
  );
};
