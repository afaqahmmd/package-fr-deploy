import Image from "next/image";
import { Button } from "@/components/ui/button";
import { FooterLink } from "./footer-link";
import Link from "next/link";
import { fetchHomepageCategories } from "@/src/lib/api/home";
import { Category } from "@/src/types/category";
import { useEffect, useState } from "react";

const PRODUCT_CATEGORIES = [
  { label: "Popular Products", href: "#" },
  { label: "Best Sellers", href: "#" },
  { label: "Packages", href: "#" },
  { label: "Fresh Essential Pack", href: "#" },
  { label: "Pantry Must Have", href: "#" },
  { label: "Empowerment packs", href: "#" },
];

const FOOTER_LINKS = [
  { label: "About Us", href: "#" },
  { label: "Delivery Policy", href: "#" },
  { label: "FAQ", href: "#" },
  { label: "Contact Us", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

const PAYMENT_METHODS = [
  { src: "/visa.png", alt: "Visa" },
  { src: "/mastercard.png", alt: "Mastercard" },
  { src: "/unionpay.png", alt: "Payment Gateway" },
  { src: "/amex.png", alt: "American Express" },
];

export function Footer() {
  const [categoriesData, setCategoriesData] = useState<Category[]>([]);
  const fetchCategories = async () => await fetchHomepageCategories();
  useEffect(() => {
    fetchCategories().then((data) => {
      setCategoriesData(data?.data || []);
    });
  }, []);

  return (
    <footer className="w-full border-t border-gray-200 bg-[#F4F8FB]">
      <div className="w-[85vw] mx-auto">
        {/* Help Section */}
        <div className="border-b border-gray-300">
          <div className="container mx-auto py-8 ">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
              {/* Help Text */}
              <div className="md:col-span-1">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  We Are Here To Help
                </h2>
                <p className="text-sm md:text-sm text-gray-500">
                  We are always ready to answer all your inquiries.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="flex flex-col sm:flex-row gap-3 md:col-span-2 md:justify-end">
                {/* WhatsApp Card */}
                <div className="flex items-center gap-3 px-4 md:px-6 py-3 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    fill="none"
                  >
                    <path
                      fill="url(#a)"
                      d="M17.45 22.75c-1.13 0-2.32-.27-3.55-.79-1.2-.51-2.41-1.21-3.59-2.06-1.17-.86-2.3-1.82-3.37-2.87-1.06-1.07-2.02-2.2-2.87-3.36-.86-1.2-1.55-2.4-2.04-3.56-.52-1.24-.78-2.44-.78-3.57 0-.78.14-1.52.41-2.21.28-.71.73-1.37 1.34-1.94.77-.76 1.65-1.14 2.59-1.14.39 0 .79.09 1.13.25.39.18.72.45.96.81L10 5.58c.21.29.37.57.48.85.13.3.2.6.2.89 0 .38-.11.75-.32 1.1a4 4 0 0 1-.67.85l-.68.71c.01.03.02.05.03.07.12.21.36.57.82 1.11.49.56.95 1.07 1.41 1.54.59.58 1.08 1.04 1.54 1.42.57.48.94.72 1.16.83l-.02.05.73-.72c.31-.31.61-.54.9-.69.55-.34 1.25-.4 1.95-.11.26.11.54.26.84.47l3.32 2.36c.37.25.64.57.8.95.15.38.22.73.22 1.08 0 .48-.11.96-.32 1.41-.21.45-.47.84-.8 1.2-.57.63-1.19 1.08-1.91 1.37-.69.28-1.44.43-2.23.43Zm-11.86-20c-.55 0-1.06.24-1.55.72-.46.43-.78.9-.98 1.41-.21.52-.31 1.07-.31 1.66 0 .93.22 1.94.66 2.98.45 1.06 1.08 2.16 1.88 3.26.8 1.1 1.71 2.17 2.71 3.18 1 .99 2.08 1.91 3.19 2.72 1.08.79 2.19 1.43 3.29 1.89 1.71.73 3.31.9 4.63.35.51-.21.96-.53 1.37-.99.23-.25.41-.52.56-.84.12-.25.18-.51.18-.77 0-.16-.03-.32-.11-.5a.757.757 0 0 0-.28-.3l-3.32-2.36c-.2-.14-.38-.24-.55-.31-.22-.09-.31-.18-.65.03-.2.1-.38.25-.58.45l-.76.75c-.39.38-.99.47-1.45.3l-.27-.12c-.41-.22-.89-.56-1.42-1.01-.48-.41-1-.89-1.63-1.51-.49-.5-.98-1.03-1.49-1.62-.47-.55-.81-1.02-1.02-1.41l-.12-.3c-.06-.23-.08-.36-.08-.5 0-.36.13-.68.38-.93l.75-.78c.2-.2.35-.39.45-.56.08-.13.11-.24.11-.34 0-.08-.03-.2-.08-.32-.07-.16-.18-.34-.32-.53L6.46 3.17a.922.922 0 0 0-.37-.31c-.16-.07-.33-.11-.5-.11Zm8.36 12.26-.16.68.27-.7c-.05-.01-.09 0-.11.02Z"
                    />
                    <path
                      fill="url(#b)"
                      d="M18.5 9.75c-.41 0-.75-.34-.75-.75 0-.36-.36-1.11-.96-1.75-.59-.63-1.24-1-1.79-1-.41 0-.75-.34-.75-.75s.34-.75.75-.75c.97 0 1.99.52 2.88 1.47.83.89 1.37 1.98 1.37 2.78 0 .41-.34.75-.75.75Z"
                    />
                    <path
                      fill="url(#c)"
                      d="M22 9.75c-.41 0-.75-.34-.75-.75 0-3.45-2.8-6.25-6.25-6.25-.41 0-.75-.34-.75-.75s.34-.75.75-.75c4.27 0 7.75 3.48 7.75 7.75 0 .41-.34.75-.75.75Z"
                    />
                    <defs>
                      <linearGradient
                        id="a"
                        x1={1.25}
                        x2={22.709}
                        y1={10.387}
                        y2={10.641}
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#03B4AB" />
                        <stop offset={1} stopColor="#07A4CD" />
                      </linearGradient>
                      <linearGradient
                        id="b"
                        x1={14.25}
                        x2={19.25}
                        y1={6.875}
                        y2={6.934}
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#03B4AB" />
                        <stop offset={1} stopColor="#07A4CD" />
                      </linearGradient>
                      <linearGradient
                        id="c"
                        x1={14.25}
                        x2={22.75}
                        y1={4.862}
                        y2={4.963}
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#03B4AB" />
                        <stop offset={1} stopColor="#07A4CD" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="min-w-0">
                    {/* <p className="text-xs md:text-sm text-gray-500">WhatsApp</p> */}
                    <a
                      href="tel:+971501303302"
                      className="font-semibold text-sm  text-gray-900 hover:text-teal-500 truncate"
                    >
                      +971 50 130 3302
                    </a>
                  </div>
                </div>

                {/* Email Card */}
                <div className="flex items-center gap-3 px-4 md:px-6 py-3 border border-gray-200 rounded-lg bg-white hover:shadow-md transition-shadow">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17 21.25H7C3.35 21.25 1.25 19.15 1.25 15.5V8.5C1.25 4.85 3.35 2.75 7 2.75H17C20.65 2.75 22.75 4.85 22.75 8.5V15.5C22.75 19.15 20.65 21.25 17 21.25ZM7 4.25C4.14 4.25 2.75 5.64 2.75 8.5V15.5C2.75 18.36 4.14 19.75 7 19.75H17C19.86 19.75 21.25 18.36 21.25 15.5V8.5C21.25 5.64 19.86 4.25 17 4.25H7Z"
                      fill="url(#paint0_linear_3196_38935)"
                    />
                    <path
                      d="M11.9988 12.868C11.1588 12.868 10.3088 12.608 9.6588 12.078L6.5288 9.57802C6.2088 9.31802 6.14881 8.84802 6.4088 8.52802C6.66881 8.20802 7.13881 8.14802 7.45881 8.40802L10.5888 10.908C11.3488 11.518 12.6388 11.518 13.3988 10.908L16.5288 8.40802C16.8488 8.14802 17.3288 8.19802 17.5788 8.52802C17.8388 8.84802 17.7888 9.32802 17.4588 9.57802L14.3288 12.078C13.6888 12.608 12.8388 12.868 11.9988 12.868Z"
                      fill="url(#paint1_linear_3196_38935)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_3196_38935"
                        x1="1.25"
                        y1="10.6125"
                        x2="22.7485"
                        y2="10.9077"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#03B4AB" />
                        <stop offset="1" stopColor="#07A4CD" />
                      </linearGradient>
                      <linearGradient
                        id="paint1_linear_3196_38935"
                        x1="6.24609"
                        y1="10.2082"
                        x2="17.7361"
                        y2="10.5456"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#03B4AB" />
                        <stop offset="1" stopColor="#07A4CD" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="min-w-0">
                    {/* <p className="text-xs md:text-sm text-gray-500">Email</p> */}
                    <a
                      href="mailto:info@thepackage.ae"
                      className="font-semibold text-sm text-gray-900 hover:text-teal-500 truncate"
                    >
                      info@thepackage.ae
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Section */}
        <div className="container mx-auto py-8 ">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ">
            {/* Logo & Social */}
            <div>
              <div className="mb-6">
                <a
                  title="logoImage"
                  href="#"
                  className="inline-block w-full sm:w-auto"
                >
                  <Image
                    src="/logo-footer.png"
                    alt="LOGO"
                    width={150}
                    height={48}
                    //   className="h-10 md:h-12 w-auto object-contain"
                  />
                </a>
              </div>
              <div className="flex gap-2">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full  bg-gray-200 flex items-center justify-center hover:border-teal-500 hover:text-teal-500 transition-colors"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M14.1667 1.66667C15.2708 1.66667 16.3177 2.10417 17.1094 2.89062C17.901 3.67708 18.3333 4.72917 18.3333 5.83333V14.1667C18.3333 15.2708 17.8958 16.3177 17.1094 17.1094C16.3229 17.901 15.2708 18.3333 14.1667 18.3333H5.83333C4.72917 18.3333 3.68229 17.8958 2.89062 17.1094C2.09896 16.3229 1.66667 15.2708 1.66667 14.1667V5.83333C1.66667 4.72917 2.10417 3.68229 2.89062 2.89062C3.67708 2.09896 4.72917 1.66667 5.83333 1.66667H14.1667ZM14.1667 0H5.83333C2.625 0 0 2.625 0 5.83333V14.1667C0 17.375 2.625 20 5.83333 20H14.1667C17.375 20 20 17.375 20 14.1667V5.83333C20 2.625 17.375 0 14.1667 0Z"
                      fill="#01080E"
                    />
                    <path
                      d="M15.4167 5.83203C14.724 5.83203 14.1667 5.27474 14.1667 4.58203C14.1667 3.88932 14.724 3.33203 15.4167 3.33203C16.1042 3.33203 16.6667 3.88932 16.6667 4.58203C16.6667 5.27474 16.1042 5.83203 15.4167 5.83203ZM10 6.66536C11.8385 6.66536 13.3333 8.16016 13.3333 9.9987C13.3333 11.8372 11.8385 13.332 10 13.332C8.16146 13.332 6.66667 11.8372 6.66667 9.9987C6.66667 8.16016 8.16146 6.66536 10 6.66536ZM10 4.9987C7.23958 4.9987 5 7.23828 5 9.9987C5 12.7591 7.23958 14.9987 10 14.9987C12.7604 14.9987 15 12.7591 15 9.9987C15 7.23828 12.7604 4.9987 10 4.9987Z"
                      fill="#01080E"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full  bg-gray-200 flex items-center justify-center hover:border-teal-500 hover:text-teal-500 transition-colors"
                >
                  <svg
                    width="9"
                    height="16"
                    viewBox="0 0 9 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5.39323 16V8.70166H7.84305L8.20981 5.8574H5.39323V4.04137C5.39323 3.21787 5.62197 2.65668 6.80289 2.65668L8.30905 2.65602V0.112121C8.04844 0.0774468 7.15442 0 6.11433 0C3.94272 0 2.45607 1.32551 2.45607 3.75978V5.8574H0V8.70166H2.45607V16H5.39323Z"
                      fill="#01080E"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full  bg-gray-200 flex items-center justify-center hover:border-teal-500 hover:text-teal-500 transition-colors"
                >
                  <svg
                    width="20"
                    height="19"
                    viewBox="0 0 20 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2.65535 15.8618C2.88286 16.8619 3.12704 17.2761 4.43875 17.0611C4.82043 16.9977 5.29712 16.9186 5.8838 17.0152C6.85717 17.1769 9.4306 20.4553 13.0899 17.5636C13.8041 17.0636 14.1941 16.7869 15.58 17.0586C16.185 17.1761 16.9609 17.0519 17.3401 15.8618C20.956 15.211 20.1793 13.2168 19.0959 13.0426C17.2125 12.7351 15.9633 10.7908 15.83 10.1708C15.9625 10.0891 16.2525 9.9883 16.4375 9.92497C19.4918 8.86826 17.7917 6.2965 15.715 7.08986C15.8508 4.92312 15.89 3.18722 14.1174 1.523C12.2332 -0.2404 9.32226 -0.321237 7.42136 0.51296C4.10791 1.96135 4.13374 4.76728 4.28125 7.1232C2.96036 6.61818 2.0645 7.34571 1.92033 8.09157C1.70199 9.26744 2.82536 9.66246 3.49538 9.8983C3.72956 9.9808 4.12041 10.1183 4.17957 10.1625C4.10707 10.2466 3.68706 12.1142 1.19947 12.9392C0.72445 13.0967 0.275267 13.2459 0.0802601 13.6809C-0.0355774 13.9409 -0.0264104 14.2326 0.110261 14.5468C0.446107 15.3268 1.53781 15.6618 2.65535 15.8618ZM5.25128 10.8475C5.8013 9.73913 5.07961 9.13494 3.91123 8.72326C3.66456 8.63659 3.20621 8.47492 3.1462 8.32658C3.16704 8.27407 3.33121 8.16907 3.48705 8.16907C3.53538 8.1724 3.67372 8.22574 3.76539 8.25991C7.7172 9.75663 3.05453 3.78141 7.92221 1.65467C9.4131 1.00131 11.7915 1.05298 13.2632 2.4322C15.6225 4.64561 13.7666 7.87739 14.79 8.34324C15.5183 8.67409 16.215 8.1649 16.4667 8.1574C16.6625 8.1574 16.8334 8.27407 16.8517 8.31574C16.855 8.46325 16.3392 8.64159 16.0308 8.74826C14.6058 9.24078 14.1608 9.8308 14.9666 11.3C15.5742 12.4084 16.8592 13.7876 18.5609 14.206C17.3667 14.896 16.46 14.2885 16.195 15.3318C16.0583 15.886 15.9708 15.8668 15.82 15.8377C11.5982 15.011 11.8865 19.3961 7.59553 16.5302C6.13131 15.5527 5.84547 15.6568 3.94123 15.8768C3.86123 15.5627 3.80956 15.2227 3.69872 15.0177C3.39788 14.461 2.28451 14.7426 1.41198 14.1835C3.16287 13.5843 4.34708 12.8792 5.25128 10.8475Z"
                      fill="#01080E"
                    />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full  bg-gray-200 flex items-center justify-center hover:border-teal-500 hover:text-teal-500 transition-colors"
                >
                  <svg
                    width="20"
                    height="19"
                    viewBox="0 0 20 19"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M15.7512 0H18.818L12.1179 7.65772L20 18.0782H13.8284L8.99458 11.7582L3.46359 18.0782H0.394938L7.5613 9.88736L0 0H6.32828L10.6976 5.77667L15.7512 0ZM14.6748 16.2425H16.3742L5.4049 1.73921H3.58133L14.6748 16.2425Z"
                      fill="#01080E"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Products Categories */}
            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mb-4">
                Products Categories
              </h3>
              <ul
                className={`space-y-2 ${
                  categoriesData.length > 8 ? "columns-2 gap-x-0" : "columns-1"
                }`}
              >
                {categoriesData?.map((category) => (
                  <li key={category.uuid}>
                    <FooterLink
                      href={`/products?categoryId=${category.uuid}`}
                      label={category.name}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2">
                Newsletter
              </h3>
              <p className="text-sm md:text-base text-gray-500 mb-4 md:mb-6">
                signup for exclusive deals
              </p>
              <div className="flex flex-col sm:flex-row items-center  border bg-white  border-gray-300 rounded-lg p-0.5 w-[95%]">
                <input
                  type="email"
                  placeholder="enter your email"
                  className="flex-1 px-3 md:px-4 py-3 bg-white  text-sm focus:outline-none focus:border-teal-500"
                />
                <Button
                  className=" px-4  py-3 h-full rounded-r-md text-sm md:text-base w-full sm:w-auto"
                  variant={"gradient"}
                >
                  Subscribe
                </Button>
              </div>

              {/* Get The App */}
              <div>
                <h3 className="text-base md:text-lg font-bold text-gray-900 my-4">
                  Get The App
                </h3>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Link
                    href="/"
                    className="inline-block w-full sm:w-auto border border-gray-50"
                  >
                    <Image
                      src="/appstore.png"
                      alt="Download on App Store"
                      width={140}
                      height={48}
                      //   className="h-10  w-auto object-contain"
                    />
                  </Link>
                  <Link href="/" className="inline-block w-full sm:w-auto">
                    <Image
                      src="/googleplay.png"
                      alt="Get it on Google Play"
                      width={140}
                      height={48}
                      //   className="h-10  w-auto object-contain"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-300">
          <div className="container mx-auto py-4 ">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-center">
              {/* Copyright */}
              <div className="text-center sm:text-left">
                <p className="text-xs md:text-xs text-gray-500">
                  ©2025 Nexus Aeon All rights reserved
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 md:gap-4">
                {PAYMENT_METHODS.map((method, i) => (
                  <Image
                    key={i}
                    src={method.src}
                    alt={method.alt}
                    width={40}
                    height={24}
                    //   className="md:h-6 object-contain"
                  />
                ))}
              </div>

              {/* Footer Links */}

              <div className="flex flex-wrap justify-center sm:justify-end gap-3 text-xs md:text-xs">
                {FOOTER_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-gray-600 hover:text-teal-500 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
