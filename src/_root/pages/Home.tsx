import FindACraftsman from '@/components/shared/home/FindACraftsman';
import HeroSection from '@/components/shared/home/HeroSection';
import HowWorksSection from '@/components/shared/home/HowWorksSection';
import PopularServices from '@/components/shared/home/PopularServices';
import QuickLinks from '@/components/shared/home/QuickLinks';
import Register from '@/components/shared/home/Register';
import SearchBusiness from '@/components/shared/home/SearchBusiness';
import React from 'react';

const Home = () => {
  return (
    <main className="">
      <HeroSection />
      <HowWorksSection />
      <PopularServices />
      <FindACraftsman />
      <SearchBusiness />
      <Register />
    </main>
  );
};

export default Home;
