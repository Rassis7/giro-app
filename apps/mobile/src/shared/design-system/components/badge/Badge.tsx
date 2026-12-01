import { forwardRef, type ElementRef, type ReactNode } from "react";
import { Text, View, type ViewProps } from "react-native";
import { tv, type VariantProps } from "tailwind-variants";

import { twClassMerge } from "@/shared/design-system/utils";

export const badgeVariants = tv({
  base: "flex-row items-center self-start rounded-full px-2.5 py-0.5",
  variants: {
    variant: {
      default: "bg-blue-600",
      secondary: "bg-gray-100",
      destructive: "bg-red-600",
      outline: "border border-gray-300 bg-transparent",
      success: "bg-green-600",
      warning: "bg-amber-600",
      info: "bg-sky-600",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type BadgeVariants = VariantProps<typeof badgeVariants>;

export interface BadgeProps extends ViewProps, BadgeVariants {
  children: ReactNode;
}

const labelColorByVariant: Record<
  NonNullable<BadgeVariants["variant"]>,
  string
> = {
  default: "text-white",
  secondary: "text-gray-900",
  destructive: "text-white",
  outline: "text-gray-800",
  success: "text-white",
  warning: "text-white",
  info: "text-white",
};

export const Badge = forwardRef<ElementRef<typeof View>, BadgeProps>(
  ({ className, variant, children, ...props }, ref) => {
    const resolvedVariant = variant ?? "default";

    return (
      <View
        ref={ref}
        className={twClassMerge(
          badgeVariants({ variant: resolvedVariant }),
          className,
        )}
        {...props}
      >
        <Text
          className={twClassMerge(
            "text-xs font-medium",
            labelColorByVariant[resolvedVariant],
          )}
        >
          {children}
        </Text>
      </View>
    );
  },
);

Badge.displayName = "Badge";
