import {
  Controller,
  useFormContext,
  type FieldPath,
  type FieldValues,
} from 'react-hook-form';

import { FormField, Input, type InputProps } from '@/shared/design-system';

export interface ControlledTextFieldProps<TFieldValues extends FieldValues>
  extends Omit<InputProps, 'value' | 'onChangeText' | 'onBlur' | 'error'> {
  name: FieldPath<TFieldValues>;
  label?: string;
  description?: string;
}

export function ControlledTextField<TFieldValues extends FieldValues>({
  name,
  label,
  description,
  ...inputProps
}: ControlledTextFieldProps<TFieldValues>) {
  const { control } = useFormContext<TFieldValues>();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <FormField label={label} description={description} error={error?.message}>
          <Input
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={Boolean(error)}
            {...inputProps}
          />
        </FormField>
      )}
    />
  );
}
