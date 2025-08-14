import React from 'react';
import { Card, XStack, YStack, Text, Separator } from '@tamagui/core';

export interface Flight {
  id: string;
  airline: string;
  flightNumber: string;
  departure: {
    airport: string;
    city: string;
    time: string;
  };
  arrival: {
    airport: string;
    city: string;
    time: string;
  };
  duration: string;
  price: number;
  currency: string;
}

export interface FlightCardProps {
  flight: Flight;
  onSelect?: (flight: Flight) => void;
}

export const FlightCard: React.FC<FlightCardProps> = ({ flight, onSelect }) => {
  const handlePress = () => {
    onSelect?.(flight);
  };

  return (
    <Card
      elevate
      size="$4"
      bordered
      animation="bouncy"
      hoverStyle={{ scale: 0.98 }}
      pressStyle={{ scale: 0.95 }}
      onPress={handlePress}
      cursor="pointer"
      padding="$4"
      margin="$2"
      backgroundColor="$background"
    >
      <YStack space="$3">
        {/* Airline and Flight Number */}
        <XStack justifyContent="space-between" alignItems="center">
          <Text fontSize={18} fontWeight="600" color="$color">
            {flight.airline}
          </Text>
          <Text fontSize={14} color="$secondary">
            {flight.flightNumber}
          </Text>
        </XStack>

        <Separator />

        {/* Flight Route and Times */}
        <XStack justifyContent="space-between" alignItems="center">
          <YStack alignItems="center" flex={1}>
            <Text fontSize={20} fontWeight="700" color="$color">
              {flight.departure.time}
            </Text>
            <Text fontSize={14} color="$secondary">
              {flight.departure.airport}
            </Text>
            <Text fontSize={12} color="$placeholderColor">
              {flight.departure.city}
            </Text>
          </YStack>

          <YStack alignItems="center" flex={1}>
            <Text fontSize={12} color="$placeholderColor">
              {flight.duration}
            </Text>
            <XStack alignItems="center" space="$2">
              <Separator width={30} />
              <Text fontSize={12}>✈️</Text>
              <Separator width={30} />
            </XStack>
          </YStack>

          <YStack alignItems="center" flex={1}>
            <Text fontSize={20} fontWeight="700" color="$color">
              {flight.arrival.time}
            </Text>
            <Text fontSize={14} color="$secondary">
              {flight.arrival.airport}
            </Text>
            <Text fontSize={12} color="$placeholderColor">
              {flight.arrival.city}
            </Text>
          </YStack>
        </XStack>

        <Separator />

        {/* Price */}
        <XStack justifyContent="flex-end" alignItems="center">
          <YStack alignItems="flex-end">
            <Text fontSize={24} fontWeight="700" color="$primary">
              {flight.currency}{flight.price}
            </Text>
            <Text fontSize={12} color="$placeholderColor">
              per person
            </Text>
          </YStack>
        </XStack>
      </YStack>
    </Card>
  );
};

export default FlightCard;

