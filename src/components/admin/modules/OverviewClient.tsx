'use client';

import React from 'react';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import {
  IconArrowRight,
  IconArticle,
  IconBriefcase,
  IconInbox,
  IconSparkles,
} from '@tabler/icons-react';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import type { ConsultationInquiryRow } from '@/lib/data/types';

interface OverviewProps {
  counts: {
    totalInquiries: number;
    newInquiries: number;
    publishedPortfolio: number;
    publishedBlogs: number;
  };
  recentInquiries: ConsultationInquiryRow[];
}

const STATUS_COLOR = {
  new: 'primary',
  contacted: 'info',
  qualified: 'success',
  closed: 'default',
  archived: 'default',
} as const;

export default function OverviewClient({ counts, recentInquiries }: OverviewProps) {
  const kpis = [
    {
      label: 'Total Inquiries',
      value: counts.totalInquiries,
      sub: 'All consultation requests',
      icon: IconInbox,
      color: '#5D87FF',
      bg: '#ECF2FF',
      href: '/admin/inquiries',
    },
    {
      label: 'New Leads',
      value: counts.newInquiries,
      sub: 'Awaiting first response',
      icon: IconSparkles,
      color: '#E11D48',
      bg: '#FFF1F2',
      href: '/admin/inquiries',
    },
    {
      label: 'Portfolio Projects',
      value: counts.publishedPortfolio,
      sub: 'Live on showcase & home',
      icon: IconBriefcase,
      color: '#13DEB9',
      bg: '#E6FFFA',
      href: '/admin/portfolio',
    },
    {
      label: 'Published Articles',
      value: counts.publishedBlogs,
      sub: 'Live blog posts',
      icon: IconArticle,
      color: '#FFAE1F',
      bg: '#FEF5E5',
      href: '/admin/blogs',
    },
  ];

  return (
    <PageContainer title="Overview — Source 365 Admin" description="CMS Overview & KPIs">
      <Grid container spacing={3}>
        {kpis.map((item) => {
          const IconComp = item.icon;
          return (
            <Grid key={item.label} size={{ xs: 12, sm: 6, lg: 3 }}>
              <Card
                component={Link}
                href={item.href}
                sx={{
                  display: 'block',
                  p: 0,
                  transition: 'transform 0.15s ease',
                  '&:hover': { transform: 'translateY(-2px)' },
                }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="subtitle2" color="textSecondary">
                        {item.label}
                      </Typography>
                      <Typography variant="h2" mt={1} sx={{ fontVariantNumeric: 'tabular-nums' }}>
                        {item.value}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" mt={0.5}>
                        {item.sub}
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        bgcolor: item.bg,
                        color: item.color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      <IconComp size={24} />
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}

        <Grid size={{ xs: 12, lg: 8 }}>
          <DashboardCard
            title="Recent Consultation Inquiries"
            subtitle="Latest prospective client leads submitted on Contact Us"
            action={
              <Button
                component={Link}
                href="/admin/inquiries"
                size="small"
                variant="outlined"
                endIcon={<IconArrowRight size={16} />}>
                View All
              </Button>
            }>
            {recentInquiries.length === 0 ? (
              <Typography color="textSecondary" py={3}>
                No inquiries received yet. Submissions from /contact-us appear here automatically.
              </Typography>
            ) : (
              <Box sx={{ overflowX: 'auto' }}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Service</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentInquiries.map((inq) => (
                      <TableRow key={inq.id} hover>
                        <TableCell>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {inq.full_name}
                          </Typography>
                          <Typography variant="body2" color="textSecondary">
                            {inq.phone}
                          </Typography>
                        </TableCell>
                        <TableCell>{inq.service_of_interest}</TableCell>
                        <TableCell>
                          <Chip label={inq.status.toUpperCase()} size="small" color={STATUS_COLOR[inq.status]} />
                        </TableCell>
                        <TableCell>{new Date(inq.created_at).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            )}
          </DashboardCard>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <DashboardCard title="Quick Actions" subtitle="Jump straight into daily content tasks">
            <Stack spacing={1.5}>
              <Button component={Link} href="/admin/portfolio" variant="contained" color="primary" fullWidth>
                Manage Portfolio Projects
              </Button>
              <Button component={Link} href="/admin/blogs" variant="outlined" fullWidth>
                Publish New Blog Article
              </Button>
              <Button component={Link} href="/admin/testimonials" variant="outlined" fullWidth>
                Update Partner Video Stories
              </Button>
              <Button component={Link} href="/admin/site-content" variant="outlined" fullWidth>
                Edit Stats, Logos &amp; About Content
              </Button>
              <Button component={Link} href="/admin/faqs" variant="outlined" fullWidth>
                Manage FAQ Categories &amp; Q&amp;A
              </Button>
            </Stack>
          </DashboardCard>
        </Grid>
      </Grid>
    </PageContainer>
  );
}
