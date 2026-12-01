import type { ReactNode } from "react";
import { Text, View } from "react-native";

import { twClassMerge } from "@/shared/design-system/utils";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <View
      className={twClassMerge(
        "items-center justify-center gap-2 p-6",
        className,
      )}
    >
      {icon ? <View className="mb-1">{icon}</View> : null}
      <Text className="text-center text-base font-medium text-gray-900">
        {title}
      </Text>
      {description ? (
        <Text className="text-center text-sm text-gray-500">{description}</Text>
      ) : null}
      {action ? <View className="mt-2">{action}</View> : null}
    </View>
  );
}
