import React from 'react';
import { Input as TamaguiInput, InputProps as TamaguiInputProps, YStack, Text } from '@tamagui/core';

export interface InputProps extends TamaguiInputProps {
  label?: string;
  error?: string;
  required?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  required,
  ...props
}) => {
  return (
    <YStack space="$2">
      {label && (
        <Text fontSize={14} fontWeight="500" color="$color">
          {label}
          {required && <Text color="$error"> *</Text>}
        </Text>
      )}
      <TamaguiInput
        height={48}
        paddingHorizontal={12}
        borderRadius={8}
        borderWidth={1}
        borderColor={error ? '$error' : '$borderColor'}
        backgroundColor="$background"
        color="$color"
        placeholderTextColor="$placeholderColor"
        focusStyle={{
          borderColor: error ? '$error' : '$borderColorFocus',
          borderWidth: 2,
        }}
        {...props}
      />
      {error && (
        <Text fontSize={12} color="$error">
          {error}
        </Text>
      )}
    </YStack>
  );
};

export default Input;

