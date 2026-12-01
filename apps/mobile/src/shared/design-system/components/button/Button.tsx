import { forwardRef, type ElementRef, type ReactNode } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  type PressableProps,
} from "react-native";
import { tv, type VariantProps } from "tailwind-variants";

import { twClassMerge } from "@/shared/design-system/utils";

export const buttonVariants = tv({
  base: "flex-row items-center justify-center gap-2 rounded-lg",
  variants: {
    variant: {
      primary: "bg-blue-600 active:bg-blue-700",
      secondary: "bg-gray-100 active:bg-gray-200",
      ghost: "bg-transparent active:bg-gray-100",
      destructive: "bg-red-600 active:bg-red-700",
    },
    size: {
      sm: "h-9 px-3",
      md: "h-11 px-5",
      lg: "h-12 px-6",
      iconSm: "h-9 w-9",
      icon: "h-11 w-11",
      iconLg: "h-12 w-12",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export type ButtonVariants = VariantProps<typeof buttonVariants>;

export interface ButtonProps extends PressableProps, ButtonVariants {
  loading?: boolean;
  children?: ReactNode;
}

const labelColorByVariant: Record<
  NonNullable<ButtonVariants["variant"]>,
  string
> = {
  primary: "text-white",
  secondary: "text-gray-900",
  ghost: "text-gray-900",
  destructive: "text-white",
};

export const Button = forwardRef<ElementRef<typeof Pressable>, ButtonProps>(
  (
    { className, variant, size, disabled, loading = false, children, ...props },
    ref,
  ) => {
    const isDisabled = disabled || loading;
    const resolvedVariant = variant ?? "primary";

    return (
      <Pressable
        ref={ref}
        accessibilityRole="button"
        disabled={isDisabled}
        className={twClassMerge(
          buttonVariants({ variant: resolvedVariant, size }),
          isDisabled && "opacity-50",
          className,
        )}
        {...props}
      >
        {loading ? <ActivityIndicator size="small" color="white" /> : null}
        <Text
          className={twClassMerge(
            "text-base font-semibold",
            labelColorByVariant[resolvedVariant],
          )}
        >
          {children}
        </Text>
      </Pressable>
    );
  },
);

Button.displayName = "Button";
