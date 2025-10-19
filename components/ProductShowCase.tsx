import { PlayCircle } from "lucide-react";
import React from "react";

type Props = {};

const ProductShowCase = (props: Props) => {
  return (
    <div className="">
      <div className="max-w-[768px] mx-auto ">
        <div className="text-center space-y-2 mb-24">
          <p className="text-blue-500 text-xs">Most popular product</p>
          <p className="text-4xl text-zinc-500 mb-10">
            25,000+ online businesses use Proof to convert visitors into leads
            and sales.
          </p>
          <p className="text-sm text-zinc-500 max-w-lg mx-auto mb-12">
            The fastest way to convert visitors into leads and sales on your
            website is with Social Proof Marketing. That's why 25,000+
            businesses use Proof.
          </p>
          <button className="px-4 py-2 bg-[#371168] text-white text-2xl">
            Learn about Proof Pulse
          </button>
        </div>
        <div className="pt-[60%] w-full relative">
          <video
            className="absolute top-0 w-fit h-full object-cover"
            src={"../sample.mp4"}
          ></video>
          <div className="absolute bottom-0 bg-[#371168]/80 w-full py-1 text-white px-4 text-xs flex items-center justify-between gap-2">
            <PlayCircle size={24} />
            <p>2:20</p>
            <input type="range" className="w-full" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductShowCase;
