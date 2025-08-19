import { Input } from '@/components/ui/input';
import { homeCategories } from '@/constants';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

const HeroSection = () => {
  return (
    <section className="bg-mainBg flex justify-center lg:flex-none">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 md:px-0 relative lg:w-full">
        <div className="hero-left py-[108px] lg:pl-[64px]">
          {/* Heading */}
          <h1 className=" text-4xl md:text-[58px] font-poppins font-semibold mb-2.5">
            Get the job done!
          </h1>

          {/* Paragraph */}
          <p className="text-[18px] md:text-xl font-poppins font-normal text-[#404C67] max-w-[564px] mb-4">
            Describe the job and{' '}
            <span className="font-semibold">
              receive offers from skilled professionals.
            </span>{' '}
            Free and non-binding.
          </p>

          {/* Search Box */}
          <div className="flex items-center relative mb-12">
            <Input
              placeholder="What do you need to help?"
              className="max-w-[564px] h-[60px] box-border px-4 !text-[16px] text-textGreen placeholder:text-[16px] border-none  focus:!border-none
                  bg-white focus-visible:ring-0 font-poppins rounded-[8px] placeholder:font-poppins placeholder:text-[#757575] shadow-md"
            />
            <button
              type="submit"
              className="absolute right-[18px] p-1.5 bg-lightGreen rounded-full cursor-pointer"
            >
              <ArrowRight className="h-[20px] w-[20px]  text-white" />
            </button>
          </div>

          {/* Icon Grid */}
          <div className="grid grid-cols-3 gap-y-[54px] max-w-[564px] cursor-pointer">
            {homeCategories.map((item, index) => {
              const targetPath =
                item.title === 'All categories'
                  ? '/all-categories'
                  : '/postjob-popup';
              return (
                <Link
                  key={index}
                  to={targetPath}
                  className="w-full flex justify-center"
                >
                  <div className="flex flex-col items-center text-center cursor-pointer">
                    <img
                      src={item.path}
                      alt={item.title}
                      className="h-8 w-8 md:h-9 md:w-9 object-contain"
                    />
                    <span className="mt-3.5 max-w-[145px] text-[14px] md:text-[16px] font-poppins font-normal text-gray-700">
                      {item.title}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="max-w-[500px] relative right-0 2xl:right-[-112px] hidden lg:block">
          <img
            src="/assets/icons/logo-main.svg"
            alt="Logo"
            className="h-[100px] w-9/10 xl:w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
