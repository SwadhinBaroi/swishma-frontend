import { Input } from '@/components/ui/input';
import { homeCategories } from '@/constants';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

const PostJob = () => {
  return (
    <section className="w-full bg-mainBg pt-10 pb-30 md:pb-51.5">
      <div className="flex flex-col items-center justify-center max-w-[914px] mx-auto  relative">
        {/* Paragraph */}
        <p className="text-[18px] md:text-xl font-poppins font-normal text-[#404C67] max-w-[564px] mb-2.5 w-8/10 md:w-auto text-center">
          Select category to post your job{' '}
          <span className="font-semibold">- Completely free</span>
        </p>

        {/* Search Box */}
        <div className="flex items-center relative mb-11 w-9/10 md:w-auto">
          <Input
            placeholder="What do you need to help?"
            className="w-full md:w-[564px] h-[60px] box-border px-4 !text-[16px] text-textGreen placeholder:text-[16px] border-none  focus:!border-none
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-8.5 cursor-pointer w-full ">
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
                <div className=" flex flex-col items-center justify-center text-center w-[282px] h-[142px] bg-white rounded-[10px] hover:bg-[#eef8f1] hover:border hover:border-white transition-colors">
                  <img
                    src={item.path}
                    alt={item.title}
                    className="h-8 w-8 md:h-9 md:w-9 object-contain"
                  />
                  <span className="mt-3.5 max-w-[145px] text-[14px] md:text-[16px] font-poppins font-normal text-lightGreen">
                    {item.title}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PostJob;
