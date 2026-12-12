'use client';

import React, { useRef, useState } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { IconCheck, IconCopy, IconPhotoUp } from '@tabler/icons-react';
import { CustomFormLabel } from '@/components/admin/modernize/forms/FormPrimitives';
import { uploadPublicFile } from '@/lib/supabase/upload';

const MAX_ASSET_BYTES = 5 * 1024 * 1024;

/** Uploads images to Supabase Storage so their public URLs can be pasted into Custom Page HTML. */
export default function AssetUrlHelper() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [assets, setAssets] = useState<Array<{ name: string; url: string }>>([]);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) {
      return;
    }
    setError(null);
    if (file.size > MAX_ASSET_BYTES) {
      setError('Image is too large. Max size is 5MB.');
      return;
    }
    setUploading(true);
    try {
      const url = await uploadPublicFile(file, 'images', 'custom-pages');
      setAssets((prev) => [{ name: file.name, url }, ...prev]);
      await copy(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const copy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      window.setTimeout(() => setCopiedUrl((current) => (current === url ? null : current)), 2000);
    } catch {
      // Clipboard can be blocked; the URL is still visible to copy manually.
    }
  };

  return (
    <Box>
      <CustomFormLabel>Image Assets</CustomFormLabel>
      <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1.5, p: 2 }}>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/svg+xml,image/gif,image/avif"
          style={{ display: 'none' }}
          onChange={(e) => {
            handleFile(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
        <Button
          variant="outlined"
          size="small"
          disabled={uploading}
          startIcon={uploading ? <CircularProgress size={14} /> : <IconPhotoUp size={16} />}
          onClick={() => inputRef.current?.click()}>
          {uploading ? 'Uploading...' : 'Upload Image & Copy URL'}
        </Button>
        <Typography variant="caption" color="textSecondary" display="block" mt={1}>
          The public URL is copied automatically. Paste it into an &lt;img src=&quot;...&quot;&gt; or CSS url().
        </Typography>

        {error ? (
          <Alert severity="error" sx={{ mt: 1.5 }}>
            {error}
          </Alert>
        ) : null}

        {assets.length > 0 ? (
          <Stack spacing={1} mt={1.5}>
            {assets.map((asset) => (
              <Stack key={asset.url} direction="row" spacing={1} alignItems="center">
                <Box
                  component="img"
                  src={asset.url}
                  alt={asset.name}
                  sx={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 1, flexShrink: 0 }}
                />
                <Typography variant="body2" noWrap sx={{ flex: 1, minWidth: 0 }} title={asset.url}>
                  {asset.url}
                </Typography>
                <Tooltip title={copiedUrl === asset.url ? 'Copied!' : 'Copy URL'}>
                  <IconButton size="small" onClick={() => copy(asset.url)}>
                    {copiedUrl === asset.url ? <IconCheck size={16} /> : <IconCopy size={16} />}
                  </IconButton>
                </Tooltip>
              </Stack>
            ))}
          </Stack>
        ) : null}
      </Box>
    </Box>
  );
}
