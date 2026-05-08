"use client";

import * as React from "react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation";
import Image from "next/image";
import WhiteLogo from "../../../public/images/white-logo.png";
// import DarkLogo from "../../../public/images/black-logo.png";
import MobileHeader from "./MobileHeader";
import { contactInfoResources, headerResources } from "@/types/resources";
import { NavItemType } from "@/types";
import { usePathname } from "@/navigation";
type Props = {
  headerResources: headerResources;
  lang: string;
  contactUsInfo: contactInfoResources[];
};
export function DesktopHeader({ headerResources, contactUsInfo, lang }: Props) {
  const path = usePathname();
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      setIsScrolled(scrollTop > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const isHome = path === "/";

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
    <>
      <div
        className={cn(
          "top-0 inset-x-0 z-50 w-full transition-all duration-300 py-1",
          {
            "bg-white sticky": isHome && isScrolled,
          },
          { "bg-transparent fixed": isHome && !isScrolled },
          { "bg-white sticky shadow-md": !isHome }
        )}
      >
        <div className="container flex h-full w-full items-center justify-between ps-1 md:px-6">
          <Link href="/" className="flex items-center gap-2 h-full">
            <Image
              src={WhiteLogo}
              alt="Foodsgate"
              width={200}
              height={60}
              className={cn(
                "object-contain max-md:w-[150px] transition-all duration-300",
                isScrolled ? "h-16 md:h-20" : "h-24 md:h-28"
              )}
            />
          </Link>
          <div
            className={cn(
              " items-center gap-6 lg:flex ",
              { "text-third": isHome && isScrolled },
              { "text-white": !isScrolled },
              { "text-third": !isHome }
            )}
          >
            <NavigationMenu className="max-md:hidden">
              <NavigationMenuList>
                {navBarItems?.map((item, i) => (
                  <NavigationMenuItem key={i}>
                    {item.subs && item.subs.length === 0 ? (
                      <Link href={item.url!} legacyBehavior passHref>
                        <NavigationMenuLink
                          className={cn(
                            "flex items-center gap-2 text-lg tracking-wide font-poppins_medium hover_links px-2",
                            (path === item.url ||
                              path.startsWith(`${item.url}/`)) &&
                              "activeLink"
                          )}
                        >
                          {item.name}
                        </NavigationMenuLink>
                      </Link>
                    ) : (
                      <>
                        <NavigationMenuTrigger
                          className={cn(
                            item.subs?.some((sub) => sub.url === path) &&
                              "activeLink"
                          )}
                        >
                          {item.name}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid lg:w-[280px] border-l-4 border-primary relative">
                            {item.subs &&
                              item.subs.map((subLink, index) => (
                                <li
                                  key={index}
                                  className={cn(
                                    "row-span-3 hover:border-l-4 border-primary pl-4 py-3 transition-all text-sm font-poppins_medium",
                                    path === subLink.url && "border-l-4"
                                  )}
                                >
                                  <NavigationMenuLink asChild>
                                    <Link
                                      className="flex items-center gap-2 text-base font-poppins_medium text-secondary"
                                      href={subLink.url!}
                                      target={subLink.target}
                                    >
                                      {subLink.name}
                                    </Link>
                                  </NavigationMenuLink>
                                </li>
                              ))}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            <MobileHeader
              path={path}
              lang={lang}
              headerResources={headerResources}
            />
          </div>
        </div>
      </div>
    </>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
