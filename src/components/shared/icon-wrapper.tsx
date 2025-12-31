import React from "react";

const IconWrapper = ({
  children,
  ...props
}: {
  onClick?: () => void;
  children: React.ReactNode;
}) => {
  return (
    <div
      {...props}
      className="p-2 w-10 cursor-pointer transition-all duration-300 hover:bg-[#f3f3f3] h-10 flex items-center justify-center rounded-xl border border-[#C8D1DA] bg-[#F4F8FB]"
    >
      {children}
    </div>
  );
};

export default IconWrapper;
