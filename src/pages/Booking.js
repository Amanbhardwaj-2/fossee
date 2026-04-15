import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Grid,
  Chip,
  Divider,
  Container,
  MenuItem,
} from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { Person, Email, Phone, School, CheckCircle } from '@mui/icons-material';
import { bookWorkshop, clearBookingState } from '../slices/bookingSlice';

// Validation schema
const schema = yup.object({
  name: yup
    .string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters'),
  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address'),
  phone: yup
    .string()
    .required('Phone number is required')
    .matches(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian phone number'),
  organization: yup
    .string()
    .max(100, 'Organization name must be less than 100 characters'),
  experience: yup
    .string()
    .oneOf(['beginner', 'intermediate', 'advanced'], 'Please select your experience level'),
}).required();

const Booking = () => {
  const dispatch = useDispatch();
  const { selectedWorkshop } = useSelector((state) => state.workshops);
  const { loading, error, success, currentBooking } = useSelector((state) => state.bookings);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    return () => {
      dispatch(clearBookingState());
    };
  }, [dispatch]);

  const onSubmit = (data) => {
    const bookingData = {
      ...data,
      workshopId: selectedWorkshop?.id || 1,
    };
    dispatch(bookWorkshop(bookingData));
  };

  const handleNewBooking = () => {
    dispatch(clearBookingState());
    reset();
  };

  // Success State
  if (success && currentBooking) {
    return (
      <>
        <Helmet>
          <title>Booking Confirmed - FOSSEE Workshop Portal</title>
          <meta name="description" content="Your workshop booking has been confirmed successfully." />
        </Helmet>

        <Container maxWidth="md">
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              py: 6,
            }}
          >
            <CheckCircle
              sx={{
                fontSize: '80px',
                color: '#00BFA5',
                mb: 2,
                animation: 'pulse 0.6s ease-in-out',
                '@keyframes pulse': {
                  '0%': { transform: 'scale(0.8)' },
                  '50%': { transform: 'scale(1.1)' },
                  '100%': { transform: 'scale(1)' },
                },
              }}
            />

            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                mb: 1,
                color: '#1A202C',
              }}
            >
              Booking Confirmed! 🎉
            </Typography>

            <Typography
              variant="h6"
              sx={{
                color: '#718096',
                mb: 4,
                fontWeight: 400,
              }}
            >
              Your spot is secured. A confirmation email has been sent to your inbox.
            </Typography>

            <Card
              sx={{
                width: '100%',
                mb: 4,
                background: 'linear-gradient(135deg, #F8F9FA 0%, #FFFFFF 100%)',
                border: '1px solid #E2E8F0',
              }}
            >
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3, textAlign: 'left' }}>
                  📋 Your Booking Details
                </Typography>

                <Grid container spacing={3}>
                  {/* Workshop Info */}
                  <Grid item xs={12}>
                    <Box sx={{ bgcolor: '#EEF4FF', p: 2.5, borderRadius: '8px', borderLeft: '4px solid #0F7BFF' }}>
                      <Typography variant="caption" sx={{ color: '#0F7BFF', fontWeight: 700, display: 'block', mb: 0.5 }}>
                        WORKSHOP
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#1A202C' }}>
                        {selectedWorkshop?.title || 'Workshop'}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#718096', mt: 1 }}>
                        {selectedWorkshop?.description}
                      </Typography>
                    </Box>
                  </Grid>

                  {/* Participant Details */}
                  <Grid item xs={12} sm={6}>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#718096', fontWeight: 700, display: 'block', mb: 0.5 }}>
                        <Person sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                        PARTICIPANT NAME
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#1A202C' }}>
                        {currentBooking.name}
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#718096', fontWeight: 700, display: 'block', mb: 0.5 }}>
                        <Email sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                        EMAIL
                      </Typography>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          color: '#1A202C',
                          wordBreak: 'break-all',
                        }}
                      >
                        {currentBooking.email}
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#718096', fontWeight: 700, display: 'block', mb: 0.5 }}>
                        <Phone sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'middle' }} />
                        PHONE
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#1A202C' }}>
                        {currentBooking.phone}
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box>
                      <Typography variant="caption" sx={{ color: '#718096', fontWeight: 700, display: 'block', mb: 0.5 }}>
                        📅 BOOKING DATE
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 600, color: '#1A202C' }}>
                        {new Date(currentBooking.bookingDate).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <Divider sx={{ my: 1 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                      <Chip
                        icon={<CheckCircle />}
                        label={currentBooking.status}
                        color="success"
                        sx={{ fontWeight: 700 }}
                      />
                    </Box>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Alert severity="info" sx={{ mb: 3, width: '100%', textAlign: 'left' }}>
              <Typography sx={{ fontWeight: 600, mb: 0.5 }}>📧 Confirmation Email</Typography>
              <Typography variant="body2">
                A detailed confirmation email has been sent to <strong>{currentBooking.email}</strong>. Check your inbox or spam folder.
              </Typography>
            </Alert>

            <Box sx={{ display: 'flex', gap: 2, width: '100%', flexWrap: { xs: 'wrap', sm: 'nowrap' } }}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
                  flex: 1,
                  fontWeight: 700,
                  py: 1.5,
                }}
                onClick={handleNewBooking}
              >
                Book Another Workshop
              </Button>
              <Button
                variant="outlined"
                size="large"
                href="/workshops"
                sx={{
                  flex: 1,
                  fontWeight: 700,
                  py: 1.5,
                  borderColor: '#0F7BFF',
                  color: '#0F7BFF',
                }}
              >
                Explore More Workshops
              </Button>
            </Box>
          </Box>
        </Container>
      </>
    );
  }

  // Booking Form State
  return (
    <>
      <Helmet>
        <title>Book a Workshop - FOSSEE Workshop Portal</title>
        <meta name="description" content="Book your spot in our workshops. Fill out the form below to secure your place." />
      </Helmet>

      {/* Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
          color: 'white',
          py: 5,
          mb: 4,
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
            📝 Secure Your Spot
          </Typography>
          <Typography
            variant="body1"
            sx={{
              opacity: 0.95,
              fontSize: '1.05rem',
            }}
          >
            Complete the form below to enroll in your selected workshop
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md">
        <Grid container spacing={4}>
          {/* Left Column - Workshop Info */}
          {selectedWorkshop && (
            <Grid item xs={12} md={4}>
              <Card
                sx={{
                  position: { md: 'sticky' },
                  top: 100,
                  background: 'linear-gradient(135deg, #F8F9FA 0%, #FFFFFF 100%)',
                  border: '1px solid #E2E8F0',
                }}
              >
                <Box
                  sx={{
                    background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
                    height: '120px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '50px',
                  }}
                >
                  {selectedWorkshop.category === 'Python' ? '🐍' : 
                   selectedWorkshop.category === 'Web Development' ? '🌐' :
                   selectedWorkshop.category === 'Data Science' ? '📊' : '💻'}
                </Box>

                <CardContent>
                  <Typography variant="caption" sx={{ color: '#718096', fontWeight: 700, display: 'block', mb: 1 }}>
                    SELECTED WORKSHOP
                  </Typography>

                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                    {selectedWorkshop.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {selectedWorkshop.description}
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  <Box sx={{ space: 1.5 }}>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      👨‍🏫 <strong>{selectedWorkshop.instructor}</strong>
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      📅 {new Date(selectedWorkshop.date).toLocaleDateString()}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                      ⏱️ {selectedWorkshop.duration || '6 weeks'}
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                      <Chip
                        label={selectedWorkshop.category}
                        size="small"
                        sx={{
                          backgroundColor: '#EEF4FF',
                          color: '#0F7BFF',
                          fontWeight: 600,
                        }}
                      />
                      <Chip
                        label={selectedWorkshop.price === 0 ? '🎁 Free' : `₹${selectedWorkshop.price}`}
                        size="small"
                        sx={{
                          backgroundColor: selectedWorkshop.price === 0 ? '#E8F9F5' : '#FFF4E6',
                          color: selectedWorkshop.price === 0 ? '#00BFA5' : '#FF9F43',
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          )}

          {/* Right Column - Form */}
          <Grid item xs={12} md={selectedWorkshop ? 8 : 12}>
            <Card
              sx={{
                border: '1px solid #E2E8F0',
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                  Participant Information
                </Typography>

                <form onSubmit={handleSubmit(onSubmit)}>
                  <Grid container spacing={3}>
                    {/* Name Field */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Full Name *"
                        placeholder="e.g., John Doe"
                        variant="outlined"
                        {...register('name')}
                        error={!!errors.name}
                        helperText={errors.name?.message}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                          },
                        }}
                        InputProps={{
                          startAdornment: <Person sx={{ mr: 1.5, color: '#0F7BFF' }} />,
                        }}
                      />
                    </Grid>

                    {/* Email Field */}
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Email Address *"
                        type="email"
                        placeholder="you@example.com"
                        variant="outlined"
                        {...register('email')}
                        error={!!errors.email}
                        helperText={errors.email?.message}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                          },
                        }}
                        InputProps={{
                          startAdornment: <Email sx={{ mr: 1.5, color: '#0F7BFF' }} />,
                        }}
                      />
                    </Grid>

                    {/* Phone Field */}
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Phone Number *"
                        placeholder="10-digit Indian number"
                        variant="outlined"
                        {...register('phone')}
                        error={!!errors.phone}
                        helperText={errors.phone?.message}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                          },
                        }}
                        InputProps={{
                          startAdornment: <Phone sx={{ mr: 1.5, color: '#0F7BFF' }} />,
                        }}
                      />
                    </Grid>

                    {/* Organization Field */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Organization/College (Optional)"
                        placeholder="e.g., IIT Bombay"
                        variant="outlined"
                        {...register('organization')}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                          },
                        }}
                      />
                    </Grid>

                    {/* Experience Level */}
                    <Grid item xs={12}>
                      <TextField
                        select
                        fullWidth
                        label="Experience Level *"
                        variant="outlined"
                        {...register('experience')}
                        error={!!errors.experience}
                        helperText={errors.experience?.message}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '8px',
                          },
                        }}
                        InputProps={{
                          startAdornment: <School sx={{ mr: 1.5, color: '#0F7BFF' }} />,
                        }}
                      >
                        <MenuItem value="">Select your experience level</MenuItem>
                        <MenuItem value="beginner">🌱 Beginner - Just starting out</MenuItem>
                        <MenuItem value="intermediate">📈 Intermediate - Some experience</MenuItem>
                        <MenuItem value="advanced">🚀 Advanced - Full expertise</MenuItem>
                      </TextField>
                    </Grid>

                    {/* Error Alert */}
                    {error && (
                      <Grid item xs={12}>
                        <Alert severity="error" sx={{ textAlign: 'left' }}>
                          {error}
                        </Alert>
                      </Grid>
                    )}

                    {/* Submit Button */}
                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        size="large"
                        disabled={loading}
                        sx={{
                          background: 'linear-gradient(135deg, #0F7BFF 0%, #0056CC 100%)',
                          py: 1.8,
                          fontWeight: 700,
                          fontSize: '1rem',
                          transition: 'all 0.2s ease',
                          '&:hover:not(:disabled)': {
                            transform: 'translateY(-2px)',
                          },
                        }}
                      >
                        {loading ? (
                          <CircularProgress size={24} color="inherit" />
                        ) : (
                          '✅ Complete Booking'
                        )}
                      </Button>
                    </Grid>

                    {/* Info Text */}
                    <Grid item xs={12}>
                      <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', display: 'block' }}>
                        We respect your privacy. Your information is secure and will only be used for workshop purposes.
                      </Typography>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Booking;