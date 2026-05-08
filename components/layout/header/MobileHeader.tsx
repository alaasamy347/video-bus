"use client";

import Link from "next/link";
import Image from "next/image";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { NavItemType } from "@/types";
import BlackLogo from "../../../public/images/black-logo.png";
import { headerResources } from "@/types/resources";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Props = {
  headerResources: headerResources;
  lang: string;
  path: string;
};

const MobileHeader = ({ headerResources, path, lang }: Props) => {
  const [isOpen, setIsOpen] = useState<boolean>();
  const handleOpen = (state: boolean) => {
    setIsOpen(state);
  };

  const navBarItems: NavItemType[] = [
    {
      id: 1,
      name: headerResources["aboutUs"],
      url: "/about",
      subs: [],
      target: "",
    },
    {
      id: 2,
      name: headerResources["products"],
      url: "/products",
      subs: [],
      target: "",
    },
    {
      id: 3,
      name: headerResources["services"],
      subs: [],
      url: "/#services",
      target: "",
    },
    {
      id: 4,
      name: headerResources["projects"],
      url: "/projects",
      subs: [],
      target: "",
    },

    {
      id: 5,
      name: headerResources["news"],
      url: "/news",
      subs: [],
      target: "",
    },
    {
      id: 7,
      name: headerResources["contactUs"],
      url: "/contact",
      subs: [],
      target: "",
    },
  ];
  return (
    <Sheet open={isOpen} onOpenChange={handleOpen}>
      <SheetTrigger asChild>
        <button className="lg:hidden rounded-tl-[15px] rounded-br-[15px] hover:rounded-tl-none hover:rounded-br-none hover:rounded-tr-[15px] hover:rounded-bl-[15px] transition-all ease-in-out duration-500 w-10 h-10 leading-7 text-black cursor-pointer z-[99] bg-secondary flex items-center justify-center">
          <Menu className="size-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </button>
      </SheetTrigger>
      <SheetContent side="right">
        <div className="flex flex-col items-start gap-6 py-6 light_background">
          <div>
            <Link href="#" className="flex items-center gap-2">
              <Image
                src={BlackLogo}
                alt="Foodsgate"
                width={100}
                height={60}
                className="object-contain h-16"
              />
            </Link>
          </div>
          <nav className="grid gap-4 mt-10">
            {navBarItems?.map((item: NavItemType) => (
              <div key={item?.id} className="w-full">
                {item?.url ? (
                  <Link
                    onClick={() => handleOpen(false)}
                    href={item?.url}
                    className={cn(
                      "flex items-center gap-2 text-lg font-poppins_medium capitalize",
                      item.url === path && "activeLink"
                    )}
                  >
                    {item?.name}
                  </Link>
                ) : (
                  <p
                    className={cn(
                      "flex items-center gap-2 text-lg font-poppins_medium capitalize"
                    )}
                  >
                    {item?.name}
                  </p>
                )}
                {item.subs?.map(
                  (subLink: NavItemType, index: number) =>
                    subLink.url && (
                      <Link
                        onClick={() => handleOpen(false)}
                        className={cn(
                          "flex flex-col gap-3 font-poppins_medium p-2 text-primary capitalize",
                          subLink.url === path && "activeLink"
                        )}
                        key={index}
                        href={subLink.url}
                        target={subLink.target}
                      >
                        {subLink.name}
                      </Link>
                    )
                )}
              </div>
            ))}
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileHeader;
