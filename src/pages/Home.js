import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  CircularProgress,
  Alert,
  Container,
} from '@mui/material';
import { School, TrendingUp, People, Star } from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { fetchWorkshops } from '../slices/workshopSlice';

// Custom hook for workshop stats
const useWorkshopStats = (workshops) => {
  const totalWorkshops = workshops.length;
  const freeWorkshops = workshops.filter(w => w.price === 0).length;
  const avgEnrollment = workshops.length > 0
    ? Math.round(workshops.reduce((sum, w) => sum + (w.enrolled / w.capacity * 100), 0) / workshops.length)
    : 0;
  const totalEnrolled = workshops.reduce((sum, w) => sum + w.enrolled, 0);

  return { totalWorkshops, freeWorkshops, avgEnrollment, totalEnrolled };
};

// StatCard Component
const StatCard = ({ icon: Icon, label, value }) => (
  <Card
    sx={{
      textAlign: 'center',
      py: 3,
      px: 2,
      background: 'linear-gradient(135deg, #F8F9FA 0%, #FFFFFF 100%)',
      border: '1px solid #E2E8F0',
      transition: 'all 0.3s ease',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: '0 12px 24px rgba(15, 123, 255, 0.15)',
        borderColor: '#0F7BFF',
      },
    }}
  >
    <Box sx={{ mb: 2, color: '#0F7BFF' }}>
      <Icon sx={{ fontSize: 40 }} />
    </Box>
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 0.5, color: '#0F7BFF' }}>
      {value}
    </Typography>
    <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
      {label}
    </Typography>
  </Card>
);

const Home = () => {
  const dispatch = useDispatch();
  const { workshops, loading, error } = useSelector((state) => state.workshops);
  const stats = useWorkshopStats(workshops);

  useEffect(() => {
    dispatch(fetchWorkshops());
  }, [dispatch]);

  return (
    <>
      <Helmet>
        <title>FOSSEE Workshop Portal - Learn and Grow</title>
        <meta
          name="description"
          content="Discover and book workshops on programming, data science, and web development. Free and paid workshops available."
        />
        <meta name="keywords" content="workshops, programming, python, data science, web development, FOSSEE" />
        <meta property="og:title" content="FOSSEE Workshop Portal" />
        <meta property="og:description" content="Learn new skills through our comprehensive workshop programs" />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 50%, #003D99 100%)',
          color: 'white',
          py: 8,
          mb: 6,
          mt: -4,
          clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.1)',
            top: '-200px',
            right: '-100px',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.05)',
            bottom: '-150px',
            left: '-50px',
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  mb: 2,
                  fontSize: { xs: '2rem', md: '2.75rem' },
                  lineHeight: 1.2,
                }}
              >
                Learn, Grow & Excel
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 3,
                  fontSize: '1.1rem',
                  opacity: 0.95,
                  fontWeight: 300,
                  lineHeight: 1.6,
                }}
              >
                Join thousands of learners in our comprehensive workshop programs. From fundamentals to advanced topics, find the perfect course for you.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  component={Link}
                  to="/workshops"
                  variant="contained"
                  sx={{
                    backgroundColor: '#FFFFFF',
                    color: '#0F7BFF',
                    fontWeight: 700,
                    px: 3,
                    py: 1.5,
                    fontSize: '1rem',
                    '&:hover': {
                      backgroundColor: '#F0F8FF',
                    },
                  }}
                >
                  Explore Workshops
                </Button>
                <Button
                  component={Link}
                  to="/booking"
                  variant="outlined"
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    fontWeight: 700,
                    px: 3,
                    py: 1.5,
                    fontSize: '1rem',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  Book Now
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'center', md: 'right' } }}>
              <Box
                sx={{
                  fontSize: '150px',
                  opacity: 0.2,
                  fontWeight: 'bold',
                  letterSpacing: '-10px',
                }}
              >
                📚
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Statistics Section */}
      {!loading && workshops.length > 0 && (
        <Box sx={{ mb: 8 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard icon={School} label="Workshops" value={stats.totalWorkshops} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard icon={TrendingUp} label="Free Workshops" value={stats.freeWorkshops} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard icon={People} label="Total Enrolled" value={stats.totalEnrolled} />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard icon={Star} label="Avg. Capacity" value={`${stats.avgEnrollment}%`} />
            </Grid>
          </Grid>
        </Box>
      )}

      {/* Featured Workshops Section */}
      <Box sx={{ py: 2 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            mb: 2,
            textAlign: 'center',
            color: '#1A202C',
          }}
        >
          Featured Workshops
        </Typography>
        <Typography
          variant="body1"
          sx={{
            textAlign: 'center',
            color: '#718096',
            mb: 4,
            fontSize: '1.05rem',
          }}
        >
          Explore our most popular workshops and start your learning journey
        </Typography>

        {loading && (
          <Box display="flex" justifyContent="center" sx={{ my: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ my: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={3}>
          {workshops.slice(0, 3).map((workshop) => (
            <Grid item xs={12} md={4} key={workshop.id}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  border: '1px solid #E2E8F0',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(15, 123, 255, 0.15)',
                    borderColor: '#0F7BFF',
                  },
                }}
              >
                {/* Header Badge */}
                <Box
                  sx={{
                    background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
                    height: '120px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography sx={{ fontSize: '60px' }}>
                    {workshop.category === 'Python' ? '🐍' : 
                     workshop.category === 'Web Development' ? '🌐' :
                     workshop.category === 'Data Science' ? '📊' : '💻'}
                  </Typography>
                </Box>

                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 700 }}>
                    {workshop.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: '40px' }}>
                    {workshop.description}
                  </Typography>

                  <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Chip
                      label={workshop.category}
                      size="small"
                      sx={{
                        backgroundColor: '#EEF4FF',
                        color: '#0F7BFF',
                        fontWeight: 600,
                      }}
                    />
                    <Chip
                      label={`${workshop.duration ||  '6 weeks'}`}
                      size="small"
                      variant="outlined"
                      sx={{ borderColor: '#E2E8F0' }}
                    />
                  </Box>

                  <Box sx={{ mb: 2, pb: 2, borderBottom: '1px solid #E2E8F0' }}>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      👨‍🏫 <strong>{workshop.instructor}</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      📅 {new Date(workshop.date).toLocaleDateString()}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: workshop.price === 0 ? '#00BFA5' : '#0F7BFF',
                      }}
                    >
                      {workshop.price === 0 ? '🎁 Free' : `₹${workshop.price}`}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {workshop.enrolled}/{workshop.capacity} enrolled
                    </Typography>
                  </Box>
                </CardContent>

                <CardActions sx={{ pt: 0 }}>
                  <Button
                    component={Link}
                    to="/workshops"
                    size="small"
                    sx={{ color: '#0F7BFF' }}
                  >
                    View Details
                  </Button>
                  <Button
                    component={Link}
                    to="/booking"
                    size="small"
                    variant="contained"
                    sx={{
                      background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
                      ml: 'auto',
                    }}
                  >
                    Book Now
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            component={Link}
            to="/workshops"
            variant="contained"
            size="large"
            sx={{
              background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
              px: 4,
              py: 1.5,
              fontSize: '1rem',
              fontWeight: 700,
            }}
          >
            View All Workshops →
          </Button>
        </Box>
      </Box>
    </>
  );
};

export default Home;