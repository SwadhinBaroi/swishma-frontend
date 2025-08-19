import { craftsmenInfo } from '@/constants';
import { Link } from 'react-router';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const FindACraftsman = () => {
  return (
    <section className="pt-24 pb-34 bg-mainBg relative">
      <img
        src="/assets/icons/findCraftman/topElement.svg"
        alt="Top Cornor"
        className="absolute right-0 top-5 z-10"
      />
      <img
        src="/assets/icons/findCraftman/bottomElement.svg"
        alt="Bottom Cornor"
        className="absolute bottom-[0px]"
      />
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <h2 className="text-[28px] md:text-4xl font-semibold font-poppins text-blackBold z-50 relative">
          A fast and safe way to find a craftsman
        </h2>
        <p className="text-grayNormal mt-4 font-poppins font-normal text-[16px] md:text-[18px]">
          At Swish.ma, we review the companies on the service regularly. We have
          also made it easier for you to ensure that you have chosen the best
          company for your project:
        </p>
      </div>

      {/* Cards */}
      <div className="lg:flex justify-center items-center gap-9 hidden">
        {craftsmenInfo.map((card, idx) => (
          <div
            key={idx}
            className="bg-white shadow-lg rounded-xl px-6 py-8 flex flex-col items-start  lg:max-w-[360px] lg:h-[290px]"
          >
            <img src={card.icon} alt={card.title} className="w-8 h-8 mb-4" />
            <h3 className="text-lg font-poppins font-semibold mb-2 text-blackBold">
              {card.title}
            </h3>
            <p className=" text-[16px] font-poppins font-normal text-grayNormal">
              {card.details}
            </p>
            <Link
              to="/"
              className="mt-2 text-lightGreen font-semibold font-poppins text-[18px]"
            >
              Read more
            </Link>
          </div>
        ))}
      </div>
      <div className="block lg:hidden">
        <Carousel>
          <CarouselContent className="md:px-40 px-10 gap-4">
            {craftsmenInfo.map((card, idx) => (
              <CarouselItem
                key={idx}
                className="bg-white rounded-xl px-6 py-8 flex flex-col items-start md:h-[250px]  lg:max-w-[360px] lg:h-[290px]"
              >
                <img
                  src={card.icon}
                  alt={card.title}
                  className="w-8 h-8 mb-4"
                />
                <h3 className="text-lg font-poppins font-semibold mb-2 text-blackBold">
                  {card.title}
                </h3>
                <p className=" text-[16px] font-poppins font-normal text-grayNormal">
                  {card.details}
                </p>
                <Link
                  to="/"
                  className="mt-2 text-lightGreen font-semibold font-poppins text-[18px]"
                >
                  Read more
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default FindACraftsman;
