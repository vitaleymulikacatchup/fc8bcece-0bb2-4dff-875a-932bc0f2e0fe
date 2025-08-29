"use client";
import BillboardHero from '@/components/sections/layouts/hero/BillboardHero';
import SplitAbout from '@/components/sections/layouts/about/SplitAbout';
import CentralFAQ from '@/components/sections/layouts/faq/CentralFAQ';
import VerticalCardRoadmap from '@/components/sections/layouts/roadmap/VerticalCardRoadmap';
import NumberGridTokenomics from '@/components/sections/layouts/tokenomics/NumberGridTokenomics';
import FooterBase from '@/components/footer/FooterBase';

export default function Home() {
  return (
    <div>
      <BillboardHero title="Welcome to MemeCoin Playground" subtitle="Join the fun and dive into the meme coin world!" />
      <SplitAbout description="MemeCoin Playground is your hub for everything meme tokens! Participate, learn about our tokenomics, and engage with our community!" />
      <VerticalCardRoadmap title="Process Overview" items={[{ title: 'Phase 1', description: 'Research & Community Engagement', image: '/images/placeholder1.avif' }, { title: 'Phase 2', description: 'Token Launch & Promotion', image: '/images/placeholder2.avif' }, { title: 'Phase 3', description: 'Community Development', image: '/images/placeholder3.avif' }]} />
      <NumberGridTokenomics title="Tokenomics Overview" description="Key stats for our ecosystem." kpiItems={[{ value: '1M+', description: 'Total Supply' }, { value: '500K', description: 'Market Cap' }, { value: '70%', description: 'Circulating Supply' }]} />
      <CentralFAQ items={[{ title: 'What is MemeCoin?', content: 'MemeCoin is a community-driven token inspired by memes.' }, { title: 'How can I buy MemeCoin?', content: 'You can buy MemeCoin via popular exchanges.' }, { title: 'Where can I find updates?', content: 'Updates can be found on our social media channels.' }, { title: 'What are the benefits of holding MemeCoin?', content: 'Holding MemeCoin grants you access to exclusive community rewards.' }]} />
      <FooterBase logoSrc='/images/logo.svg' logoWidth={120} logoHeight={40} columns={[{ title: 'Community', items: [{ label: 'Join Us', onClick: () => {} }, { label: 'Twitter', onClick: () => {} }, { label: 'Discord', onClick: () => {} }] }, { title: 'More', items: [{ label: 'About', onClick: () => {} }, { label: 'Contact', onClick: () => {} }, { label: 'Privacy', onClick: () => {} }] }, { title: 'Help', items: [{ label: 'FAQ', onClick: () => {} }, { label: 'Support', onClick: () => {} }, { label: 'Terms', onClick: () => {} }] }]} copyrightText='© 2023 MemeCoin Playground, All Rights Reserved.' onPrivacyClick={() => {}} />
    </div>
  );
}