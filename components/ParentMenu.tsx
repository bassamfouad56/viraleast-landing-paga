"use client";
import { ChevronDown } from "lucide-react";
import React, { useState } from "react";
import OutsideClickHandler from "react-outside-click-handler";

type Props = {};

const ParentMenu = (props: Props) => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div className=" relative grow" onClick={() => setShowMenu(!showMenu)}>
      <div className="flex items-end gap-1 cursor-pointer">
        <p className="cursor-pointer opacity-60 hover:opacity-100 transition">
          resources
        </p>
        <ChevronDown size={12} />
      </div>
      <OutsideClickHandler
        onOutsideClick={() => {
          setShowMenu(false);
        }}
      >
        <div
          className={`absolute  max-w-sm  transition translate-y-[24px] ${
            showMenu ? "" : "hidden"
          }`}
        >
          <div className="bg-white p-4 w-fit grid grid-cols-2 gap-6 relative">
            <div className="bg-[#371168]/10">
              <div className="pt-[65%] relative w-full mb-2 ">
                <div className="absolute w-full h-full top-0 bg-black"></div>
              </div>
              <div className="space-y-4 p-2 ">
                <p className="text-[#371168] text-base">Name</p>
                <p className="line-clamp-3 text-xs  leading-tight text-black opacity-60">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eius
                  delectus possimus ea magni nemo aut asperiores natus beatae,
                  itaque hic id omnis quo quis accusantium qui architecto
                  incidunt libero assumenda.
                </p>
              </div>
            </div>
            <div className="text-[#371168] space-y-2">
              <p>Learn more</p>
              <p>Watch Scale or Die</p>
              <p>Blog</p>
              <p>Case Studies</p>
              <p>Personalization Guide</p>
            </div>
            <div className="absolute w-6 h-6 rotate-[-45deg] top-0 left-0 translate-x-[100%] bg-white translate-y-[-50%]"></div>
          </div>
        </div>
      </OutsideClickHandler>
    </div>
  );
};

export default ParentMenu;
