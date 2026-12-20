"use client";

import React from "react";
import Title from "./ui/Title";
import CustomersItem from "./customers/CustomersItem";
import Slider, { type CustomArrowProps, type Settings } from "react-slick";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const Customers = () => {
  function NextBtn({ onClick }: CustomArrowProps) {
    return (
      <button   className="absolute -bottom-12 left-1/2 bg-primary flex items-center justify-center w-10 h-10 rounded-full text-white"
      onClick={onClick}>
        <IoIosArrowForward />
      </button>
    );
  }

  function PrevBtn({ onClick }: CustomArrowProps) {
    return (
      <button className="absolute -bottom-12 right-1/2 bg-primary flex items-center justify-center w-10 h-10 rounded-full text-white mr-2" onClick={onClick}>
        <IoIosArrowBack />
      </button>
    );
  }
  const settings: Settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnFocus: true,
    arrows: true,
    nextArrow: <NextBtn />,
    prevArrow: <PrevBtn />,
    responsive: [
        {
            breakpoint: 768,
            settings:{
                slidesToShow: 1,
            }
        }
    ]
  };
  return (
    <div className="container mx-auto my-20">
      <Title className="text-[40px] text-center">What Says Our Customers</Title>
      <Slider {...settings}>
        <div>
          <CustomersItem imgSrc="/images/client1.jpg" />
        </div>
        <div>
          <CustomersItem imgSrc="/images/client2.jpg" />
        </div>
      </Slider>
    </div>
  );
};

export default Customers;
