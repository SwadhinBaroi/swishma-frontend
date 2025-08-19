import { bids } from '@/constants';
import clsx from 'clsx';
import { Check, MessageCircle, X } from 'lucide-react';
import React from 'react';

const OpenJobBidders = () => {
  return (
    <>
      <h2 className="text-2xl font-inter font-semibold text-black mt-5 mb-2">
        Bidders ({bids.length})
      </h2>
      {bids.map((item, index) => (
        <div
          key={index}
          className="p-3 bg-mainBg  border rounded-lg text-lg font-normal font-inter px-7"
        >
          <div className="flex flex-col gap-2">
            <div className="flex justify-between py-2">
              <div className="flex gap-2 items-center">
                <img
                  src="/assets/images/profilePic1.webp"
                  alt="profile-pic"
                  className="h-10 w-10 rounded-full"
                />
                <h2 className="text-2xl font-inter font-semibold text-black">
                  {' '}
                  {item.bidderName}{' '}
                </h2>
              </div>
              <h2 className="text-3xl font-poppins font-semibold text-lightGreen">
                {' '}
                {item.bidAmount}{' '}
              </h2>
            </div>

            <p>{item.description}</p>
            <div className="flex gap-7">
              <p> Timeline: {item.timeline}</p>
              <p> Placed: {item.placedDate}</p>
            </div>
            <div className="flex gap-5">
              {item?.actions.map((action, index) => (
                <div
                  key={index}
                  className={clsx(
                    'flex items-center gap-1 justify-center py-0.5 px-2 rounded-[4px] cursor-pointer',
                    action === 'Accept' && 'text-textWhite bg-[#4AB228]',
                    action === 'Reject' && 'text-textWhite bg-[#F1312B]',
                    action === 'Message' && 'text-[#4AB228] bg-white'
                  )}
                >
                  {action === 'Accept' && <Check className="h-5 w-5" />}
                  {action === 'Reject' && <X className="h-5 w-5" />}
                  {action === 'Message' && (
                    <MessageCircle className="h-5 w-5" />
                  )}
                  <p className="text-[17px]  ">{action}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
      <div className="text-[#4AB228] text-xl font-inter font-medium text-center my-5 cursor-pointer">
        <u>View All</u>
      </div>
    </>
  );
};

export default OpenJobBidders;
