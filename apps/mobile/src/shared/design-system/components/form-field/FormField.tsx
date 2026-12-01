import type { ReactNode } from "react";
import { View } from "react-native";

import { twClassMerge } from "@/shared/design-system/utils";

import { Text } from "../text";

export interface FormFieldProps {
  label?: string;
  description?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  label,
  description,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <View className={twClassMerge("gap-1.5", className)}>
      {label ? <Text variant="label">{label}</Text> : null}
      {children}
      {error ? (
        <Text variant="caption" className="text-red-600">
          {error}
        </Text>
      ) : description ? (
        <Text variant="caption">{description}</Text>
      ) : null}
    </View>
  );
}
