import Image from "next/image";
import Link from "next/link";
import React from "react";
import Title from "./ui/Title";
import {MdShoppingCart} from "react-icons/md"

const CampaignItem = () => {
  return (
  <div className="bg-secondary rounded-md py-5 px-[15px] flex items-center gap-x-3 sm:gap-x-4">
      {/* shrink-0: the round picture keeps its size, the text takes what is left */}
      <div className="relative shrink-0 w-28 h-28 sm:w-36 sm:h-36 md:w-44 md:h-44 border-[5px] border-primary rounded-full overflow-hidden">
        <Image
          src="/images/humburger.jpg"
          alt=""
          fill
          sizes="(min-width: 768px) 176px, (min-width: 640px) 144px, 112px"
          className="hover:scale-105 transition-all"
          style={{ objectFit: "cover" }}/>
      </div>
      <div className="text-white min-w-0">
        <Title className="text-2xl">Tasty Thursdays</Title>
        <div className="font-dancing my-1">
          <span className="text-[40px]">20%</span>
          <span className="text-sm inline-block ml-1">Off</span>
        </div>
        <Link href="/menu" className="btn-primary inline-flex items-center gap-x-2 whitespace-nowrap px-5 sm:px-[30px]">
          Order Now <MdShoppingCart size={20} />
        </Link>
      </div>
  </div>

  );
};

// Phone and tablet: cards one under another. From 1024px: side by side.
export const Campaigns = () => {
  return (
    <div className="container mx-auto py-12 md:py-20 grid gap-6 lg:grid-cols-2">
      <CampaignItem />
      <CampaignItem />
    </div>
  );
};
