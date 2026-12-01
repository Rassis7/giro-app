import type { ReactNode } from "react";
import { View } from "react-native";
import {
  FormProvider,
  type FieldValues,
  type UseFormReturn,
} from "react-hook-form";

import { twClassMerge } from "@/shared/design-system";

export interface FormProps<TFieldValues extends FieldValues> {
  form: UseFormReturn<TFieldValues>;
  children: ReactNode;
  className?: string;
}

export function Form<TFieldValues extends FieldValues>({
  form,
  children,
  className,
}: FormProps<TFieldValues>) {
  return (
    <FormProvider {...form}>
      <View className={twClassMerge("gap-4", className)}>{children}</View>
    </FormProvider>
  );
}
