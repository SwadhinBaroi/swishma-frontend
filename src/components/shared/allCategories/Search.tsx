import { Input } from '@/components/ui/input';
import { ArrowRight } from 'lucide-react';
import React from 'react';
import ShowingCategories from './ShowingCategories';

const Search = () => {
  return (
    <>
      <section className="bg-mainBg max-w-975/1000 mx-auto mt-15 py-16">
        <div className="flex items-center justify-center relative w-full">
          <div className="">
            {/* Heading */}
            <h1 className=" text-3xl md:text-4xl font-roboto font-semibold text-center text-blackBold mb-2">
              All categories
            </h1>

            {/* Paragraph */}
            <p className="max-w-[580px] text-[15px] md:text-[16px]  font-roboto font-normal text-[#283554] text-center mb-11 mx-2 md:mx-0">
              Below you will find an overview of everything Swish.ma can help
              you with. On these links you will find more information about the
              various services.
            </p>

            {/* Search Box */}
            <div className="flex items-center relative mb-12 mx-2 md:mx-0">
              <Input
                placeholder="What do you need to help?"
                className="max-w-[580px] h-[60px] box-border px-4 !text-[16px] text-textGreen placeholder:text-[16px] border-none  focus:!border-none
                  bg-white focus-visible:ring-0 font-poppins rounded-[8px] placeholder:font-poppins placeholder:text-[#757575] shadow-md"
              />
              <button
                type="submit"
                className="absolute right-[18px] p-1.5 bg-lightGreen rounded-full cursor-pointer"
              >
                <ArrowRight className="h-[20px] w-[20px]  text-white" />
              </button>
            </div>
          </div>
        </div>
      </section>
      <ShowingCategories />
    </>
  );
};

export default Search;
