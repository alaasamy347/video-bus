import Image from "next/image";
import Link from "next/link";
import NewsLetter from "./Newsletter";
import BottomBar from "./BottomBar";
import { FooterFGLinks, FooterLinks } from "@/data";
import SocialMediaIcons from "@/components/global/SocialMediaIcons";
import { LinkedinIcon } from "lucide-react";
import { contactInfoResources, footerResources } from "@/types/resources";
import { FooterItems } from "@/types";

type Props = {
  locale: string;
  footerResources: footerResources;
  contactUsInfo: contactInfoResources[];
};

const Footer = ({ locale, footerResources, contactUsInfo }: Props) => {
  const FooterLinks: FooterItems[] = [
    {
      id: 1,
      name: footerResources["contactUs"],
      href: "/contact",
    },
    {
      id: 2,
      name: footerResources["News"],
      href: "/news",
    },
    {
      id: 2,
      name: footerResources["services"],
      href: "/#services",
    },
  ];
  const FooterFGLinks: FooterItems[] = [
    {
      id: 1,
      name: footerResources["aboutUs"],
      href: "/about",
    },
    {
      id: 2,
      name: footerResources["projects"],
      href: "/projects",
    },
    {
      id: 3,
      name: footerResources["products"],
      href: "/products",
    },
  ];

  return (
    <footer className="bg-primary">
      <div className="container py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2">
          <div className="">
            <div className="h-auto w-20">
              <Image
                src="/images/white-logo.png"
                alt="Foodsgate"
                width={100}
                height={100}
                className="object-contain"
              />
            </div>
            <h3 className="text-2xl text-white mt-5 mb-3">
              {footerResources["FollowUs"]}
            </h3>
            {/* <a
              href={contactUsInfo[0]?.URL1}
              target="_blank"
              className="transition ease duration-300 hover:-translate-y-1"
            >
              <span className="inline-block p-3 text-[#caa948] rounded-3xl bg-white/5">
                {" "}
                <LinkedinIcon className="size-5 text-white" />
              </span>
            </a> */}
            <SocialMediaIcons className="text-white mt-2 " />

            {/* <ul>
                <li><MapPin className="size-3" /> </li>
            </ul> */}
          </div>
          <div>
            <h3 className="text-2xl text-white mb-5">
              {footerResources["Explore"]}
            </h3>
            {FooterFGLinks && (
              <ul className="text-white flex flex-col space-y-2">
                {FooterFGLinks?.map((item, i) => (
                  <li key={i} className="hover:text-secondary capitalize">
                    <Link href={item?.href}>{item?.name}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h3 className="text-2xl text-white mb-5">
              {footerResources["OtherLinks"]}
            </h3>
            {FooterLinks && (
              <ul className="text-white flex flex-col space-y-2">
                {FooterLinks?.map((item) => (
                  <li
                    key={item?.id}
                    className="hover:text-secondary capitalize"
                  >
                    <Link href={item?.href}>{item?.name}</Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div>
            <h3 className="text-2xl text-white mb-5 capitalize">
              {footerResources["GetInTouch"]}
            </h3>
            <p className="text-white flex items-center gap-2 mb-3">
              <span className="inline-block p-3 text-white rounded-3xl bg-white/5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  ></path>
                </svg>
              </span>
              <a href={`mailto:${contactUsInfo[0]?.Email1}`}>
                {contactUsInfo[0]?.Email1}
              </a>
            </p>
            <p className="text-white flex items-center gap-2">
              <span className="inline-block p-3 text-white rounded-3xl bg-white/5">
                <svg
                  width="25"
                  height="25"
                  x="0"
                  y="0"
                  viewBox="0 0 482.6 482.6"
                  className="w-5 h-5 fill-white"
                >
                  <g>
                    <path d="M98.339 320.8c47.6 56.9 104.9 101.7 170.3 133.4 24.9 11.8 58.2 25.8 95.3 28.2 2.3.1 4.5.2 6.8.2 24.9 0 44.9-8.6 61.2-26.3.1-.1.3-.3.4-.5 5.8-7 12.4-13.3 19.3-20 4.7-4.5 9.5-9.2 14.1-14 21.3-22.2 21.3-50.4-.2-71.9l-60.1-60.1c-10.2-10.6-22.4-16.2-35.2-16.2-12.8 0-25.1 5.6-35.6 16.1l-35.8 35.8c-3.3-1.9-6.7-3.6-9.9-5.2-4-2-7.7-3.9-11-6-32.6-20.7-62.2-47.7-90.5-82.4-14.3-18.1-23.9-33.3-30.6-48.8 9.4-8.5 18.2-17.4 26.7-26.1 3-3.1 6.1-6.2 9.2-9.3 10.8-10.8 16.6-23.3 16.6-36s-5.7-25.2-16.6-36l-29.8-29.8c-3.5-3.5-6.8-6.9-10.2-10.4-6.6-6.8-13.5-13.8-20.3-20.1-10.3-10.1-22.4-15.4-35.2-15.4-12.7 0-24.9 5.3-35.6 15.5l-37.4 37.4c-13.6 13.6-21.3 30.1-22.9 49.2-1.9 23.9 2.5 49.3 13.9 80 17.5 47.5 43.9 91.6 83.1 138.7zm-72.6-216.6c1.2-13.3 6.3-24.4 15.9-34l37.2-37.2c5.8-5.6 12.2-8.5 18.4-8.5 6.1 0 12.3 2.9 18 8.7 6.7 6.2 13 12.7 19.8 19.6 3.4 3.5 6.9 7 10.4 10.6l29.8 29.8c6.2 6.2 9.4 12.5 9.4 18.7s-3.2 12.5-9.4 18.7c-3.1 3.1-6.2 6.3-9.3 9.4-9.3 9.4-18 18.3-27.6 26.8l-.5.5c-8.3 8.3-7 16.2-5 22.2.1.3.2.5.3.8 7.7 18.5 18.4 36.1 35.1 57.1 30 37 61.6 65.7 96.4 87.8 4.3 2.8 8.9 5 13.2 7.2 4 2 7.7 3.9 11 6 .4.2.7.4 1.1.6 3.3 1.7 6.5 2.5 9.7 2.5 8 0 13.2-5.1 14.9-6.8l37.4-37.4c5.8-5.8 12.1-8.9 18.3-8.9 7.6 0 13.8 4.7 17.7 8.9l60.3 60.2c12 12 11.9 25-.3 37.7-4.2 4.5-8.6 8.8-13.3 13.3-7 6.8-14.3 13.8-20.9 21.7-11.5 12.4-25.2 18.2-42.9 18.2-1.7 0-3.5-.1-5.2-.2-32.8-2.1-63.3-14.9-86.2-25.8-62.2-30.1-116.8-72.8-162.1-127-37.3-44.9-62.4-86.7-79-131.5-10.3-27.5-14.2-49.6-12.6-69.7z"></path>
                  </g>
                </svg>
              </span>

              <a href={`tel:${contactUsInfo[0]?.Phone1}`}>
                {contactUsInfo[0]?.Phone1}
              </a>
            </p>
          </div>

          <div>
            <h3 className="text-2xl text-white mb-5 capitalize">
              {footerResources["joinOurNewsLetter"]}
            </h3>

            <NewsLetter locale={locale} resources={footerResources} />

            {/* <SocialMediaIcons className="text-white mt-8 max-md:gap-8" /> */}
          </div>
        </div>
      </div>
      <BottomBar footerResources={footerResources} />
    </footer>
  );
};

export default Footer;
