import React from 'react';
import { Box, Container, useTheme, useMediaQuery, AppBar, Toolbar, Typography, Button, IconButton, useScrollTrigger, Fab, Zoom } from '@mui/material';
import { Menu as MenuIcon, DarkMode, LightMode, KeyboardArrowUp } from '@mui/icons-material';
import { useThemeContext } from '../context/ThemeContext';

interface Props {
  children: React.ReactElement;
}

function ElevationScroll(props: Props) {
  const { children } = props;
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  return React.cloneElement(children as any, {
    elevation: trigger ? 4 : 0,
    sx: {
      backgroundColor: trigger ? undefined : 'transparent',
      backdropFilter: trigger ? 'blur(8px)' : 'none',
      transition: 'all 0.3s ease-in-out',
    }
  });
}

function ScrollTop(props: Props) {
  const { children } = props;
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (
      (event.target as HTMLDivElement).ownerDocument || document
    ).querySelector('#back-to-top-anchor');

    if (anchor) {
      anchor.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <Zoom in={trigger}>
      <Box
        onClick={handleClick}
        role="presentation"
        sx={{ position: 'fixed', bottom: 16, right: 16, zIndex: 1000 }}
      >
        {children}
      </Box>
    </Zoom>
  );
}

const Navbar = () => {
  const { mode, toggleTheme } = useThemeContext();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const navItems = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

  return (
    <ElevationScroll>
      <AppBar position="fixed">
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Typography
              variant="h6"
              component="div"
              sx={{ flexGrow: 1, fontWeight: 800, color: 'primary.main', cursor: 'pointer' }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Shoaib
            </Typography>

            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                {navItems.map((item) => (
                  <Button
                    key={item}
                    color="inherit"
                    href={`#${item.toLowerCase()}`}
                    sx={{
                      '&:hover': {
                        color: 'primary.main',
                        backgroundColor: 'transparent',
                      },
                    }}
                  >
                    {item}
                  </Button>
                ))}
              </Box>
            )}

            <Box sx={{ ml: 2, display: 'flex', alignItems: 'center' }}>
              <IconButton onClick={toggleTheme} color="inherit">
                {mode === 'dark' ? <LightMode /> : <DarkMode />}
              </IconButton>
              {isMobile && (
                <IconButton color="inherit" edge="end">
                  <MenuIcon />
                </IconButton>
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </ElevationScroll>
  );
};

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navbar />
      <Toolbar id="back-to-top-anchor" />
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
      
      {/* Footer */}
      <Box component="footer" sx={{ py: 6, px: 2, mt: 'auto', borderTop: 1, borderColor: 'divider', textAlign: 'center' }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Developer Portfolio. Built with React + MUI.
          </Typography>
        </Container>
      </Box>

      <ScrollTop>
        <Fab color="primary" size="small" aria-label="scroll back to top">
          <KeyboardArrowUp />
        </Fab>
      </ScrollTop>
    </Box>
  );
};
