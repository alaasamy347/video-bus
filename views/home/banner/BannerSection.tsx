"use client";

import { m } from "framer-motion";
import { BannerType } from "@/types";
type Props = {
  data: BannerType[];
};
const BannerSection = (props: Props) => {
  const { data } = props;

  return (
    <section className="main_banner">
      <div className="container flex w-full h-full items-center justify-center max-md:mt-10">
        <m.div
          className="z-10 block relative text-center text-white"
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div>
            <div>
              <h1 className="max-[400px]:text-3xl text-5xl md:text-6xl my-3 md:my-5 uppercase text-white font-medium">
                {data[0]?.Title}
              </h1>
            </div>
          </div>
          <p className="max-[400px]:text-base text-xl md:text-2xl ">
            {data[0]?.Body}
          </p>
        </m.div>
        <video
          width="1920"
          height="900"
          preload="none"
          autoPlay
          loop
          playsInline
          muted
          poster="/images/restaurant1.jpg"
          className="w-full h-full object-cover absolute top-0 left-0"
        >
          <source
            src={data[0]?.Video}
            type="video/mp4"
            className="object-cover"
          />
        </video>
      </div>
    </section>
  );
};

export default BannerSection;
