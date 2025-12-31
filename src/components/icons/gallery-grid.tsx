import * as React from "react";
import { SVGProps } from "react";

const SvgComponent = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 24}
    height={props.height || 24}
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <path
      fill="url(#a)"
      d="M22 8.52V3.98C22 2.57 21.36 2 19.77 2h-4.04c-1.59 0-2.23.57-2.23 1.98v4.53c0 1.42.64 1.98 2.23 1.98h4.04c1.59.01 2.23-.56 2.23-1.97Z"
      opacity={0.4}
    />
    <path
      fill="url(#b)"
      d="M22 19.77v-4.04c0-1.59-.64-2.23-2.23-2.23h-4.04c-1.59 0-2.23.64-2.23 2.23v4.04c0 1.59.64 2.23 2.23 2.23h4.04c1.59 0 2.23-.64 2.23-2.23Z"
    />
    <path
      fill="url(#c)"
      d="M10.5 8.52V3.98C10.5 2.57 9.86 2 8.27 2H4.23C2.64 2 2 2.57 2 3.98v4.53c0 1.42.64 1.98 2.23 1.98h4.04c1.59.01 2.23-.56 2.23-1.97Z"
    />
    <path
      fill="url(#d)"
      d="M10.5 19.77v-4.04c0-1.59-.64-2.23-2.23-2.23H4.23c-1.59 0-2.23.64-2.23 2.23v4.04C2 21.36 2.64 22 4.23 22h4.04c1.59 0 2.23-.64 2.23-2.23Z"
      opacity={0.4}
    />
    <defs>
      <linearGradient
        id="a"
        x1={13.5}
        x2={22}
        y1={5.608}
        y2={5.709}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#03B4AB" />
        <stop offset={1} stopColor="#07A4CD" />
      </linearGradient>
      <linearGradient
        id="b"
        x1={13.5}
        x2={22}
        y1={17.113}
        y2={17.213}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#03B4AB" />
        <stop offset={1} stopColor="#07A4CD" />
      </linearGradient>
      <linearGradient
        id="c"
        x1={2}
        x2={10.5}
        y1={5.608}
        y2={5.709}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#03B4AB" />
        <stop offset={1} stopColor="#07A4CD" />
      </linearGradient>
      <linearGradient
        id="d"
        x1={2}
        x2={10.5}
        y1={17.113}
        y2={17.213}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#03B4AB" />
        <stop offset={1} stopColor="#07A4CD" />
      </linearGradient>
    </defs>
  </svg>
);

export default SvgComponent;
