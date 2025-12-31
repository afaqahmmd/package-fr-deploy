import { forwardRef } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CustomButtonProps = React.ComponentPropsWithoutRef<typeof Button>;

export const CustomButton = forwardRef<HTMLButtonElement, CustomButtonProps>(
  ({ className, style, ...props }, ref) => {
    return (
      <Button
        ref={ref}
        style={{
          background:
            "linear-gradient(90.68deg, #03B4AB 0.5%, #07A4CD 99.34%)",
          ...style,
        }}
        className={cn(
          "text-white p-6 font-normal text-[16px] rounded-xl hover:opacity-90 transition-opacity",
          className
        )}
        {...props}
      />
    );
  }
);

CustomButton.displayName = "CustomButton";
