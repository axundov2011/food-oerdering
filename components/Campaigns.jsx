import Image from "next/image";
import Link from "next/link";
import React from "react";
import Title from "./ui/Title";
import {MdShoppingCart} from "react-icons/md"

const CampaignItem = () => {
  return (
  <div className="bg-secondary flex-1 rounded-md py-5 px-[15px] flex items-center gap-x-4">
      <div className="relative md:w-44 md:h-44 w-36 h-36 after:content-['']   border-[5px] border-primary rounded-full overflow-hidden">
        <Image
          src="/images/humburger.jpg"
          alt=""
          fill
          sizes="144px"
          className="hover:scale-105 transition-all"
          style={{ objectFit: "cover" }}/>
      </div>
      <div className="text-white">
        <Title className="text-2xl">Tasty Thursdays</Title>
        <div className="font-dancing my-1">
          <span className="text-[40px]">20%</span>
          <span className="text-sm inline-block ml-1">Off</span>
        </div>
        <Link href="/menu" className="btn-primary flex items-center gap-x-2">
          Order Now <MdShoppingCart size={20} />
        </Link>
      </div>
      

  </div>

  );
};

export const Campaigns = () => {
  return (
    <div className="flex justify-between container mx-auto py-20 gap-6 flex-wrap">
      <CampaignItem />
      <CampaignItem />
    </div>
  );
};
