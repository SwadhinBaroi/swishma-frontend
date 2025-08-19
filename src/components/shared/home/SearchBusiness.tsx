import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import React from 'react';

const SearchBusiness = () => {
  return (
    <section className="relative max-w-[1152px] w-9/10 lg:w-[1152px] mx-auto mt-[80px] lg:mt-[150px] mb-20 lg:mb-[232px] lg:p-10 py-10 flex flex-col items-center justify-center bg-mainBg rounded-[8px]">
      <img
        src="/assets/icons/SearchBusiness/top.svg"
        alt="Top Cornor"
        className="absolute right-0 top-0 "
      />
      <img
        src="/assets/icons/SearchBusiness/bottom.svg"
        alt="Bottom Cornor"
        className="absolute bottom-0 left-0"
      />
      <img
        src="/assets/icons/SearchBusiness/arrow.svg"
        alt="Arrow"
        className="absolute top-32 right-32 hidden lg:inline-block"
      />
      {/* Title */}
      <h2 className="text-[28px] md:text-[36px] font-semibold font-poppins lg:text-start text-center mt-6 mb-5 w-full relative z-50">
        Search for a business
      </h2>
      {/* Description */}
      <div className="flex w-full lg:justify-start justify-center">
        <p className=" text-gray-600 mb-6 max-w-[450px] inline-block text-[16px] md:text-[18px] font-normal font-poppins text-center lg:text-start">
          If you want to quickly find some relevant companies near you, you can
          search directly here.
        </p>
      </div>
      {/* Search Inputs */}
      <div className="flex gap-5 lg:gajp-2 lg:bg-white p-2 rounded-lg lg:shadow mb-6 relative z-50 lg:flex-row flex-col bg-transparent shadow-none px-5">
        <div className="relative">
          <Input
            type="text"
            placeholder="What do you need help with?"
            className="md:w-[385px] lg:h-[48px]  md:h-[55px] h-[50px] px-[13.08px] pl-[45px] !text-[20px] text-textGreen placeholder:text-[#757575] placeholder:text-[16px] border-none focus:border-blue-500 focus:!border-none bg-white focus-visible:ring-0 font-inter rounded-[4px] placeholder:font-normal shadow-none placeholder:font-poppins"
          />
          <img
            src="/assets/icons/SearchBusiness/hammar.svg"
            alt="hammar"
            className="absolute top-[14px] left-3"
          />
        </div>
        <div className="relative">
          <Input
            type="text"
            placeholder="Where will the job be done?"
            className="md:w-[385px] lg:h-[48px]  md:h-[55px] h-[50px] px-[13.08px] pl-[45px] !text-[20px] text-textGreen placeholder:text-[#757575] placeholder:text-[16px] border-none focus:border-blue-500 focus:!border-none bg-white focus-visible:ring-0 font-inter rounded-[4px] placeholder:font-normal shadow-none placeholder:font-poppins"
          />
          <img
            src="/assets/icons/SearchBusiness/pin.svg"
            alt="hammar"
            className="absolute top-[14px] left-3"
          />
        </div>
        <Button
          type="submit"
          className="lg:!w-[262px] lg:h-[48px] md:w-[385px] md:h-[55px] h-[50px] font-poppins font-semibold text-[20px] md:text-[18px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors rounded-[4px] "
        >
          Find a company
        </Button>
      </div>
    </section>
  );
};

export default SearchBusiness;
