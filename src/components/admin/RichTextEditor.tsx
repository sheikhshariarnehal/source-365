'use client';

import React, { useEffect, useRef, useState } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import LinkExtension from '@tiptap/extension-link';
import ImageExtension from '@tiptap/extension-image';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import {
  IconArrowBackUp,
  IconArrowForwardUp,
  IconBold,
  IconCode,
  IconH2,
  IconH3,
  IconItalic,
  IconLink,
  IconList,
  IconListNumbers,
  IconPhoto,
  IconQuote,
} from '@tabler/icons-react';
import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import { CustomFormLabel } from './modernize/forms/FormPrimitives';

interface RichTextEditorProps {
  label?: string;
  value: string;
  onChange: (html: string) => void;
}

export default function RichTextEditor({ label = 'Article Content', value, onChange }: RichTextEditorProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploadingImg, setUploadingImg] = useState(false);

  const editor = useEditor({
    extensions: [
      StarterKit,
      LinkExtension.configure({ openOnClick: false }),
      ImageExtension.configure({ HTMLAttributes: { style: 'max-width:100%;border-radius:10px;' } }),
    ],
    content: value || '<p></p>',
    immediatelyRender: false,
    onUpdate: ({ editor: ed }) => {
      onChange(ed.getHTML());
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '<p></p>', { emitUpdate: false });
    }
  }, [value, editor]);

  const handleSetLink = () => {
    if (!editor) {
      return;
    }
    const prev = editor.getAttributes('link').href as string | undefined;
    const url = window.prompt('Enter URL', prev || 'https://');
    if (url === null) {
      return;
    }
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };

  const handleInsertImage = async (file: File | undefined) => {
    if (!file || !editor) {
      return;
    }
    setUploadingImg(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const ext = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'png';
      const path = `blog-inline/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
      const { error } = await supabase.storage.from('images').upload(path, file, { upsert: false });
      if (!error) {
        const { data } = supabase.storage.from('images').getPublicUrl(path);
        editor.chain().focus().setImage({ src: data.publicUrl }).run();
      }
    } finally {
      setUploadingImg(false);
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <Box>
      <CustomFormLabel>{label}</CustomFormLabel>
      <Box
        sx={{
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1.5,
          overflow: 'hidden',
          bgcolor: 'background.paper',
        }}>
        <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ p: 1, bgcolor: 'action.hover' }} alignItems="center">
          <Tooltip title="Heading 2">
            <IconButton
              size="small"
              color={editor.isActive('heading', { level: 2 }) ? 'primary' : 'default'}
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
              <IconH2 size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Heading 3">
            <IconButton
              size="small"
              color={editor.isActive('heading', { level: 3 }) ? 'primary' : 'default'}
              onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
              <IconH3 size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Bold">
            <IconButton
              size="small"
              color={editor.isActive('bold') ? 'primary' : 'default'}
              onClick={() => editor.chain().focus().toggleBold().run()}>
              <IconBold size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Italic">
            <IconButton
              size="small"
              color={editor.isActive('italic') ? 'primary' : 'default'}
              onClick={() => editor.chain().focus().toggleItalic().run()}>
              <IconItalic size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Bullet List">
            <IconButton
              size="small"
              color={editor.isActive('bulletList') ? 'primary' : 'default'}
              onClick={() => editor.chain().focus().toggleBulletList().run()}>
              <IconList size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Ordered List">
            <IconButton
              size="small"
              color={editor.isActive('orderedList') ? 'primary' : 'default'}
              onClick={() => editor.chain().focus().toggleOrderedList().run()}>
              <IconListNumbers size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Quote">
            <IconButton
              size="small"
              color={editor.isActive('blockquote') ? 'primary' : 'default'}
              onClick={() => editor.chain().focus().toggleBlockquote().run()}>
              <IconQuote size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Code Block">
            <IconButton
              size="small"
              color={editor.isActive('codeBlock') ? 'primary' : 'default'}
              onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
              <IconCode size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Insert Link">
            <IconButton size="small" color={editor.isActive('link') ? 'primary' : 'default'} onClick={handleSetLink}>
              <IconLink size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Upload Inline Image">
            <IconButton size="small" onClick={() => fileRef.current?.click()} disabled={uploadingImg}>
              {uploadingImg ? <CircularProgress size={16} /> : <IconPhoto size={18} />}
            </IconButton>
          </Tooltip>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(e) => {
              handleInsertImage(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />
          <Tooltip title="Undo">
            <IconButton size="small" onClick={() => editor.chain().focus().undo().run()}>
              <IconArrowBackUp size={18} />
            </IconButton>
          </Tooltip>
          <Tooltip title="Redo">
            <IconButton size="small" onClick={() => editor.chain().focus().redo().run()}>
              <IconArrowForwardUp size={18} />
            </IconButton>
          </Tooltip>
        </Stack>
        <Divider />
        <Box
          sx={{
            p: 2,
            minHeight: 240,
            '& .ProseMirror': {
              outline: 'none',
              minHeight: 210,
              fontSize: '0.95rem',
              lineHeight: 1.65,
            },
            '& .ProseMirror h2': { fontSize: '1.35rem', fontWeight: 700, mt: 2, mb: 1 },
            '& .ProseMirror h3': { fontSize: '1.15rem', fontWeight: 600, mt: 1.5, mb: 0.75 },
            '& .ProseMirror ul': { pl: 3, listStyleType: 'disc' },
            '& .ProseMirror ol': { pl: 3, listStyleType: 'decimal' },
            '& .ProseMirror a': { color: 'primary.main', textDecoration: 'underline' },
          }}>
          <EditorContent editor={editor} />
        </Box>
      </Box>
    </Box>
  );
}
