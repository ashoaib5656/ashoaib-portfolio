import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline } from '@mui/material';
import { ThemeProvider } from './context/ThemeContext';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { SnackbarProvider } from 'notistack';
import { HelmetProvider } from 'react-helmet-async';

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <SnackbarProvider maxSnack={3}>
          <CssBaseline />
          <Router>
            <MainLayout>
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            </MainLayout>
          </Router>
        </SnackbarProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
