'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { IconExternalLink } from '@tabler/icons-react';
import AdminFeedbackSnackbar, { type FeedbackState } from '@/components/admin/AdminFeedbackSnackbar';
import DashboardCard from '@/components/admin/modernize/shared/DashboardCard';
import PageContainer from '@/components/admin/modernize/shared/PageContainer';
import type {
  HomeAuditContent,
  HomeCtaContent,
  HomeHeroContent,
  HomeOverviewContent,
  HomeProcessContent,
  HomeServicesContent,
  HomeWhyUsContent,
  WhyUsMediaContent,
} from '@/lib/data/types';
import AuditTab from './home-editor/AuditTab';
import CtaTab from './home-editor/CtaTab';
import HeroTab from './home-editor/HeroTab';
import OverviewTab from './home-editor/OverviewTab';
import ProcessTab from './home-editor/ProcessTab';
import ServicesTab from './home-editor/ServicesTab';
import WhyUsTab from './home-editor/WhyUsTab';

export type HomeTabKey =
  | 'hero'
  | 'services'
  | 'process'
  | 'overview'
  | 'why-us'
  | 'audit'
  | 'cta';

interface HomePageClientProps {
  hero: HomeHeroContent;
  services: HomeServicesContent;
  process: HomeProcessContent;
  overview: HomeOverviewContent;
  whyUs: HomeWhyUsContent;
  whyUsMedia: WhyUsMediaContent;
  audit: HomeAuditContent;
  cta: HomeCtaContent;
}

export default function HomePageClient(props: HomePageClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<HomeTabKey>('hero');
  const [feedback, setFeedback] = useState<FeedbackState>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleFeedback = (message: string, severity: 'success' | 'error' = 'success') => {
    setFeedback({ open: true, message, severity });
  };

  const handleSaved = () => {
    router.refresh();
  };

  return (
    <PageContainer title="Home Page — Source 365 Admin">
      <DashboardCard
        title="Home Page Sections"
        subtitle="Manage every section on the live homepage with instant Next.js 16 & Cloudflare KV cache invalidation."
        action={
          <Button
            component={Link}
            href="/"
            target="_blank"
            variant="outlined"
            size="small"
            endIcon={<IconExternalLink size={15} />}>
            View Live Home
          </Button>
        }>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs
            value={tab}
            onChange={(_, v) => setTab(v as HomeTabKey)}
            variant="scrollable"
            scrollButtons="auto">
            <Tab label="Hero" value="hero" />
            <Tab label="Services" value="services" />
            <Tab label="Growth Process" value="process" />
            <Tab label="About Overview" value="overview" />
            <Tab label="Why Source 365" value="why-us" />
            <Tab label="Digital Audit" value="audit" />
            <Tab label="Closing CTA" value="cta" />
          </Tabs>
        </Box>

        {tab === 'hero' && (
          <HeroTab
            initialData={props.hero}
            onFeedback={handleFeedback}
            onSaved={handleSaved}
          />
        )}
        {tab === 'services' && (
          <ServicesTab
            initialData={props.services}
            onFeedback={handleFeedback}
            onSaved={handleSaved}
          />
        )}
        {tab === 'process' && (
          <ProcessTab
            initialData={props.process}
            onFeedback={handleFeedback}
            onSaved={handleSaved}
          />
        )}
        {tab === 'overview' && (
          <OverviewTab
            initialData={props.overview}
            onFeedback={handleFeedback}
            onSaved={handleSaved}
          />
        )}
        {tab === 'why-us' && (
          <WhyUsTab
            initialData={props.whyUs}
            initialMedia={props.whyUsMedia}
            onFeedback={handleFeedback}
            onSaved={handleSaved}
          />
        )}
        {tab === 'audit' && (
          <AuditTab
            initialData={props.audit}
            onFeedback={handleFeedback}
            onSaved={handleSaved}
          />
        )}
        {tab === 'cta' && (
          <CtaTab
            initialData={props.cta}
            onFeedback={handleFeedback}
            onSaved={handleSaved}
          />
        )}
      </DashboardCard>

      <AdminFeedbackSnackbar
        feedback={feedback}
        onClose={() => setFeedback((prev) => ({ ...prev, open: false }))}
      />
    </PageContainer>
  );
}
