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
  TextField,
  InputAdornment,
  LinearProgress,
  Container,
} from '@mui/material';
import { Search, Event, Person, AccessTime, TrendingUp, People } from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { fetchWorkshops, setSelectedWorkshop } from '../slices/workshopSlice';
import { formatWorkshopDate, getEnrollmentPercentage, getEnrollmentStatusColor } from '../utils/accessibility';

const Workshops = () => {
  const dispatch = useDispatch();
  const { workshops, loading, error } = useSelector((state) => state.workshops);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [filteredWorkshops, setFilteredWorkshops] = React.useState([]);

  useEffect(() => {
    dispatch(fetchWorkshops());
  }, [dispatch]);

  useEffect(() => {
    if (workshops) {
      const filtered = workshops.filter(workshop => {
        const matchesSearch = 
          workshop.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          workshop.description.toLowerCase().includes(searchTerm.toLowerCase());
        
        const matchesCategory = 
          selectedCategory === 'All' || 
          workshop.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
      });
      setFilteredWorkshops(filtered);
    }
  }, [workshops, searchTerm, selectedCategory]);

  const handleBookWorkshop = (workshop) => {
    dispatch(setSelectedWorkshop(workshop));
  };

  // Get unique categories
  const categories = ['All', ...new Set(workshops.map(w => w.category))];

  // Get category emoji
  const getCategoryEmoji = (category) => {
    const emojiMap = {
      'Python': '🐍',
      'Web Development': '🌐',
      'Data Science': '📊',
      'JavaScript': '⚡',
      'React': '⚛️',
      'Machine Learning': '🤖',
    };
    return emojiMap[category] || '💻';
  };

  return (
    <>
      <Helmet>
        <title>Workshops - FOSSEE Workshop Portal</title>
        <meta
          name="description"
          content="Browse our comprehensive collection of workshops on programming, data science, and web development."
        />
        <meta name="keywords" content="workshops, courses, programming, data science, web development, learning" />
      </Helmet>

      {/* Header Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
          color: 'white',
          py: 5,
          mb: 5,
          mt: -4,
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              mb: 1,
              fontSize: { xs: '1.75rem', md: '2.5rem' },
            }}
          >
            Explore Workshops
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 2,
              opacity: 0.95,
              fontSize: '1.05rem',
            }}
          >
            Find your perfect learning opportunity among our carefully curated workshop collection
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Search Section */}
        <Box sx={{ mb: 4 }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="🔍 Search workshops by title, topic, or instructor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              mb: 3,
              '& .MuiOutlinedInput-root': {
                borderRadius: '8px',
              },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: '#0F7BFF' }} />
                </InputAdornment>
              ),
            }}
          />

          {/* Category Filter */}
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
            <Typography sx={{ fontWeight: 600, alignSelf: 'center', mr: 1 }}>
              Filter by Category:
            </Typography>
            {categories.map((category) => (
              <Chip
                key={category}
                label={`${category === 'All' ? 'All Categories' : category}`}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? 'filled' : 'outlined'}
                color={selectedCategory === category ? 'primary' : 'default'}
                sx={{
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                  },
                }}
              />
            ))}
          </Box>
        </Box>

        {/* Results Counter */}
        <Typography
          variant="body2"
          sx={{
            color: '#718096',
            mb: 3,
            fontWeight: 500,
          }}
        >
          Showing {filteredWorkshops.length} workshop{filteredWorkshops.length !== 1 ? 's' : ''}
        </Typography>

        {loading && (
          <Box display="flex" justifyContent="center" sx={{ my: 8 }}>
            <CircularProgress size={50} />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ my: 2 }}>
            {error}
          </Alert>
        )}

        {/* Workshops Grid */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {filteredWorkshops.map((workshop) => {
            const enrollmentPercent = getEnrollmentPercentage(workshop.enrolled, workshop.capacity);
            const statusColor = getEnrollmentStatusColor(enrollmentPercent);
            const isFull = workshop.enrolled >= workshop.capacity;

            return (
              <Grid item xs={12} sm={6} lg={4} key={workshop.id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    border: '1px solid #E2E8F0',
                    position: 'relative',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(15, 123, 255, 0.15)',
                      borderColor: '#0F7BFF',
                      '& .workshop-header': {
                        transform: 'scale(1.05)',
                      },
                    },
                  }}
                >
                  {/* Badge */}
                  {isFull && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        zIndex: 10,
                        background: '#FF6B6B',
                        color: 'white',
                        px: 1.5,
                        py: 0.5,
                        borderRadius: '20px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                      }}
                    >
                      FULL
                    </Box>
                  )}

                  {/* Header */}
                  <Box
                    className="workshop-header"
                    sx={{
                      background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
                      height: '100px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '50px',
                      transition: 'transform 0.3s ease',
                    }}
                  >
                    {getCategoryEmoji(workshop.category)}
                  </Box>

                  <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                    <Chip
                      label={workshop.category}
                      size="small"
                      sx={{
                        backgroundColor: '#EEF4FF',
                        color: '#0F7BFF',
                        fontWeight: 600,
                        mb: 1,
                      }}
                    />

                    <Typography variant="h6" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
                      {workshop.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: '40px' }}>
                      {workshop.description}
                    </Typography>

                    {/* Workshop Details */}
                    <Box sx={{ space: 1, mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                        <Person sx={{ fontSize: 18, color: '#0F7BFF' }} />
                        <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                          <strong>{workshop.instructor}</strong>
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                        <Event sx={{ fontSize: 18, color: '#FF9F43' }} />
                        <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                          {formatWorkshopDate(workshop.date)}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AccessTime sx={{ fontSize: 18, color: '#00BFA5' }} />
                        <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                          {workshop.duration || '6 weeks'}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Enrollment Progress */}
                    <Box sx={{ mb: 2, pb: 2, borderTop: '1px solid #E2E8F0', pt: 2 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="caption" sx={{ fontWeight: 600 }}>
                          <People sx={{ fontSize: 14, mr: 0.5, verticalAlign: 'middle' }} />
                          Enrollment
                        </Typography>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#0F7BFF' }}>
                          {workshop.enrolled}/{workshop.capacity}
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={enrollmentPercent}
                        sx={{
                          height: 6,
                          borderRadius: '3px',
                          backgroundColor: '#E2E8F0',
                          '& .MuiLinearProgress-bar': {
                            background: isFull ? '#FF6B6B' : 
                                      enrollmentPercent > 80 ? '#FF9F43' : '#00BFA5',
                            borderRadius: '3px',
                          },
                        }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        {enrollmentPercent}% capacity
                      </Typography>
                    </Box>

                    {/* Price */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          color: workshop.price === 0 ? '#00BFA5' : '#0F7BFF',
                        }}
                      >
                        {workshop.price === 0 ? '🎁 Free' : `₹${workshop.price}`}
                      </Typography>
                    </Box>
                  </CardContent>

                  <CardActions sx={{ pt: 0, gap: 1 }}>
                    <Button
                      size="small"
                      sx={{
                        color: '#0F7BFF',
                        flex: 1,
                        textAlign: 'center',
                      }}
                    >
                      Info
                    </Button>
                    <Button
                      component={Link}
                      to="/booking"
                      size="small"
                      variant="contained"
                      onClick={() => handleBookWorkshop(workshop)}
                      disabled={isFull}
                      sx={{
                        flex: 1,
                        background: isFull ? '#CCC' : 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
                        cursor: isFull ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {isFull ? 'Full' : 'Book'}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        {filteredWorkshops.length === 0 && !loading && (
          <Box sx={{ textAlign: 'center', py: 10 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 1, color: '#1A202C' }}>
              🔍 No workshops found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Try adjusting your search filters or explore other categories
            </Typography>
          </Box>
        )}
      </Container>
    </>
  );
};

export default Workshops;