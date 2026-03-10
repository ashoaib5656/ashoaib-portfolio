import { createTheme, responsiveFontSizes, type PaletteMode } from '@mui/material';

export const getTheme = (mode: PaletteMode) => {
    let theme = createTheme({
        palette: {
            mode,
            primary: {
                main: '#007FFF', // Vibrant Blue
                light: '#3399FF',
                dark: '#0059B2',
                contrastText: '#fff',
            },
            secondary: {
                main: '#7000FF', // Deep Purple
                light: '#8C33FF',
                dark: '#4E00B2',
                contrastText: '#fff',
            },
            background: {
                default: mode === 'light' ? '#F3F6F9' : '#0A1929',
                paper: mode === 'light' ? '#fff' : '#001E3C',
            },
            text: {
                primary: mode === 'light' ? '#1A2027' : '#fff',
                secondary: mode === 'light' ? '#3E5060' : '#B2BAC2',
            },
        },
        typography: {
            fontFamily: [
                'Inter',
                'Roboto',
                '"Helvetica Neue"',
                'Arial',
                'sans-serif',
            ].join(','),
            h1: {
                fontWeight: 800,
                fontSize: '3.5rem',
            },
            h2: {
                fontWeight: 700,
                fontSize: '2.5rem',
            },
            h3: {
                fontWeight: 700,
                fontSize: '2rem',
            },
            h4: {
                fontWeight: 600,
                fontSize: '1.5rem',
            },
            h5: {
                fontWeight: 600,
                fontSize: '1.25rem',
            },
            h6: {
                fontWeight: 600,
                fontSize: '1.1rem',
            },
            button: {
                textTransform: 'none',
                fontWeight: 600,
            },
        },
        shape: {
            borderRadius: 12,
        },
        components: {
            MuiButton: {
                styleOverrides: {
                    root: {
                        borderRadius: 8,
                        padding: '8px 24px',
                        boxShadow: 'none',
                        '&:hover': {
                            boxShadow: '0px 4px 12px rgba(0, 127, 255, 0.2)',
                        },
                    },
                },
            },
            MuiPaper: {
                styleOverrides: {
                    root: {
                        backgroundImage: 'none',
                    },
                },
            },
            MuiAppBar: {
                styleOverrides: {
                    root: {
                        backgroundColor: mode === 'light' ? 'rgba(255, 255, 255, 0.8)' : 'rgba(10, 25, 41, 0.8)',
                        backdropFilter: 'blur(8px)',
                        color: mode === 'light' ? '#1A2027' : '#fff',
                        boxShadow: 'none',
                        borderBottom: `1px solid ${mode === 'light' ? '#E5EAF2' : '#132F4C'}`,
                    },
                },
            },
        },
    });

    theme = responsiveFontSizes(theme);
    return theme;
};
