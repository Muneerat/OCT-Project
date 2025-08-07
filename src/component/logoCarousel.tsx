"use client";
import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { CarouselImage } from "@/interfaces";
import Autoplay from "embla-carousel-autoplay";

export function ImageCarousel() {
  const images: CarouselImage[] = [
    {
      src: "../assets/new/ONH.svg",
      alt: "One innovation Hub",
    },
    {
      src: "../assets/new/captured.svg",
      alt: "Captured ",
    },
    {
      src: "../assets/new/cyberPlural.svg",
      alt: "cyberPlural",
    },
    {
      src: "../assets/new/halima.svg",
      alt: "Description 2",
    },
    {
      src: "../assets/new/microcredit.svg",
      alt: "Description 2",
    },
    {
      src: "/assets/new/jamazSquare.svg",
      alt: "Description 3",
    },
    {
      src: "../assets/new/cyberPlural.svg",
      alt: "cyberPlural",
    },
    {
      src: "../assets/new/halima.svg",
      alt: "Description 2",
    },
    {
      src: "../assets/new/microcredit.svg",
      alt: "Description 2",
    },
    {
      src: "/assets/new/jamazSquare.svg",
      alt: "Description 3",
    },
  ];

  return (
    <Carousel
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full max-w-7xl mx-auto"
    >
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem
            key={index}
            className="basis- basis-1/4 md:basis-1/6 lg:basis-1/6 "
          >
            <div className="p-2">
              <div className=" relative aspect-video overflow-hidden rounded-lg">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={100}
                  height={100}
                  className=" md:w-full md:h-full w-"
                  priority={index === 0}
                />
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="hidden md:flex" />
      <CarouselNext className="hidden md:flex" />
    </Carousel>
  );
}
