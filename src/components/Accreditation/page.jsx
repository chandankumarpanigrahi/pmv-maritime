import styles from "./style.module.css";
import React from "react";
import SubHeading from "@/design/sub-heading/page";
import Image from "next/image";

import bannerBg from "../../../public/assets/images/map-bg.png";

// Brands
import brandLogo0 from "../../../public/assets/logos/logo_00.png"
import brandLogo1 from "../../../public/assets/logos/logo_01.png"
import brandLogo2 from "../../../public/assets/logos/logo_02.png"
import brandLogo3 from "../../../public/assets/logos/logo_03.png"
import brandLogo4 from "../../../public/assets/logos/logo_04.png"
import brandLogo5 from "../../../public/assets/logos/logo_05.png"
import brandLogo6 from "../../../public/assets/logos/logo_06.png"
import brandLogo7 from "../../../public/assets/logos/logo_07.png"

const brandLogos = [
  brandLogo0, brandLogo2, brandLogo3, brandLogo4, brandLogo5, brandLogo1, brandLogo6,
  brandLogo7
];

// Repeat enough times so each half-track exceeds the max-w-7xl container width
// and never leaves a blank gap during 0 <-> -50% marquee loops.
const repeatedLogos = [...brandLogos, ...brandLogos, ...brandLogos];
const marqueeLogos = [...repeatedLogos, ...repeatedLogos];
const marqueeTracks = [
  { key: "rl", directionClass: styles.scrollRightToLeft },
  { key: "lr", directionClass: styles.scrollLeftToRight },
];

export default function Accreditation() {
  return (
    <>
      <div className="flex flex-col md:flex-row container max-w-7xl mx-auto items-stretch relative overflow-hidden">
        <Image
          src={bannerBg}
          alt="Banner Background"
          className="object-cover opacity-40 pointer-events-none z-0 absolute right-0 -top-1/2"
        />
        <div className="w-full flex flex-col border border-t-0 border-gray-200">
          <div className="flex flex-col md:flex-row py-6 px-4 md:px-8">
            <div className="flex flex-row w-full items-center justify-between">
              <SubHeading title="Approvals & Accreditation" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col container max-w-7xl mx-auto border border-t-0 border-gray-200 overflow-hidden">
        {marqueeTracks.map(({ key, directionClass }) => (
          <div key={key} className={styles.marqueeContainer}>
            <div className={`${styles.marqueeTrack} ${directionClass}`}>
              {marqueeLogos.map((logo, index) => (
                <div key={`${key}-${index}`} className={styles.marqueeItem}>
                  <Image
                    src={logo}
                    alt={`Brand Logo ${(index % brandLogos.length) + 1}`}
                    className="w-auto h-8 md:h-12 object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
