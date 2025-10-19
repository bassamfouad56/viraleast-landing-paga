import Image from "next/image";
import React from "react";
import Logo from "../public/vlogo.svg";
import ParentMenu from "./ParentMenu";
type Props = {};

const Navbar = (props: Props) => {
  return (
    <div className="fixed top-0 w-full left-0  bg-[#371168] z-[99]">
      <div className="max-w-[1200px] mx-auto py-2 ">
        <div className="w-full flex justify-between">
          <div className="flex items-center grow">
            <div className="relative w-24 h-24">
              <Image
                className="absolute w-full h-full top-0"
                fill
                src={Logo}
                alt="viral-east-logo"
              />
            </div>
            <div className="flex items-center gap-4  text-white text-sm capitalize grow">
              <p className="cursor-pointer opacity-60 hover:opacity-100 transition">
                How It works
              </p>
              <p className="cursor-pointer opacity-60 hover:opacity-100 transition">
                pricing{" "}
              </p>
              <p className="cursor-pointer opacity-60 hover:opacity-100 transition">
                revewis
              </p>
              <ParentMenu />
            </div>
          </div>
          <div className="flex items-center gap-4 ">
            <button className="bg-blue-500 py-2 px-4 font-semibold text-white">
              Try For Free
            </button>
            <button className=" py-2 px-4 font-semibold text-white">
              login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
