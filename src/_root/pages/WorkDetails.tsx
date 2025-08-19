import WorkDescription from '@/components/shared/WorkDescription';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { typesOfWorkers } from '@/constants/works';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
type BodyDetail = {
  title: string;
  desc?: string[];
  arrayInfoCustom?: string[];
  arrayInfo?: string[];
  image?: string;
  quote?: string;
};

// Define the main plumber content type
type PageContent = {
  key: string;
  title: string;
  desc: string;
  image: string;
  points: string[];
  details: BodyDetail[];
};

const WorkDetails = () => {
  const { works } = useParams<{ works: string }>();
  const [selectedWork, setSelectedWork] = useState<PageContent | undefined>();

  useEffect(() => {
    const workerData = typesOfWorkers.find(
      (worker: PageContent) => worker.key === works
    );

    setSelectedWork(workerData);
  }, []);
  console.log(works);

  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="mx-32 mt-5">
        <div className="h-[490px]  flex relative">
          <div className="bg-mainBg flex-1 relative">
            <div className=" h-full px-12 lg:!pr-20">
              <div className=" w-[75%] flex h-full flex-col justify-center">
                <h2 className="text-2xl font-semibold font-roboto font text-blackBold mb-3 ">
                  {selectedWork?.title}
                </h2>
                <p className="font-normal font-poppins text-base text-blackBold mb-4">
                  {selectedWork?.desc}
                </p>
                <div>
                  {selectedWork?.points &&
                    selectedWork?.points.map((itm, idx) => (
                      <div key={idx} className="flex gap-2">
                        <span className="font-normal font-poppins text-base text-[#3960BF]">
                          ✓
                        </span>
                        <p className="font-normal font-poppins text-base text-blackBold mb-2">
                          {' '}
                          {itm}{' '}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            </div>
            <div>
              <img
                src="/assets/icons/tic_second.svg"
                alt="tic"
                className="absolute top-2/3 left-1/2 "
              />
            </div>
          </div>
          <div className="h-full basis-[33.5%]">
            <img
              src={selectedWork?.image}
              alt="background"
              className="h-full"
            />
            l{' '}
          </div>
          <div className="w-2/5 flex flex-col items-center md:flex-none absolute left-1/2 top-1/2 -translate-y-1/2 bg-white px-5 py-8">
            <h3 className="text-center font-semibold font-roboto text-[24px] pb-2">
              What do you need help with?
            </h3>
            <Input
              placeholder="Heading"
              className=" h-[55px] px-[13.08px] pr-[45px] !text-[20px] text-textGreen placeholder:text-placeholder border   bg-white focus-visible:ring-0  rounded-[4px] placeholder:font-normal mb-5 font-roboto placeholder:font-roboto placeholder:text-[16px] "
            />
            <Textarea
              placeholder="Description"
              className=" min-h-[120px] px-4 py-5 !text-[20px] text-textGreen placeholder:text-placeholder  border  bg-white focus-visible:ring-0  rounded-[4px]  mb-5 placeholder:font-normal  font-roboto placeholder:font-roboto placeholder:text-[16px]"
            />
            <Button
              type="submit"
              className=" w-full md:h-[55px]   h-[50px] font-roboto font-medium text-[18px] md:text-[20px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors rounded-[4px] "
            >
              Next
            </Button>
          </div>
        </div>
        <div className="flex">
          <div className="flex-2/3 px-12 pt-12 pb-25">
            <WorkDescription data={selectedWork?.details} />
            <div className="mt-20 bg-mainBg p-10">
              <h2 className="text-2xl font-semibold font-roboto font text-blackBold mb-3">
                Find skilled {selectedWork?.key}s
              </h2>
              <p className="font-normal font-poppins text-base text-blackBold mb-4">
                Register the job with Swish.ma
              </p>
              <Button
                type="submit"
                className="w-[220px]  md:h-[55px]   h-[50px] font-roboto font-normal text-[18px] md:text-[20px] bg-lightGreen hover:bg-[#79c491] active:bg-[#4fa56b] transition-colors rounded-[4px] "
              >
                Get Started
              </Button>
            </div>
          </div>
          <div className="flex-1/3">
            <p></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkDetails;
