import { SVGProps } from "react"

const SvgComponent = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 24}
    height={props.height || 24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M8.962 20.771v-3.066c0-.78.636-1.414 1.424-1.42h2.886c.791 0 1.433.636 1.433 1.42v3.076c0 .662.534 1.204 1.203 1.219h1.924c1.918 0 3.473-1.54 3.473-3.438v0-8.724a2.44 2.44 0 0 0-.962-1.905l-6.58-5.248a3.18 3.18 0 0 0-3.945 0L3.267 7.943a2.42 2.42 0 0 0-.962 1.904v8.715C2.305 20.46 3.86 22 5.778 22h1.924c.685 0 1.24-.55 1.24-1.229v0"
    />
  </svg>
)

export default SvgComponent
