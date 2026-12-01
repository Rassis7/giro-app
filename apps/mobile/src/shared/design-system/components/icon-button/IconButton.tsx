import { forwardRef, type ElementRef, type ReactNode } from "react";
import { Pressable, type PressableProps } from "react-native";
import { tv, type VariantProps } from "tailwind-variants";

import { twClassMerge } from "@/shared/design-system/utils";

export const iconButtonVariants = tv({
  base: "items-center justify-center rounded-lg",
  variants: {
    variant: {
      default: "bg-gray-100 active:bg-gray-200",
      ghost: "bg-transparent active:bg-gray-100",
    },
    size: {
      sm: "h-9 w-9",
      md: "h-11 w-11",
      lg: "h-12 w-12",
    },
  },
  defaultVariants: {
    variant: "ghost",
    size: "md",
  },
});

export type IconButtonVariants = VariantProps<typeof iconButtonVariants>;

export interface IconButtonProps extends PressableProps, IconButtonVariants {
  children: ReactNode;
}

export const IconButton = forwardRef<
  ElementRef<typeof Pressable>,
  IconButtonProps
>(({ className, variant, size, disabled, children, ...props }, ref) => (
  <Pressable
    ref={ref}
    accessibilityRole="button"
    disabled={disabled}
    className={twClassMerge(
      iconButtonVariants({ variant, size }),
      disabled && "opacity-50",
      className,
    )}
    {...props}
  >
    {children}
  </Pressable>
));

IconButton.displayName = "IconButton";
