"use client";

import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-bold text-lg">
      {/* <a href="#" className="inline-block w-full sm:w-auto"> */}
      <Image
        src="/logo.png"
        alt="Package Logo"
        width={150}
        height={48}
        // className="h-10 md:h-12 w-auto object-contain"
      />
      {/* </a> */}
    </Link>
  );
}
