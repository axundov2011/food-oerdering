import Image from "next/image";
import React from "react";
import Title from "./ui/Title";

// Phone: text first, picture under it. From 1024px: picture left, text right.
const About = () => {
  return (
    <div className="bg-secondary py-14">
    <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center text-white gap-10 lg:gap-20 justify-center">
      {/* The picture is never wider than the screen; aspect-ratio keeps its shape (593x810) */}
      <div className="relative w-full max-w-[445px] aspect-[593/810] shrink-0">
        <Image
          src="/images/about-img.png"
          alt=""
          fill
          sizes="(min-width: 480px) 445px, 100vw"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="lg:w-1/2">
        <Title className="text-[40px]">We Are Feane</Title>
        <p className="my-5">
          There are many variations of passages of Lorem Ipsum available, but
          the majority have suffered alteration in some form, by injected
          humour, or randomised words which don`t look even slightly
          believable. If you are going to use a passage of Lorem Ipsum, you
          need to be sure there isn`t anything embarrassing hidden in the
          middle of text. All
        </p>
        <button className="btn-primary">Read More</button>
      </div>
    </div>
  </div>
  );
};

export default About;
