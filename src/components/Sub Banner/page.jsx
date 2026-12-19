import React from "react";
import styles from "./style.module.css";
import Breadcrumb from "@/design/breadcrumb/page";
import Image from "next/image";
import radar from "../../../public/assets/svg/radar.svg"
import radarNob from "../../../public/assets/svg/radar-nob.svg"

// Images
import BannerImage from "../../../public/assets/images/banner-ship.png"
import LightTriangle from "../../../public/assets/images/banner-triangle-light.png"
import darkTriangle from "../../../public/assets/images/banner-triangle-dark.png";
import SnowCap from "@/components/christmas/SnowCap";

export default function SubBanner({ Heading, breadcrumbItems, ...breadcrumbProps }) {
  return (
    <div className="container max-w-7xl mx-auto mt-[50px] sm:mt-[100px]">
      <div className="w-full min-h-[260px] md:h-[300px] bg-primary relative">
        <SnowCap variant="left" className="absolute -top-2.5 left-3 w-32 md:w-44 h-8 z-20" />
        <SnowCap variant="wide" className="hidden sm:block absolute -top-2.5 left-1/3 w-56 md:w-72 h-8 z-20" />
        <SnowCap variant="right" className="absolute -top-2.5 right-3 w-28 md:w-40 h-8 z-20" />
        <div className={`${styles.bachgroundAnchor} absolute inset-0 opacity-6`}></div>
        <div className={`flex flex-col min-h-[260px] md:min-h-none h-full justify-between`}>
          <div className="flex flex-col relative z-5 h-auto p-10 pt-4 my-auto justify-center">

            {/* Radar Rotatable Design */}
            <div className="relative h-[70px] w-[70px] flex items-center justify-center">
              <Image src={radar} alt="Radar Icon" className={` ${styles.radarDesign} w-full h-full`} />
              <Image src={radarNob} alt="Radar Nob Icon" className={`absolute inset-0 w-full h-full`} />
            </div>

            {/* Main Heading */}
            <h2 className="text-4xl md:text-5xl font-semibold text-white font-oswald">{Heading}</h2>
          </div>
          <div className="bg-white w-full h-11 border border-gray-200 relative z-2"></div>
          <Breadcrumb items={breadcrumbItems} {...breadcrumbProps} />
          <Image src={BannerImage} alt="Ship Sub Banner Image" fill className="hidden md:flex object-contain object-right relative z-4" />
          <Image src={LightTriangle} alt="Ship Sub Banner Image" fill className="hidden md:flex object-contain object-right relative z-1" />
          <Image src={darkTriangle} alt="Ship Sub Banner Image" fill className="hidden md:flex object-contain object-right relative z-3" />
        </div>
      </div>
    </div>
  );
}