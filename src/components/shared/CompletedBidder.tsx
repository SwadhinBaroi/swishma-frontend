import React from 'react';
import { Button } from '../ui/button';
import {
  MessageCircle,
  MessageSquareText,
  Pause,
  SquarePen,
  Trash2,
} from 'lucide-react';
import { bidder } from '@/constants';

const CompletedBidder = () => {
  return (
    <>
      <div className="flex justify-between items-center mt-5">
        <h2 className="text-2xl font-inter font-semibold text-black  mb-2">
          Project Assign by
        </h2>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            className="flex gap-2 border-[1px] rounded-[8px] bg-lightGreen hover:bg-[#79c491] text-white hover:text-white font-normal text-base font-poppins cursor-pointer"
          >
            <Pause />
            Pause Job
          </Button>
          <Button
            variant="ghost"
            className="flex gap-2 border-[1px] rounded-[8px] bg-textLightGreen hover:bg-[#79c491] text-white hover:text-white font-normal text-base font-poppins cursor-pointer"
          >
            <SquarePen />
            Edit Details
          </Button>
          <Button
            variant="ghost"
            className="flex gap-2 border-[1px] rounded-[8px] bg-[#ef4444] hover:bg-[#df6d6d] text-white hover:text-white font-normal text-base font-poppins cursor-pointer"
          >
            <Trash2 />
            Delete
          </Button>
        </div>
      </div>

      <div className="  text-lg font-normal font-inter px-1">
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
                {bidder.bidderName}{' '}
              </h2>
            </div>
          </div>

          <p>{bidder.description}</p>
          <div className="flex gap-7">
            <p> Timeline: {bidder.timeline}</p>
            <p> Placed: {bidder.placedDate}</p>
          </div>
          <div className="flex gap-7">
            <p className="font-medium"> Project Value: </p>
            <p className="text-xl font-inter font-semibold text-lightGreen">
              {' '}
              {bidder.bidAmount}{' '}
            </p>
          </div>
          <div className="flex gap-7">
            <p className="font-medium"> Telephone: </p>
            <p className="text-xl font-inter font-semibold text-black">
              {' '}
              {bidder.telephone}
            </p>
          </div>
          <div className="flex items-center gap-1  pt-2 pb-3 ">
            <div className="flex py-1 px-3 gap-1 items-center bg-white hover:bg-lightGreen border border-lightGreen text-lightGreen hover:text-white rounded-[4px] cursor-pointer">
              <MessageSquareText className="h-4 w-4" />
              <p className="text-[15px] font-poppins font-semibold ">
                Give a feedback
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CompletedBidder;
