import { Button } from '@/components/ui/button';
import { howItWorks } from '@/constants';
import React from 'react';
import { Link } from 'react-router';

const HowWorksSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 mt-20 mb-32.5 text-center">
      <h2 className="text-3xl md:text-4xl font-semibold font-poppins mb-15 text-blackBold">
        How Swish.ma works
      </h2>

      <div className="flex flex-col md:flex-row md:justify-center items-center gap-9 md:gap-3 lg:!gap-9 mb-10">
        {howItWorks.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center max-w-[360px] md:w-[300px] lg:!w-[360px] gap-4"
          >
            <div className="w-full flex items-center justify-start gap-2">
              <img
                src={item.icon}
                alt={item.title}
                className="w-[58px] h-[62px]"
              />
              <h3 className="text-[18px] font-poppins font-semibold mb-2 text-blackBold">
                {item.title}
              </h3>
            </div>
            <p className="text-[16px] font-poppins font-normal text-grayNormal text-start">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
      <Link to="/post-job">
        <Button
          variant="ghost"
          className="font-semibold font-poppins text-[18px] py-[27px] px-[66px] rounded-[4px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors text-textWhite hover:text-textWhite cursor-pointer"
        >
          Post Job
        </Button>
      </Link>
    </section>
  );
};

export default HowWorksSection;
