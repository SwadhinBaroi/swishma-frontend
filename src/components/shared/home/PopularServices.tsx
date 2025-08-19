import { services } from '@/constants';
import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Link } from 'react-router';

const PopularServices = () => {
  return (
    <section className="max-w-7xl lg:w-[1152px] lg:!mx-auto md:mx-10 mt-20 mb-37.5 text-center">
      {/* Title */}
      <h2 className="text-3xl md:text-4xl font-semibold font-poppins mb-15">
        Popular Services
      </h2>

      {/* Grid */}
      <div className="md:grid lg:!grid-cols-4 md:grid-cols-3 gap-2 hidden">
        {services.map((service, index) => (
          <Link to={service.path} key={index}>
            <div className="lg:max-w-[282px] h-[141px] bg-mainBg hover:bg-[#fcfefd] transition-colors border rounded-[8px] flex flex-col items-center justify-center cursor-pointer">
              <img src={service.icon} alt={service.title} className="mb-4" />
              <p className="font-poppins font-semibold text-[16px] text-lightGreen">
                {service.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
      <div className="block md:hidden">
        <Carousel>
          <CarouselContent className="px-20 gap-4">
            {services.map((service, index) => (
              <CarouselItem
                key={index}
                className="py-17 pl-0 bg-mainBg hover:bg-[#fcfefd] transition-colors border rounded-[8px] flex flex-col items-center justify-center cursor-pointer"
              >
                <img
                  src={service.icon}
                  alt={service.title}
                  className="mb-4 w-[50px] h-[60px]"
                />
                <p className="font-poppins font-semibold text-[20px] text-lightGreen">
                  {service.title}
                </p>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default PopularServices;

// grid-cols-4
