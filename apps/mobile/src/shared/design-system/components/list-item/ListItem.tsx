import { forwardRef, type ElementRef, type ReactNode } from "react";
import { Pressable, Text, View, type PressableProps } from "react-native";

import { twClassMerge } from "@/shared/design-system/utils";

export interface ListItemProps extends PressableProps {
  title: string;
  subtitle?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
}

export const ListItem = forwardRef<ElementRef<typeof Pressable>, ListItemProps>(
  ({ className, title, subtitle, leading, trailing, ...props }, ref) => (
    <Pressable
      ref={ref}
      accessibilityRole="button"
      className={twClassMerge(
        "flex-row items-center gap-3 rounded-lg bg-white px-4 py-3 active:bg-gray-100",
        className,
      )}
      {...props}
    >
      {leading ? <View className="shrink-0">{leading}</View> : null}
      <View className="min-w-0 flex-1 gap-0.5">
        <Text className="text-base font-medium text-gray-900" numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text className="text-sm text-gray-500" numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {trailing ? <View className="shrink-0">{trailing}</View> : null}
    </Pressable>
  ),
);

ListItem.displayName = "ListItem";
