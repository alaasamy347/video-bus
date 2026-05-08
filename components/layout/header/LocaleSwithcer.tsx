import { useSearchParams } from "next/navigation";
import { usePathname } from "@/navigation";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  lang: string;
};
export default function LocaleSwitcher({ className, lang }: Props) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchString = searchParams.toString();

  return (
    <a
      className={cn(
        "font-bold uppercase transition-colors duration-300 rtl:font-bold text-black",

        className
      )}
      href={`/${lang === "ar" ? "en" : "ar"}${pathname}${
        searchString ? "?" + searchString : ""
      }`}
    >
      {lang === "ar" ? "EN" : "ع"}
    </a>
  );
}
