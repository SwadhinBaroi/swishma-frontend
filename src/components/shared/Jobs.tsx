import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { bids, jobs } from '@/constants';
import { Calendar, Clock3, CircleCheckBig, User } from 'lucide-react';
import Complete from './popup/Complete';
import clsx from 'clsx';
import OpenJobBidders from './OpenJobBidders';
import InProgressBidder from './InProgressBidder';
import CompletedBidder from './CompletedBidder';

export default function Jobs() {
  return (
    <div className=" container mx-auto px-10 py-12">
      <Accordion
        type="single"
        collapsible
        className="w-full space-y-6"
        defaultValue="3"
      >
        {jobs.map((item, index) => (
          <AccordionItem
            value={index + 1}
            key={index}
            className="group bg-background has-focus-visible:border-ring has-focus-visible:ring-ring/50 rounded-md border px-4 py-1 outline-none last:border-b has-focus-visible:ring-[3px] "
          >
            <AccordionTrigger className="py-2 text-[15px] leading-6 hover:no-underline focus-visible:ring-0 cursor-pointer">
              <div className="flex flex-col gap-2 p-5">
                <div>
                  <h2 className="text-3xl font-semibold font-inter mb-4 flex items-center gap-4">
                    {item.jobTitle}
                    <div
                      className={clsx(
                        'flex items-center gap-1 py-1 px-2.5 rounded-full',
                        item.status === 'Completed' &&
                          'bg-[#F3F4F6] text-[#000000]',
                        item.status === 'Open' && 'bg-[#DCFCE7] text-[#057029]',
                        item.status === 'In progress' &&
                          'bg-[#DBEAFE] text-[#1E40C1]'
                      )}
                    >
                      {item.status !== 'Completed' ? (
                        <Clock3 className="h-3.5 w-3.5" />
                      ) : (
                        <CircleCheckBig className="h-3.5 w-3.5" />
                      )}

                      <p className="font-inter text-sm font-normal">
                        {item.status}
                      </p>
                    </div>
                  </h2>
                </div>
                <p className="text-xl font-normal font-inter text-[#3C3C3C] mb-2.5">
                  {' '}
                  {item.jobDesc}{' '}
                </p>
                <div className="flex gap-5 font-normal">
                  <div className="flex text-[#727272] gap-2 ">
                    <Calendar className="h-5 w-5" />
                    <p> Posted: {item.postDate} </p>
                  </div>
                  <div className="flex text-[#727272] gap-2">
                    <User className="h-5 w-5" />
                    <p> {item.noOfBids} Bids </p>
                  </div>
                </div>
              </div>
            </AccordionTrigger>
            <div
              data-state="closed"
              className="h-px bg-white w-full group-data-[state=open]:bg-gray-300 transition-colors"
            ></div>
            <AccordionContent className="text-muted-foreground pb-2 flex flex-col gap-6">
              {item.status === 'Open' && <OpenJobBidders />}
              {item.status === 'In progress' && <InProgressBidder />}
              {item.status === 'Completed' && <CompletedBidder />}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
