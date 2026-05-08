"use client";

import Link from "next/link";
import { CategoryContentType } from "@/types";

type Props = {
  data: CategoryContentType;
};

export const ProjectItem = ({ data }: Props) => {
  return (
    <article className="relative isolate flex flex-col justify-end overflow-hidden rounded-2xl bg-gray-900 dark:bg-gray-700 px-8 py-8 pb-8 pt-80 sm:pt-48 lg:pt-80 group">
      <img
        src={data?.ImageUrl}
        alt={data?.Name}
        className="absolute inset-0 -z-10 h-full w-full object-cover scale-100 group-hover:scale-110 transition-all"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-gray-900 via-gray-900/40"></div>
      <div className="absolute inset-0 -z-10 rounded-2xl ring-1 ring-inset ring-gray-900/10"></div>
      <div className="flex flex-wrap items-center gap-y-1 overflow-hidden text-sm leading-6 text-gray-300">
        <time className="mr-8">{data?.Source1}</time>
      </div>
      <h3 className="mt-3 text-lg font-semibold leading-6 text-white line-clamp-2">
        <Link href={`/projects/${data?.UniqueName}`}>
          <span className="absolute inset-0"></span>
          {data?.Name}
        </Link>
      </h3>
      <Link
        href={`/projects/${data?.UniqueName}`}
        className="pt-4 flex items-center gap-2 transition-all relative z-50 -bottom-96 group-hover:bottom-0 group"
      >
        <h4 className="text-secondary">{data?.Link1}</h4>
        <svg
          className="h-2 group-hover:pl-1 transition-all fill-secondary"
          viewBox="0 0 492.004 492.004"
          stroke="currentColor"
        >
          <g>
            <path
              d="M382.678 226.804 163.73 7.86C158.666 2.792 151.906 0 144.698 0s-13.968 2.792-19.032 7.86l-16.124 16.12c-10.492 10.504-10.492 27.576 0 38.064L293.398 245.9l-184.06 184.06c-5.064 5.068-7.86 11.824-7.86 19.028 0 7.212 2.796 13.968 7.86 19.04l16.124 16.116c5.068 5.068 11.824 7.86 19.032 7.86s13.968-2.792 19.032-7.86L382.678 265c5.076-5.084 7.864-11.872 7.848-19.088.016-7.244-2.772-14.028-7.848-19.108z"
              opacity="1"
            ></path>
          </g>
        </svg>
      </Link>
    </article>
  );
};
