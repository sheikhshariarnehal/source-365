'use client';

import React from 'react';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

export interface FeedbackState {
  open: boolean;
  message: string;
  severity: 'success' | 'error';
}

export default function AdminFeedbackSnackbar({
  feedback,
  onClose,
}: {
  feedback: FeedbackState;
  onClose: () => void;
}) {
  return (
    <Snackbar
      open={feedback.open}
      autoHideDuration={4000}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
      <Alert onClose={onClose} severity={feedback.severity} variant="filled" sx={{ width: '100%' }}>
        {feedback.message}
      </Alert>
    </Snackbar>
  );
}
