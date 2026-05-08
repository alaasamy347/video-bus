import { Mail } from "lucide-react";
import LocaleSwitcher from "./LocaleSwithcer";
import Link from "next/link";
import { contactInfoResources } from "@/types/resources";
type Props = { lang: string; contactUsInfo: contactInfoResources[] };
const TopBar = ({ lang, contactUsInfo }: Props) => {
  return (
    <section className="bg-white z-[99] font-semibold">
      <div className="container md:px-6">
        <div className="flex flex-row gap-5 items-center py-1.5 justify-between">
          <div className="flex gap-2 items-center text-black">
            <Mail className="size-4" />
            <a href={`mailto:${contactUsInfo[0]?.Email1}`} target="_blank">
              {contactUsInfo[0]?.Email1}
            </a>
          </div>
          {/* <SocialMediaIcons className="text-secondary max-md:hidden" /> */}

          {/* <LocaleSwitcher lang={lang} /> */}
        </div>
      </div>
    </section>
  );
};

export default TopBar;
