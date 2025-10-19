"use client";
import { MoveRightIcon, Quote } from "lucide-react";
import Image from "next/image";
import React from "react";
import smile from "../public/smile.jpg";
type Props = {};

const Banner = (props: Props) => {
  return (
    <div className="relative">
      <div className="absolute bg-[#371168] top-0 w-full h-full "></div>
      <div className="bg-white w-full h-[5%]  left-0"></div>
      <div className="max-w-[1200px] mx-auto text-white relative z-[1] py-[10%]">
        <div className="max-w-[44%]">
          <div className=" ">
            <p className="mb-6">Welcome to Proof.</p>
            <h1 className="text-5xl mb-6 leading-snug">
              Boost your website conversions by 15% in under 15 minutes
            </h1>
            <p className=" mb-6">
              We believe customer-obsessed marketing is the best kind of
              marketing. Proof makes it easy. Make your website delightfully
              human.
            </p>
          </div>
        </div>
        <div className="bg-white p-4 flex items-center relative z-[3] max-w-[70%] mb-4">
          <input
            type="text"
            className="grow text-black"
            name=""
            placeholder="Enter Your Email Here"
            id=""
          />
          <button className="bg-blue-500 py-2 px-4 font-semibold text-white text-lg">
            Try For Free
          </button>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <MoveRightIcon color="green" />
          <p className="">
            1,000+ people{" "}
            <span className="opacity-60 ml-1">
              started a free trial in the last 30 days
            </span>
          </p>
        </div>
        <div className="absolute w-[44%] right-0 h-full  top-0 z-[2]">
          <Image
            className="absolute object-cover w-[80] top-[25%] rounded-tl-2xl z-[1]"
            src={smile}
            alt=""
          />
          <div className="absolute bg-white p-4 z-[2] top-[50%] translate-y-[55%] right-0 rounded-tl-lg shadow flex flex-col gap-2 translate-x-[25%]">
            <p className=" text-black text-xs">Featured customer</p>
            <p className="text-blue-900 text-sm">Rachel Pedersen</p>
            <p className="text-green-900 ">
              Founder of Social Media & <br /> The Viral Touch
            </p>
            <p className="text-lg text-[#371168] font-semibold">+300%</p>
            <p>leads last 30 days</p>
          </div>
          <div className="absolute bg-white shadow py-12 px-4 bottom-0  right-0 rounded-xl z-[2] translate-y-[90%] max-w-md translate-x-[20%]">
            <div className="text-black text-sm flex items-start gap-6 opacity-60">
              <Quote />
              <p>
                In 1 day, Proof increased my conversions by 3X - which is a TON
                because it's a high traffic page.”
              </p>
              <Quote />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
