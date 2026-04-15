import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline, Container, CircularProgress, Box, Typography } from "@mui/material";
import { Provider } from "react-redux";
import { HelmetProvider } from "react-helmet-async";
import store from "./store";
import Navbar from "./component/Navbar";
import { SkipLink } from "./utils/accessibility";

// Lazy load pages for better performance
const Home = lazy(() => import("./pages/Home"));
const Workshops = lazy(() => import("./pages/Workshops"));
const Booking = lazy(() => import("./pages/Booking"));

// Loading component
const LoadingSpinner = () => (
  <Box
    display="flex"
    justifyContent="center"
    alignItems="center"
    minHeight="200px"
  >
    <CircularProgress />
  </Box>
);

// Create a modern professional theme
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0F7BFF',
      light: '#3B9DFF',
      dark: '#0056CC',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#FF6B5B',
      light: '#FF8A7A',
      dark: '#E84C41',
    },
    success: {
      main: '#00BFA5',
    },
    warning: {
      main: '#FF9F43',
    },
    background: {
      default: '#F8F9FA',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1A202C',
      secondary: '#718096',
    },
    divider: '#E2E8F0',
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", "Roboto", "Helvetica Neue", sans-serif',
    h1: {
      fontSize: '2.75rem',
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2.25rem',
      fontWeight: 600,
      letterSpacing: '-0.01em',
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.5,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      letterSpacing: '0.3px',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.57,
      letterSpacing: '0.2px',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.3px',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '8px',
          textTransform: 'none',
          fontSize: '0.95rem',
          fontWeight: 600,
          padding: '10px 24px',
          transition: 'all 0.2s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        },
        contained: {
          boxShadow: '0 4px 12px rgba(15, 123, 255, 0.2)',
          '&:hover': {
            boxShadow: '0 8px 20px rgba(15, 123, 255, 0.3)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          border: '1px solid #E2E8F0',
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
            borderColor: '#0F7BFF',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
          background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
            transition: 'all 0.2s ease',
            '&:hover': {
              borderColor: '#0F7BFF',
            },
            '&.Mui-focused': {
              boxShadow: '0 0 0 3px rgba(15, 123, 255, 0.1)',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '6px',
          fontWeight: 500,
        },
      },
    },
  },
});

function App() {
  return (
    <HelmetProvider>
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Router>
            <SkipLink />
            <Navbar />
            <Box 
              component="main" 
              id="main-content" 
              role="main"
              sx={{
                minHeight: 'calc(100vh - 64px - 200px)',
                backgroundColor: '#F8F9FA',
              }}
            >
              <Container maxWidth="lg" sx={{ pt: 4, pb: 4 }}>
                <Suspense fallback={<LoadingSpinner />}>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/workshops" element={<Workshops />} />
                    <Route path="/booking" element={<Booking />} />
                  </Routes>
                </Suspense>
              </Container>
            </Box>
            {/* Footer */}
            <Box
              component="footer"
              sx={{
                backgroundColor: '#1A202C',
                color: '#FFFFFF',
                py: 4,
                mt: 'auto',
              }}
            >
              <Container maxWidth="lg">
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' }, gap: 4, mb: 3 }}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      FOSSEE Workshop Portal
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#A0AEC0' }}>
                      Learn new skills and enhance your expertise through our comprehensive workshop programs.
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: '0.95rem' }}>
                      Quick Links
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Typography 
                        component="a" 
                        href="/" 
                        sx={{ color: '#A0AEC0', textDecoration: 'none', '&:hover': { color: '#FFFFFF' } }}
                      >
                        Home
                      </Typography>
                      <Typography 
                        component="a" 
                        href="/workshops" 
                        sx={{ color: '#A0AEC0', textDecoration: 'none', '&:hover': { color: '#FFFFFF' } }}
                      >
                        Workshops
                      </Typography>
                      <Typography 
                        component="a" 
                        href="/booking" 
                        sx={{ color: '#A0AEC0', textDecoration: 'none', '&:hover': { color: '#FFFFFF' } }}
                      >
                        Book Now
                      </Typography>
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, fontSize: '0.95rem' }}>
                      Support
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Typography sx={{ color: '#A0AEC0', fontSize: '0.875rem' }}>
                        📧 contact@fossee.in
                      </Typography>
                      <Typography sx={{ color: '#A0AEC0', fontSize: '0.875rem' }}>
                        📱 +91-XXX-XXX-XXXX
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Box sx={{ borderTop: '1px solid #2D3748', pt: 3 }}>
                  <Typography variant="body2" sx={{ color: '#718096', textAlign: 'center' }}>
                    © 2024 FOSSEE Workshop Portal. All rights reserved.
                  </Typography>
                </Box>
              </Container>
            </Box>
          </Router>
        </ThemeProvider>
      </Provider>
    </HelmetProvider>
  );
}

export default App;