import { footerResources } from "@/types/resources";

type Props = {
  footerResources: footerResources;
};

const BottomBar = ({ footerResources }: Props) => {
  return (
    <div className="container py-3 border-t-[1px] border-gray-500 mt-5 text-white">
      <p className="text-xs sm:text-sm text-center">
        &copy; {new Date().getFullYear()} {footerResources["allRightsReserved"]}
        <a
          href="https://psdigital.me"
          target="_blank"
          rel="noopener"
          className="font-bold transition-colors duration-300 ml-1 text-primary-700 hover:text-primary-300"
        >
          {footerResources["PSdigital"]}
        </a>
      </p>
    </div>
  );
};

export default BottomBar;
