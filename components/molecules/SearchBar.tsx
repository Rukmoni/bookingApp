import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { XStack, YStack } from '@tamagui/core';
import { Input, Button } from '../atoms';

const searchSchema = z.object({
  from: z.string().min(1, 'From location is required'),
  to: z.string().min(1, 'To location is required'),
  date: z.string().min(1, 'Date is required'),
});

export type SearchFormData = z.infer<typeof searchSchema>;

export interface SearchBarProps {
  onSearch: (data: SearchFormData) => void;
  loading?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, loading = false }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      from: '',
      to: '',
      date: '',
    },
  });

  const onSubmit = (data: SearchFormData) => {
    onSearch(data);
  };

  return (
    <YStack space="$4" padding="$4" backgroundColor="$background" borderRadius={12}>
      <XStack space="$3" flexWrap="wrap">
        <YStack flex={1} minWidth={200}>
          <Controller
            control={control}
            name="from"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="From"
                placeholder="Departure city"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.from?.message}
                required
              />
            )}
          />
        </YStack>
        
        <YStack flex={1} minWidth={200}>
          <Controller
            control={control}
            name="to"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="To"
                placeholder="Destination city"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.to?.message}
                required
              />
            )}
          />
        </YStack>
        
        <YStack flex={1} minWidth={200}>
          <Controller
            control={control}
            name="date"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Date"
                placeholder="YYYY-MM-DD"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.date?.message}
                required
              />
            )}
          />
        </YStack>
      </XStack>
      
      <XStack justifyContent="center">
        <Button
          onPress={handleSubmit(onSubmit)}
          disabled={loading}
          size="large"
          minWidth={200}
        >
          {loading ? 'Searching...' : 'Search Flights'}
        </Button>
      </XStack>
    </YStack>
  );
};

export default SearchBar;

