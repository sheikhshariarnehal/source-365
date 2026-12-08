'use client';

import React, { useRef, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';
import { IconLink, IconPhoto, IconUpload, IconVideo } from '@tabler/icons-react';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { CustomFormLabel, CustomTextField } from './modernize/forms/FormPrimitives';

interface MediaUploaderProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  bucket?: 'images' | 'videos';
  folder?: string;
  helperText?: string;
}

export default function MediaUploader({
  label,
  value,
  onChange,
  bucket = 'images',
  folder = 'cms',
  helperText,
}: MediaUploaderProps) {
  const [mode, setMode] = useState<'upload' | 'url'>('upload');
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const maxBytes = bucket === 'videos' ? 50 * 1024 * 1024 : 5 * 1024 * 1024;
  const accept = bucket === 'videos' ? 'video/mp4,video/webm,video/quicktime' : 'image/jpeg,image/png,image/webp,image/svg+xml,image/gif';

  const handleFileChange = async (file: File | undefined) => {
    if (!file) {
      return;
    }
    setErrorMsg(null);

    if (file.size > maxBytes) {
      setErrorMsg(`File is too large. Max size is ${bucket === 'videos' ? '50MB' : '5MB'}.`);
      return;
    }

    setUploading(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const safeExt = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || (bucket === 'videos' ? 'mp4' : 'png');
      const filePath = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;

      const { error: uploadError } = await supabase.storage.from(bucket).upload(filePath, file, {
        cacheControl: '31536000',
        upsert: false,
      });

      if (uploadError) {
        setErrorMsg(uploadError.message);
        setUploading(false);
        return;
      }

      const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(filePath);
      onChange(publicUrlData.publicUrl);
    } catch {
      setErrorMsg('Upload failed. Please verify admin permissions or paste a direct URL.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Box>
      <CustomFormLabel>{label}</CustomFormLabel>

      <Box
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1.5,
          p: 2,
          bgcolor: 'background.default',
        }}>
        <Tabs value={mode} onChange={(_, v) => setMode(v)} sx={{ minHeight: 36, mb: 2 }}>
          <Tab
            value="upload"
            icon={<IconUpload size={16} />}
            iconPosition="start"
            label="Upload File"
            sx={{ minHeight: 36, py: 0.5 }}
          />
          <Tab
            value="url"
            icon={<IconLink size={16} />}
            iconPosition="start"
            label="Paste URL"
            sx={{ minHeight: 36, py: 0.5 }}
          />
        </Tabs>

        {errorMsg ? (
          <Alert severity="error" sx={{ mb: 1.5 }}>
            {errorMsg}
          </Alert>
        ) : null}

        {mode === 'upload' ? (
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
            <input
              ref={fileInputRef}
              type="file"
              accept={accept}
              style={{ display: 'none' }}
              onChange={(e) => {
                handleFileChange(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <Button
              variant="outlined"
              color="primary"
              disabled={uploading}
              startIcon={uploading ? <CircularProgress size={16} /> : bucket === 'videos' ? <IconVideo size={18} /> : <IconPhoto size={18} />}
              onClick={() => fileInputRef.current?.click()}>
              {uploading ? 'Uploading...' : `Select ${bucket === 'videos' ? 'Video (max 50MB)' : 'Image (max 5MB)'}`}
            </Button>
            <Typography variant="body2" color="textSecondary" noWrap sx={{ maxWidth: '100%' }}>
              {value ? value : helperText || 'Uploads directly to Supabase Storage.'}
            </Typography>
          </Stack>
        ) : (
          <CustomTextField
            fullWidth
            size="small"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={bucket === 'videos' ? 'https://.../video.mp4' : 'https://.../image.png or /images/...'}
          />
        )}

        {value ? (
          <Box mt={2}>
            {bucket === 'videos' ? (
              <video
                src={value}
                controls
                playsInline
                muted
                style={{ maxHeight: 200, width: '100%', maxWidth: 360, borderRadius: 8, backgroundColor: '#000' }}
              />
            ) : (
              <img
                src={value}
                alt={label}
                style={{ maxHeight: 140, maxWidth: '100%', objectFit: 'contain', borderRadius: 8, border: '1px solid rgba(128,128,128,0.2)' }}
              />
            )}
          </Box>
        ) : null}
      </Box>
    </Box>
  );
}
