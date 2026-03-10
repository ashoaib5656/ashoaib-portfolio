import { useState } from 'react';
import { Box, Typography, Grid2 as Grid, TextField, Button, Paper, Stack, IconButton, Snackbar, Alert } from '@mui/material';
import { motion } from 'framer-motion';
import { Email, GitHub, LinkedIn, Send, LocationOn } from '@mui/icons-material';

export const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [open, setOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setOpen(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleClose = () => setOpen(false);

  return (
    <Box sx={{ py: 10 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Typography variant="h2" align="center" sx={{ mb: 2 }}>
          Get In Touch
        </Typography>
        <Box sx={{ width: 60, height: 4, bgcolor: 'primary.main', mx: 'auto', mb: 8, borderRadius: 2 }} />

        <Grid container spacing={6}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
              Let's Talk
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
            </Typography>

            <Stack spacing={3}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton sx={{ bgcolor: 'rgba(0,127,255,0.1)', color: 'primary.main' }}>
                  <Email />
                </IconButton>
                <Box>
                  <Typography variant="body2" color="text.secondary">Email</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>ashoaib@example.com</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton sx={{ bgcolor: 'rgba(0,127,255,0.1)', color: 'primary.main' }}>
                  <LocationOn />
                </IconButton>
                <Box>
                  <Typography variant="body2" color="text.secondary">Location</Typography>
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>Available Worldwide</Typography>
                </Box>
              </Box>

              <Box sx={{ mt: 2 }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>Follow Me</Typography>
                <Stack direction="row" spacing={1}>
                  <IconButton color="primary" href="https://github.com" target="_blank">
                    <GitHub />
                  </IconButton>
                  <IconButton color="primary" href="https://linkedin.com" target="_blank">
                    <LinkedIn />
                  </IconButton>
                </Stack>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
              <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Your Name"
                      variant="outlined"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      label="Your Email"
                      variant="outlined"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Message"
                      variant="outlined"
                      multiline
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      type="submit"
                      endIcon={<Send />}
                      sx={{ py: 1.5 }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </motion.div>

      <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
        <Alert onClose={handleClose} severity="success" sx={{ width: '100%' }}>
          Thank you! Your message has been sent (simulated).
        </Alert>
      </Snackbar>
    </Box>
  );
};
