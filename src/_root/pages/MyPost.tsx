import Combobox from '@/components/shared/Combobox';
import Jobs from '@/components/shared/Jobs';
import { statusOptions, sortOptions } from '@/constants';

const MyPost = () => {
  return (
    <div className="">
      <section className="bg-mainBg max-w-975/1000 mx-auto mt-15 py-16">
        <div className="flex items-center justify-center relative w-full">
          <div className="lg:max-w-5/12 md:max-w-6/10 max-w-8/10 w-full">
            {/* Heading */}
            <h1 className=" text-3xl md:text-4xl font-roboto font-semibold text-center text-blackBold mb-10">
              My Post
            </h1>

            <div className="flex relative w-full">
              <img
                src="/assets/icons/filter.svg"
                alt="filter"
                className="hidden md:block absolute -left-16 top-3"
              />
              <div className="flex w-full gap-6">
                <Combobox options={statusOptions} />
                <Combobox options={sortOptions} />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Jobs />
    </div>
  );
};

export default MyPost;
