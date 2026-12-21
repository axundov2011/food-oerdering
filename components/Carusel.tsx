"use client";

import React from "react";
import Slider, { type Settings } from "react-slick";
import Image from "next/image";
import Link from "next/link";
import Title from "./ui/Title";

// Both slides use this one block, so they are laid out the same way.
const Slide = () => (
  <div className="text-white flex flex-col items-start gap-y-6 sm:gap-y-10">
    <Title className="text-4xl sm:text-5xl lg:text-6xl">Fast Food Restaurant</Title>
    <p className="text-sm sm:w-2/5 w-full">
      Doloremque, itaque aperiam facilis rerum, commodi, temporibus
      sapiente ad mollitia laborum quam quisquam esse error unde.
      Tempora ex doloremque, labore, sunt repellat dolore, iste magni
      quos nihil ducimus libero ipsam.
    </p>
    <Link href="/menu" className="btn-primary">Order Now</Link>
  </div>
);

const Carusel = () => {
    const settings: Settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 3000,
        pauseOnFocus: true,
        customPaging: () => (
            <div className="w-3 h-3 border bg-white rounded-full mt-10"></div>
          ),
      };
  // -mt-[5.5rem]: the section starts under the header (header height is 5.5rem).
  // min-h-screen: at least one screen tall, but it grows when the text needs more room.
  // isolate: the picture (-z-10) stays behind the text but inside this section.
  return (
    <section className="relative isolate -mt-[5.5rem] min-h-screen w-full overflow-hidden">
      <Image
        src="/images/hero-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        priority
        className="-z-10 object-cover"
      />
      <div className="container mx-auto pt-36 pb-20 sm:pt-48">
        <Slider {...settings}>
          <div>
            <Slide />
          </div>
          <div>
            <Slide />
          </div>
        </Slider>
      </div>
    </section>
  );
};

export default Carusel;
