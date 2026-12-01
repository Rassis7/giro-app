import type { ReactNode } from "react";
import { Text, View } from "react-native";

import { twClassMerge } from "@/shared/design-system/utils";

import { Button } from "../button";

export interface ErrorStateProps {
  message?: string;
  description?: string;
  icon?: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  children?: ReactNode;
  className?: string;
}

export function ErrorState({
  message = "Algo deu errado.",
  description,
  icon,
  onRetry,
  retryLabel = "Tentar novamente",
  children,
  className,
}: ErrorStateProps) {
  return (
    <View
      className={twClassMerge(
        "items-center justify-center gap-2 p-6",
        className,
      )}
    >
      {icon ? <View className="mb-1">{icon}</View> : null}
      <Text className="text-center text-base font-medium text-gray-900">
        {message}
      </Text>
      {description ? (
        <Text className="text-center text-sm text-gray-500">{description}</Text>
      ) : null}
      {children ? <View className="mt-1">{children}</View> : null}
      {onRetry ? (
        <Button
          variant="secondary"
          size="sm"
          className="mt-2"
          onPress={onRetry}
        >
          {retryLabel}
        </Button>
      ) : null}
    </View>
  );
}
