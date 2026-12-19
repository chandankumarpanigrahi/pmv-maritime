import React from "react";
import styles from "./style.module.css";
import Image from "next/image";

import logo0 from "../../../public/assets/logos/logo_00.png"
import logo1 from "../../../public/assets/logos/logo_01.png"
import logo2 from "../../../public/assets/logos/logo_02.png"
import logo3 from "../../../public/assets/logos/logo_03.png"
import logo4 from "../../../public/assets/logos/logo_04.png"
import logo5 from "../../../public/assets/logos/logo_05.png"
import logo6 from "../../../public/assets/logos/logo_06.png"
import logo7 from "../../../public/assets/logos/logo_07.png"

const partnerLogos = [logo0, logo2, logo3, logo4, logo5, logo1, logo6, logo7];

export default function LogoScroll() {
  // Manual Speed Control: Adjust this duration to control speed (e.g. '15s' for fast, '35s' for slow)
  const scrollSpeed = "60s";

  // Repeat logos 4 times to span wide screens, then double it to form a seamless loop track
  const repeatedLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos, ...partnerLogos];
  const doubleList = [...repeatedLogos, ...repeatedLogos];

  return (
    <div className={`${styles.slider} w-full container max-w-7xl mx-auto border border-gray-200 border-t-0`}>
      <div
        className={`${styles.track} flex items-center gap-12 md:gap-20 pr-12 md:pr-20`}
        style={{ "--speed": scrollSpeed }}
      >
        {doubleList.map((logo, idx) => (
          <div key={idx} className="flex items-center justify-center w-fit shrink-0">
            <Image
              src={logo}
              alt={`Partner Logo ${idx + 1}`}
              className="h-10 md:h-[52px] w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
