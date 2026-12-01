import { forwardRef, type ElementRef } from "react";
import { TextInput, type TextInputProps } from "react-native";
import { tv, type VariantProps } from "tailwind-variants";

import { twClassMerge } from "@/shared/design-system/utils";

export const inputVariants = tv({
  base: "h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-base text-gray-900 focus:border-blue-600",
  variants: {
    error: {
      true: "border-red-600 focus:border-red-600",
    },
    disabled: {
      true: "opacity-50",
    },
  },
  defaultVariants: {
    error: false,
    disabled: false,
  },
});

export type InputVariants = VariantProps<typeof inputVariants>;

export interface InputProps extends TextInputProps, InputVariants {}

export const Input = forwardRef<ElementRef<typeof TextInput>, InputProps>(
  ({ className, error, disabled, ...props }, ref) => (
    <TextInput
      ref={ref}
      editable={!disabled}
      placeholderTextColor="#9ca3af"
      className={twClassMerge(inputVariants({ error, disabled }), className)}
      {...props}
    />
  ),
);

Input.displayName = "Input";
