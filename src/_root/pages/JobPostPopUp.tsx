import * as React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

import { Dot } from 'lucide-react';

import { cn } from '@/lib/utils';
import AboutThePage from '@/components/shared/popup/AboutThePage';
import Value from '@/components/shared/popup/Value';
import ContactInfo from '@/components/shared/popup/ContactInfo';
import Complete from '@/components/shared/popup/Complete';

const JobPostPopUp = () => {
  const [step, setStep] = React.useState(1);
  const totalSteps = 4;

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const progress = (step / totalSteps) * 100;

  return (
    <div className="w-full bg-mainBg">
      <div className="pt-22.5 pb-57 ">
        <div className="max-w-[745px] w-[400px] md:w-auto mx-auto pt-20 pb-15 px-3 md:px-21 relative bg-white rounded-[4px] shadow-md">
          {/* Progress Bar */}
          <div className="relative">
            <Progress
              value={progress}
              className="mb-3 w-[300px ] md:w-[540px] mx-auto bg-[#EBEBEB] text-lightGreen"
            />
            <Dot
              className={cn(
                'absolute h-20 w-20 left-14 md:left-28 -top-9 transition-colors',
                step >= 1 ? 'text-[#137E36]' : 'text-[#CFD2D9]'
              )}
            />
            <Dot
              className={cn(
                'absolute h-20 w-20 left-37 md:left-62 -top-9 transition-colors',
                step >= 2 ? 'text-[#137E36]' : 'text-[#CFD2D9]'
              )}
            />
            <Dot
              className={cn(
                'absolute h-20 w-20 left-60 md:left-96 -top-9 transition-colors',
                step >= 3 ? 'text-[#137E36]' : 'text-[#CFD2D9]'
              )}
            />
          </div>

          {/* Tabs */}
          <Tabs
            value={`step-${step}`}
            onValueChange={(val) => setStep(Number(val.split('-')[1]))}
          >
            <TabsList className="mb-6">
              <TabsTrigger
                value="step-1"
                className="absolute top-13 left-4 md:left-30 cursor-pointer text-[15px] md:text-[16px] font-medium font-roboto text-blackBold"
              >
                About the job
              </TabsTrigger>
              <TabsTrigger
                value="step-2"
                className="absolute top-13 left-34 md:left-72 cursor-pointer text-[15px] md:text-[16px] font-medium font-roboto text-blackBold"
              >
                Value
              </TabsTrigger>
              <TabsTrigger
                value="step-3"
                className="absolute top-13 left-51 md:left-99.5 cursor-pointer text-[15px] md:text-[16px] font-medium font-roboto text-blackBold"
              >
                Contact Info
              </TabsTrigger>
              <TabsTrigger
                value="step-4"
                className="absolute top-13 left-77 md:left-135.5 cursor-pointer text-[15px] md:text-[16px] font-medium font-roboto text-blackBold"
              >
                Complete
              </TabsTrigger>
            </TabsList>
            {/* Step 1 */}
            <TabsContent value="step-1">
              <AboutThePage handleNextFn={handleNext} />
            </TabsContent>

            {/* Step 2 */}
            <TabsContent value="step-2">
              <Value handleNextFn={handleNext} />
            </TabsContent>

            {/* Step 3 */}
            <TabsContent value="step-3">
              <ContactInfo handleNextFn={handleNext} />
            </TabsContent>
            <TabsContent value="step-4">
              <Complete handleNextFn={handleNext} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default JobPostPopUp;
