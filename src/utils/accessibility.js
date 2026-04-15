import React from 'react';
import { Box } from '@mui/material';

// Skip link for accessibility
export const SkipLink = () => (
  <Box
    component="a"
    href="#main-content"
    sx={{
      position: 'absolute',
      left: '-9999px',
      top: '10px',
      background: 'primary.main',
      color: 'white',
      padding: '8px 16px',
      textDecoration: 'none',
      borderRadius: 1,
      zIndex: 9999,
      '&:focus': {
        left: '10px',
      },
    }}
  >
    Skip to main content
  </Box>
);

// Screen reader announcement utility
export const ScreenReaderOnly = ({ children, ...props }) => (
  <Box
    component="span"
    sx={{
      position: 'absolute',
      left: '-10000px',
      top: 'auto',
      width: '1px',
      height: '1px',
      overflow: 'hidden',
    }}
    {...props}
  >
    {children}
  </Box>
);

// Loading announcement for screen readers
export const LoadingAnnouncement = ({ loading, message = "Loading content..." }) => (
  <ScreenReaderOnly aria-live="polite" aria-atomic="true">
    {loading ? message : ""}
  </ScreenReaderOnly>
);

// Error announcement for screen readers
export const ErrorAnnouncement = ({ error, message }) => (
  <ScreenReaderOnly aria-live="assertive" aria-atomic="true">
    {error ? message || "An error occurred" : ""}
  </ScreenReaderOnly>
);

// Success announcement for screen readers
export const SuccessAnnouncement = ({ success, message }) => (
  <ScreenReaderOnly aria-live="polite" aria-atomic="true">
    {success ? message : ""}
  </ScreenReaderOnly>
);

// Custom utility: Format workshop date consistently
// I created this because I noticed date formatting was repeated
export const formatWorkshopDate = (dateString) => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch (error) {
    console.warn('Invalid date format:', dateString);
    return dateString; // fallback to original string
  }
};

// Custom utility: Calculate workshop enrollment percentage
export const getEnrollmentPercentage = (enrolled, capacity) => {
  if (capacity === 0) return 0;
  return Math.round((enrolled / capacity) * 100);
};

// Custom utility: Get enrollment status color
export const getEnrollmentStatusColor = (percentage) => {
  if (percentage >= 90) return 'error'; // Very full
  if (percentage >= 75) return 'warning'; // Getting full
  return 'success'; // Available
};