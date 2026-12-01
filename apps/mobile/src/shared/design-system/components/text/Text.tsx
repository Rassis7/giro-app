import { forwardRef, type ElementRef } from "react";
import { Text as RNText, type TextProps as RNTextProps } from "react-native";
import { tv, type VariantProps } from "tailwind-variants";

import { twClassMerge } from "@/shared/design-system/utils";
import { typography } from "../../tokens";

export const textVariants = tv({
  base: "",
  variants: {
    variant: {
      heading1: typography.variants.heading1,
      heading2: typography.variants.heading2,
      heading3: typography.variants.heading3,
      heading4: typography.variants.heading4,
      body: typography.variants.body,
      bodyMedium: typography.variants.bodyMedium,
      label: typography.variants.label,
      caption: typography.variants.caption,
    },
    weight: {
      normal: typography.weights.normal,
      medium: typography.weights.medium,
      semibold: typography.weights.semibold,
      bold: typography.weights.bold,
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

export type TextVariants = VariantProps<typeof textVariants>;

export interface TextProps extends RNTextProps, TextVariants {}

export const Text = forwardRef<ElementRef<typeof RNText>, TextProps>(
  ({ className, variant, weight, ...props }, ref) => (
    <RNText
      ref={ref}
      className={twClassMerge(textVariants({ variant, weight }), className)}
      {...props}
    />
  ),
);

Text.displayName = "Text";
