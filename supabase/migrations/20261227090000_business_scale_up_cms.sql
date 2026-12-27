-- Business Scale-Up CMS: page-specific testimonials and central FAQ seed.
alter table public.partner_stories
  add column if not exists show_on_business_scale_up boolean not null default false;

insert into public.faq_categories (slug, title, display_order, is_active)
values ('business-scale-up', 'Business Scale-Up', 99, true)
on conflict (slug) do update
set title = excluded.title, is_active = true;

with category as (
  select id from public.faq_categories where slug = 'business-scale-up'
), seed(display_order, question, answer) as (
  values
    (1, 'Is the ad budget included in the ৳15K / ৳42K / ৳85K package fee?', 'No. The package fee covers our complete marketing management, dedicated manager leadership, tailored strategy, content calendar, copywriting, and daily ad optimization. Ad spend is paid directly to Meta or Google through your own payment card, giving you 100% financial transparency and control.'),
    (2, 'How does the "Ads Kill" and "Ads Scale" protocol protect my budget?', 'We never let underperforming ads burn money unchecked. Our team continuously tracks metrics like CTR, CPC, and ROAS. If a campaign or creative fails to hit benchmark KPIs within 24–48 hours, it is paused (Ads Kill). When a winning offer is identified, we methodically increase budget allocation to maximize return (Ads Scale).'),
    (3, 'How do I communicate with my dedicated Marketing Manager?', 'You get direct access through a dedicated WhatsApp communication group for real-time messaging, daily performance updates, and instant creative feedback. Additionally, we schedule structured monthly and weekly strategic review meetings to align on business milestones.'),
    (4, 'Who provides the graphics, videos, and copywriting for our campaigns?', 'Our team crafts high-converting commercial copywriting and creative briefs tailored to your audience. We collaborate closely with you to leverage your product photos and videos, optimizing and structuring them into high-converting ad assets.'),
    (5, 'Can I start with the 1-Month plan and upgrade to 3 Months later?', 'Yes! Many clients start with the 1-Month validation cycle (৳15K) to test channels and immediately upgrade to the 3-Month package (৳42K) within the first 14 days, crediting their initial payment toward the full scale-up engine.')
)
insert into public.faq_items (category_id, display_order, question, answer, is_published)
select category.id, seed.display_order, seed.question, seed.answer, true
from category cross join seed
where not exists (
  select 1 from public.faq_items existing
  where existing.category_id = category.id and existing.question = seed.question
);

update public.partner_stories
set show_on_business_scale_up = true
where is_published = true;
