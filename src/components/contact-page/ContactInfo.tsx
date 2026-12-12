'use client';

import { submitConsultationInquiry } from '@/app/(website)/contact-us/actions';
import type { SiteSettingsContent } from '@/lib/data/types';
import { trackLeadConversion } from '@/lib/tracking/events';
import homeIcon from '@public/images/icons/home.svg';
import mailIcon from '@public/images/icons/mail-open.svg';
import phoneIcon from '@public/images/icons/phone-right.svg';
import gradientThree from '@public/images/ns-img-498.png';
import gradientTwo from '@public/images/ns-img-509.png';
import gradientOne from '@public/images/ns-img-510.png';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

const ContactInfo = ({ settings }: { settings?: SiteSettingsContent | null }) => {
  const officeAddress = settings?.office_address || 'Ashulia School & College Market, Ashulia, Savar, Dhaka, Bangladesh';
  const contactEmail = settings?.email || 'contact@source365.org';
  const phonesDisplay = settings?.phones_display || '01931-623820 / 01408-185323';
  const phoneHref = settings?.primary_phone_href || 'tel:01931623820';
  const waNumber = (settings?.whatsapp_number || '8801931623820').replace(/[^0-9]/g, '');
  const waMessage = encodeURIComponent(
    settings?.whatsapp_message || 'Hello Source 365, I would like to consult about your services',
  );

  const contactInfoItems = [
    {
      id: 1,
      icon: homeIcon,
      title: 'Office Address',
      content: officeAddress,
      gradient: gradientOne,
      gradientClass: 'top-[-187px] left-[174px] -rotate-[78deg]',
    },
    {
      id: 2,
      icon: mailIcon,
      title: 'Email Us',
      content: contactEmail,
      link: `mailto:${contactEmail}`,
      gradient: gradientTwo,
      gradientClass: 'top-[-206px] left-[-36px] rotate-[62deg]',
    },
    {
      id: 3,
      icon: phoneIcon,
      title: 'Call Us Direct',
      content: phonesDisplay,
      link: phoneHref,
      gradient: gradientThree,
      gradientClass: 'top-[-184px] left-[-185px]',
    },
  ];

  const [formData, setFormData] = useState({
    fullname: '',
    number: '',
    email: '',
    service: 'Business Scale-UP',
    message: '',
    companyWebsite: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);

    try {
      const result = await submitConsultationInquiry(
        {
          full_name: formData.fullname,
          phone: formData.number,
          email: formData.email,
          service_of_interest: formData.service,
          project_details: formData.message,
          company_website: formData.companyWebsite,
        },
        waNumber,
      );

      if (!result.ok) {
        setSubmitError(result.error || 'Submission failed.');
      } else {
        if (!formData.companyWebsite.trim()) {
          trackLeadConversion({
            service_of_interest: formData.service,
            source: 'contact_form',
          });
        }
        setSubmittedWhatsappUrl(result.whatsappUrl || `https://wa.me/${waNumber}?text=${waMessage}`);
        setFormData({
          fullname: '',
          number: '',
          email: '',
          service: 'Business Scale-UP',
          message: '',
          companyWebsite: '',
        });
      }
    } catch {
      setSubmitError('Network error submitting request. Please retry or use WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="pt-32 pb-14 sm:pt-36 md:pt-42 md:pb-16 lg:pb-20 xl:pt-[180px] xl:pb-[100px]"
      aria-label="Contact Information and Form">
      <div className="main-container">
        <div className="space-y-[70px]">
          <div className="mx-auto max-w-[720px] space-y-3 text-center">
            <RevealAnimation delay={0.2}>
              <div>
                <span className="badge badge-cyan mb-2">Get in Touch</span>
                <h1 className="text-heading-2 font-medium text-secondary dark:text-accent">
                  Let&apos;s Build Something Extraordinary Together
                </h1>
              </div>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="text-secondary/70 dark:text-accent/70 text-base leading-relaxed">
                Have a project in mind, interested in our Business Scale-UP service, or want to discuss a business
                opportunity? Contact our team today for a tailored consultation.
              </p>
            </RevealAnimation>
          </div>

          <div className="flex flex-col items-center justify-center gap-10 lg:flex-row lg:items-start lg:gap-8 xl:gap-[70px]">
            <div className="flex flex-col gap-6 w-full lg:max-w-[360px]">
              {contactInfoItems.map((item) => (
                <RevealAnimation key={item.id} delay={0.4}>
                  <div className="bg-secondary dark:bg-background-6 relative w-full space-y-4 overflow-hidden rounded-[20px] p-8 text-center shadow-lg">
                    <figure
                      className={`pointer-events-none absolute size-[350px] overflow-hidden select-none opacity-40 ${item.gradientClass}`}>
                      <Image src={item.gradient} alt="Decorative gradient" className="size-full object-cover" />
                    </figure>
                    <figure className="mx-auto size-10 overflow-hidden">
                      <Image src={item.icon} alt={`${item.title} icon`} className="size-full object-cover" />
                    </figure>
                    <div className="space-y-2">
                      <p className="text-heading-6 text-accent font-semibold">{item.title}</p>
                      {item.link ? (
                        <p className="text-accent/80 text-sm">
                          <Link href={item.link} className="hover:underline">
                            {item.content}
                          </Link>
                        </p>
                      ) : (
                        <p className="text-accent/80 text-sm">{item.content}</p>
                      )}
                    </div>
                  </div>
                </RevealAnimation>
              ))}

              <div className="rounded-[20px] bg-[#25D366]/15 border border-[#25D366]/30 p-6 text-center space-y-3">
                <p className="text-sm font-semibold text-secondary dark:text-accent">Need Immediate Assistance?</p>
                <p className="text-xs text-secondary/70 dark:text-accent/70">
                  Connect directly with our senior consultant on WhatsApp.
                </p>
                <a
                  href={`https://wa.me/${waNumber}?text=${waMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-2.5 text-xs font-semibold shadow-md hover:bg-[#20ba5a] transition-colors w-full">
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>
            </div>

            <RevealAnimation
              delay={0.3}
              className="dark:bg-background-6 mx-auto w-full max-w-[847px] rounded-4xl bg-white p-6 md:p-8 lg:p-11 shadow-xl border border-stroke-2 dark:border-stroke-6">
              {submittedWhatsappUrl ? (
                <div className="space-y-5 py-8 text-center" role="status">
                  <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 font-bold text-xl">
                    ✓
                  </div>
                  <h2 className="text-heading-4 font-semibold text-secondary dark:text-accent">
                    Consultation Request Received
                  </h2>
                  <p className="mx-auto max-w-md text-sm text-secondary/75 dark:text-accent/75 leading-relaxed">
                    Thank you! Your inquiry has been logged for our team. Want an instant response right now? Continue
                    directly on WhatsApp with your project details prefilled.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={submittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-md bg-[#25D366] text-white hover:bg-[#20ba5a] rounded-full px-6 py-3 text-sm font-semibold">
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedWhatsappUrl(null)}
                      className="text-sm font-medium text-secondary/70 dark:text-accent/70 hover:text-primary-600 cursor-pointer px-4 py-2">
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Honeypot field invisible to human users */}
                  <input
                    type="text"
                    name="company_website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    value={formData.companyWebsite}
                    onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                    className="hidden"
                  />

                  {submitError ? (
                    <div
                      role="alert"
                      className="rounded-xl border border-primary-500/40 bg-primary-500/10 px-4 py-3 text-sm text-primary-700 dark:text-primary-300">
                      {submitError}
                    </div>
                  ) : null}

                  <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="w-full space-y-2">
                      <label
                        htmlFor="fullname"
                        className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        id="fullname"
                        name="fullname"
                        placeholder="e.g. John Doe"
                        required
                        value={formData.fullname}
                        onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
                        className="dark:border-stroke-7 dark:bg-background-7 border-stroke-3 bg-background-1 text-sm text-secondary dark:text-accent h-[48px] w-full rounded-xl border px-4 focus:outline-none focus:border-primary-500"
                      />
                    </div>

                    <div className="w-full space-y-2">
                      <label
                        htmlFor="number"
                        className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                        Phone / WhatsApp Number
                      </label>
                      <input
                        type="tel"
                        id="number"
                        name="number"
                        placeholder="e.g. 01931-623820"
                        required
                        value={formData.number}
                        onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                        className="dark:border-stroke-7 dark:bg-background-7 border-stroke-3 bg-background-1 text-sm text-secondary dark:text-accent h-[48px] w-full rounded-xl border px-4 focus:outline-none focus:border-primary-500"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="w-full space-y-2">
                      <label htmlFor="email" className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="e.g. contact@yourbusiness.com"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="dark:border-stroke-7 dark:bg-background-7 border-stroke-3 bg-background-1 text-sm text-secondary dark:text-accent h-[48px] w-full rounded-xl border px-4 focus:outline-none focus:border-primary-500"
                      />
                    </div>

                    <div className="w-full space-y-2">
                      <label
                        htmlFor="service"
                        className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                        Service of Interest
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="dark:border-stroke-7 dark:bg-background-7 border-stroke-3 bg-background-1 text-sm text-secondary dark:text-accent h-[48px] w-full rounded-xl border px-4 focus:outline-none focus:border-primary-500">
                        <option value="Business Scale-UP">Business Scale-UP Service</option>
                        <option value="Facebook Boosting">Facebook Post Boosting Service</option>
                        <option value="Web Development">Web Development</option>
                        <option value="App Development">Mobile App Development</option>
                        <option value="SEO">SEO Optimization</option>
                        <option value="SQA">Software Quality Assurance (SQA)</option>
                        <option value="Server-Side Tracking">Server-Side Tracking Setup</option>
                        <option value="Graphics Design">Creative Graphics Design</option>
                        <option value="Business Partnership">Business Partnership / Dollar Exchange</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-tagline-2 text-secondary dark:text-accent block font-medium">
                      Project Details / Inquiries
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your brand, current challenges, and goals..."
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="dark:border-stroke-7 dark:bg-background-7 border-stroke-3 bg-background-1 text-sm text-secondary dark:text-accent w-full rounded-xl border p-4 focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-secondary dark:btn-accent hover:btn-white dark:hover:btn-white-dark btn-lg w-full text-center shadow-lg disabled:opacity-60">
                    {submitting ? 'Submitting Request...' : 'Submit Consultation Request'}
                  </button>
                </form>
              )}
            </RevealAnimation>
          </div>
        </div>
      </div>
    </section>
  );
};

ContactInfo.displayName = 'ContactInfo';
export default ContactInfo;
