import { forwardRef, type ElementRef } from "react";
import { Text, View, type TextProps, type ViewProps } from "react-native";

import { twClassMerge } from "@/shared/design-system/utils";

export const Card = forwardRef<ElementRef<typeof View>, ViewProps>(
  ({ className, ...props }, ref) => (
    <View
      ref={ref}
      className={twClassMerge(
        "overflow-hidden rounded-xl border border-gray-200 bg-white",
        className,
      )}
      {...props}
    />
  ),
);
Card.displayName = "Card";

export const CardHeader = forwardRef<ElementRef<typeof View>, ViewProps>(
  ({ className, ...props }, ref) => (
    <View
      ref={ref}
      className={twClassMerge("gap-1.5 p-4", className)}
      {...props}
    />
  ),
);
CardHeader.displayName = "CardHeader";

export const CardTitle = forwardRef<ElementRef<typeof Text>, TextProps>(
  ({ className, ...props }, ref) => (
    <Text
      ref={ref}
      className={twClassMerge("text-lg font-semibold text-gray-900", className)}
      {...props}
    />
  ),
);
CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef<ElementRef<typeof Text>, TextProps>(
  ({ className, ...props }, ref) => (
    <Text
      ref={ref}
      className={twClassMerge("text-sm text-gray-500", className)}
      {...props}
    />
  ),
);
CardDescription.displayName = "CardDescription";

export const CardContent = forwardRef<ElementRef<typeof View>, ViewProps>(
  ({ className, ...props }, ref) => (
    <View
      ref={ref}
      className={twClassMerge("p-4 pt-0", className)}
      {...props}
    />
  ),
);
CardContent.displayName = "CardContent";

export const CardFooter = forwardRef<ElementRef<typeof View>, ViewProps>(
  ({ className, ...props }, ref) => (
    <View
      ref={ref}
      className={twClassMerge("flex-row items-center p-4 pt-0", className)}
      {...props}
    />
  ),
);
CardFooter.displayName = "CardFooter";
