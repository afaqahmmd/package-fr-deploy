"use client";

import {
  Search,
  Globe,
  User,
  LogOut,
  BoxIcon,
  MapPin,
  ArrowDown,
  ChevronDown,
} from "lucide-react";
import Heart from "@/src/components/icons/heart";
import { Logo } from "./logo";
import { CartButton } from "./cart-button";
import { WishlistButton } from "./wishlist-button";
import BasketIcon from "@/src/components/icons/basket";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";
import { useAuthStore } from "@/src/store/auth-store";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { PackageButton } from "./package-button";

export function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("English");

  const router = useRouter();

  const { user, isAuthenticated, logout } = useAuthStore();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Handle search functionality
      console.log("Search:", searchQuery);
    }
  };

  // const handleSearch = () => {
  //   if (searchQuery.trim()) {
  //     // Handle search functionality
  //     router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
  //   }
  // };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const getInitials = (name: string) => {
    return name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-b-gray-200 bg-[#F4F8FB]! backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className=" py-2 w-[85vw] mx-auto">
        {/* Main navbar content */}
        <div className="flex items-center justify-between gap-4">
          {/* Left side - Logo */}
          <div className="shrink-0">
            <Logo />
          </div>

          {/* Center - Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md items-center">
            <div className="flex w-full items-center rounded-md ">
              <Input
                placeholder="Search package, products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                className="border border-r-0 rounded-none rounded-l-md border-gray-300 h-10 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
              />
              <Button
                onClick={handleSearch}
                className="h-10 rounded-none rounded-r-md bg-teal-500 hover:bg-teal-600 text-white px-4"
                variant="gradient"
                size="sm"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right side - Actions */}
          <div className="flex items-center gap-1 ">
            {/* Language Selector */}
            <div className="hidden md:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 text-sm font-normal"
                  >
                    <Globe className="h-4 w-4" />
                    {language}
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="bg-white border border-gray-400 rounded-lg shadow-md"
                >
                  <DropdownMenuItem
                    className="hover:bg-teal-50 cursor-pointer"
                    onClick={() => setLanguage("English")}
                  >
                    English
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="hover:bg-teal-50 cursor-pointer"
                    onClick={() => setLanguage("Spanish")}
                  >
                    Spanish
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="hover:bg-teal-50 cursor-pointer"
                    onClick={() => setLanguage("French")}
                  >
                    French
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="hover:bg-teal-50 cursor-pointer"
                    onClick={() => setLanguage("German")}
                  >
                    German
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Separator */}
            <Separator
              orientation="vertical"
              className="h-6 hidden md:block bg-gray-300"
            />

            {/* Wishlist Button */}
            <WishlistButton />

            {/* Separator */}
            <Separator
              orientation="vertical"
              className="h-6 hidden md:block bg-gray-300"
            />

            {/* Cart Button */}
            <CartButton />

            {/* Separator */}
            <Separator
              orientation="vertical"
              className="h-6 hidden md:block bg-gray-300"
            />

            {!isAuthenticated && <PackageButton />}

            {!isAuthenticated && (
              <Separator
                orientation="vertical"
                className="h-6 hidden md:block bg-gray-300"
              />
            )}

            {/* User Menu or Login Button */}
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-10 w-10 rounded-full"
                  >
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-linear-to-r from-[#03B4AB] to-[#07A4CD] text-lg text-white">
                        {getInitials(user.first_name)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="
      w-60 
      bg-white 
      rounded-xl 
      shadow-lg 
      border
      border-gray-200 
      p-2 
      animate-in fade-in-0 zoom-in-95 
      data-[side=bottom]:slide-in-from-top-2
      data-[side=top]:slide-in-from-bottom-2
    "
                >
                  <DropdownMenuLabel>
                    <div className="flex flex-col space-y-1 text-gray-700">
                      <p className="text-sm font-medium leading-none">
                        {user.full_name}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>

                  <DropdownMenuSeparator className="my-2 bg-gray-200" />

                  <DropdownMenuItem
                    onClick={() => router.push("/profile?tab=orders")}
                    className="cursor-pointer rounded-lg px-3 py-2 hover:bg-gray-100 focus:bg-gray-100"
                  >
                    <BoxIcon className="mr-2 h-4 w-4 text-gray-600" />
                    Orders
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => router.push("/profile?tab=profile")}
                    className="cursor-pointer rounded-lg px-3 py-2 hover:bg-gray-100 focus:bg-gray-100"
                  >
                    <User className="mr-2 h-4 w-4 text-gray-600" />
                    Profile
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => router.push("/profile?tab=wishlist")}
                    className="cursor-pointer rounded-lg px-3 py-2 hover:bg-gray-100 focus:bg-gray-100"
                  >
                    <Heart className="mr-2 h-4 w-4" fill="#5b5b5b" />
                    Wishlist
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => router.push("/packages")}
                    className="cursor-pointer rounded-lg px-3 py-2 hover:bg-gray-100 focus:bg-gray-100"
                  >
                    <BasketIcon className="mr-2 h-4 w-4 text-gray-600" />
                    My Packages
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    onClick={() => router.push("/profile?tab=addresses")}
                    className="cursor-pointer rounded-lg px-3 py-2 hover:bg-gray-100 focus:bg-gray-100"
                  >
                    <MapPin className="mr-2 h-4 w-4 text-gray-600" />
                    Addresses
                  </DropdownMenuItem>

                  {user.is_admin && (
                    <DropdownMenuItem
                      onClick={() => router.push("/admin")}
                      className="cursor-pointer rounded-lg px-3 py-2 hover:bg-gray-100 focus:bg-gray-100"
                    >
                      <User className="mr-2 h-4 w-4 text-gray-600" />
                      Admin Dashboard
                    </DropdownMenuItem>
                  )}

                  <DropdownMenuSeparator className="my-2" />

                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer rounded-lg px-3 py-2 text-red-600 hover:bg-red-50 focus:bg-red-50"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => router.push("/login")}
                  className="text-sm font-medium cursor-pointer hover:text-teal-500"
                >
                  Login
                </Button>
                <Button
                  size="sm"
                  variant={"gradient"}
                  onClick={() => router.push("/register")}
                  className="bg-teal-500 hover:bg-teal-600 text-white text-sm font-medium cursor-pointer"
                >
                  Register
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* User Menu */}
        {/* <UserMenu /> */}

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-4">
          <div className="flex w-full items-center rounded-md border border-input bg-background">
            <Input
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button
              onClick={handleSearch}
              className="h-10 rounded-none rounded-r-md bg-teal-500 hover:bg-teal-600 text-white px-4"
              size="sm"
            >
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
