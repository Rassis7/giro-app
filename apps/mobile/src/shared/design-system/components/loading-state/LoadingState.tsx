import { ActivityIndicator, Text, View } from "react-native";

import { twClassMerge } from "@/shared/design-system/utils";

export interface LoadingStateProps {
  label?: string;
  className?: string;
}

export function LoadingState({ label, className }: LoadingStateProps) {
  return (
    <View
      className={twClassMerge(
        "items-center justify-center gap-3 p-6",
        className,
      )}
    >
      <ActivityIndicator size="large" color="#2563eb" />
      {label ? <Text className="text-sm text-gray-500">{label}</Text> : null}
    </View>
  );
}
