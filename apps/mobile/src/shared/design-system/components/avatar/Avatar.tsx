import { Image } from "expo-image";
import { forwardRef, type ElementRef, useState } from "react";
import { Text, View, type ViewProps } from "react-native";
import { tv, type VariantProps } from "tailwind-variants";

import { twClassMerge } from "@/shared/design-system/utils";

export const avatarVariants = tv({
  base: "items-center justify-center overflow-hidden rounded-full bg-gray-200",
  variants: {
    size: {
      sm: "h-8 w-8",
      md: "h-10 w-10",
      lg: "h-12 w-12",
      xl: "h-16 w-16",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type AvatarVariants = VariantProps<typeof avatarVariants>;

export interface AvatarProps
  extends Omit<ViewProps, "children">, AvatarVariants {
  src?: string;
  fallback?: string;
}

const fallbackTextBySize: Record<
  NonNullable<AvatarVariants["size"]>,
  string
> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
  xl: "text-lg",
};

export const Avatar = forwardRef<ElementRef<typeof View>, AvatarProps>(
  ({ className, size, src, fallback, ...props }, ref) => {
    const [hasError, setHasError] = useState(false);
    const resolvedSize = size ?? "md";
    const showFallback = !src || hasError;

    return (
      <View
        ref={ref}
        className={twClassMerge(
          avatarVariants({ size: resolvedSize }),
          className,
        )}
        {...props}
      >
        {showFallback ? (
          <Text
            className={twClassMerge(
              "font-medium text-gray-600",
              fallbackTextBySize[resolvedSize],
            )}
          >
            {fallback}
          </Text>
        ) : (
          <Image
            source={{ uri: src }}
            className="h-full w-full"
            contentFit="cover"
            onError={() => setHasError(true)}
            accessibilityLabel={fallback}
          />
        )}
      </View>
    );
  },
);

Avatar.displayName = "Avatar";
