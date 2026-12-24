"use client";

import React from "react";
import Title from "./ui/Title";
import CustomersItem from "./customers/CustomersItem";
import Slider, { type CustomArrowProps, type Settings } from "react-slick";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// The arrows sit in the slider's bottom padding (pb-16 below),
// under the cards, so they never cover the text.
const ARROW =
  "absolute bottom-0 bg-primary flex items-center justify-center w-11 h-11 rounded-full text-secondary";

function NextBtn({ onClick }: CustomArrowProps) {
  return (
    <button className={`${ARROW} left-1/2 ml-1`} onClick={onClick} aria-label="Next review">
      <IoIosArrowForward />
    </button>
  );
}

function PrevBtn({ onClick }: CustomArrowProps) {
  return (
    <button className={`${ARROW} right-1/2 mr-1`} onClick={onClick} aria-label="Previous review">
      <IoIosArrowBack />
    </button>
  );
}

const Customers = () => {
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
      <Slider {...settings} className="pb-16">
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
