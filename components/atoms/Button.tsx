import React from 'react';
import { Button as TamaguiButton, ButtonProps as TamaguiButtonProps } from '@tamagui/core';

export interface ButtonProps extends TamaguiButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  children,
  ...props
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: '$primary',
          color: '$background',
          borderColor: '$primary',
          hoverStyle: {
            backgroundColor: '$primaryHover',
            borderColor: '$primaryHover',
          },
          pressStyle: {
            backgroundColor: '$primaryPress',
            borderColor: '$primaryPress',
          },
        };
      case 'secondary':
        return {
          backgroundColor: '$secondary',
          color: '$background',
          borderColor: '$secondary',
          hoverStyle: {
            backgroundColor: '$secondaryHover',
            borderColor: '$secondaryHover',
          },
          pressStyle: {
            backgroundColor: '$secondaryPress',
            borderColor: '$secondaryPress',
          },
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          color: '$primary',
          borderColor: '$primary',
          borderWidth: 1,
          hoverStyle: {
            backgroundColor: '$primaryHover',
            color: '$background',
          },
          pressStyle: {
            backgroundColor: '$primaryPress',
            color: '$background',
          },
        };
      default:
        return {};
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          height: 32,
          paddingHorizontal: 12,
          fontSize: 14,
        };
      case 'medium':
        return {
          height: 40,
          paddingHorizontal: 16,
          fontSize: 16,
        };
      case 'large':
        return {
          height: 48,
          paddingHorizontal: 20,
          fontSize: 18,
        };
      default:
        return {};
    }
  };

  return (
    <TamaguiButton
      borderRadius={8}
      fontWeight="600"
      {...getVariantStyles()}
      {...getSizeStyles()}
      {...props}
    >
      {children}
    </TamaguiButton>
  );
};

export default Button;

