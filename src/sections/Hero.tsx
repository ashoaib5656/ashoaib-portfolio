import { Box, Typography, Container, Grid2 as Grid, Button, Stack, Avatar, useTheme, useMediaQuery } from '@mui/material';
import { motion } from 'framer-motion';
import profileImg from '../assets/images/profile.png';
import { Download, RocketLaunch, ContactMail } from '@mui/icons-material';

export const Hero = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        background: theme.palette.mode === 'dark' 
          ? 'radial-gradient(circle at 20% 30%, rgba(0, 127, 255, 0.1) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(112, 0, 255, 0.1) 0%, transparent 40%)'
          : 'radial-gradient(circle at 20% 30%, rgba(0, 127, 255, 0.05) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(112, 0, 255, 0.05) 0%, transparent 40%)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <Typography
                variant="h6"
                color="primary"
                sx={{ mb: 1, fontWeight: 600, letterSpacing: 1.5 }}
              >
                HELLO, WORLD! 👋
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  mb: 2,
                  background: 'linear-gradient(45deg, #007FFF 30%, #7000FF 90%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                I'm Abdul Shoaib
              </Typography>
              <Typography variant="h4" color="text.secondary" sx={{ mb: 3, fontWeight: 500 }}>
                Full Stack Developer (.NET + React)
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 500, fontSize: '1.1rem' }}>
                I build scalable full-stack applications using <b>ASP.NET Core</b> and <b>React</b>. 
                Passionate about clean architecture and crafting exceptional user experiences.
              </Typography>

              <Stack direction={isMobile ? 'column' : 'row'} spacing={2}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<RocketLaunch />}
                  href="#projects"
                  sx={{ py: 1.5, px: 4 }}
                >
                  View Projects
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<Download />}
                  sx={{ py: 1.5, px: 4 }}
                >
                  Resume
                </Button>
                <Button
                  variant="text"
                  size="large"
                  startIcon={<ContactMail />}
                  href="#contact"
                  sx={{ py: 1.5, px: 4 }}
                >
                  Contact Me
                </Button>
              </Stack>
            </motion.div>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex', justifyContent: 'center' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: '100%',
                    height: '100%',
                    border: '2px solid',
                    borderColor: 'primary.main',
                    borderRadius: '50%',
                    zIndex: -1,
                  },
                }}
              >
                <Avatar
                  src={profileImg}
                  sx={{
                    width: isMobile ? 250 : 350,
                    height: isMobile ? 250 : 350,
                    boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                    border: '4px solid',
                    borderColor: 'background.paper',
                  }}
                />
              </Box>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
