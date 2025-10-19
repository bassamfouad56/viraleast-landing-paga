import React from "react";
import One from "../public/1.svg";
import Two from "../public/2.svg";
import Three from "../public/3.svg";
import Four from "../public/4.svg";
import Five from "../public/5.svg";
import Image from "next/image";
type Props = {};

const TrustedBy = (props: Props) => {
  const arr = [One, Two, Three, Four, Five];
  return (
    <div>
      <div className="max-w-[1200px] mx-auto py-[15%] text-center">
        <h2 className="capitalize font-semibold text-sm opacity-60 text-[#371168]">
          Trusted by the world’s fastest growing companies including:
        </h2>
        <div className="grid grid-cols-5 gap-12">
          {arr.map((el, i) => (
            <div className="relative pt-[100%] w-full " key={i + "trust"}>
              <Image
                src={el}
                alt=""
                fill
                className="object-contain absolute w-full h-full top-0"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustedBy;
