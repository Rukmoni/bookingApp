import React from 'react';
import { ScrollView, Platform } from 'react-native';
import { YStack, Text, Separator } from '@tamagui/core';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchBar, FlightCard, SearchFormData } from '../components';
import { useSearchFlights } from '../hooks';
import { useFlightStore } from '../store';

export default function HomePage() {
  const searchFlightsMutation = useSearchFlights();
  const { searchResults, isSearching, searchError, setSelectedFlight } = useFlightStore();

  const handleSearch = (data: SearchFormData) => {
    searchFlightsMutation.mutate({
      from: data.from,
      to: data.to,
      date: data.date,
    });
  };

  const handleFlightSelect = (flight: any) => {
    setSelectedFlight(flight);
    // Here you could navigate to a flight details page
    console.log('Selected flight:', flight);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <YStack flex={1} backgroundColor="$backgroundHover" padding="$4" space="$4">
          {/* Welcome Section */}
          <YStack space="$2" paddingVertical="$4">
            <Text fontSize={28} fontWeight="700" color="$color" textAlign="center">
              Find Your Perfect Flight
            </Text>
            <Text fontSize={16} color="$secondary" textAlign="center">
              Search and compare flights from multiple airlines
            </Text>
          </YStack>

          {/* Search Bar */}
          <SearchBar onSearch={handleSearch} loading={isSearching} />

          <Separator />

          {/* Search Results */}
          {searchError && (
            <YStack padding="$4" backgroundColor="$error" borderRadius={8}>
              <Text color="white" textAlign="center">
                Error: {searchError}
              </Text>
            </YStack>
          )}

          {isSearching && (
            <YStack padding="$4" alignItems="center">
              <Text fontSize={16} color="$secondary">
                Searching for flights...
              </Text>
            </YStack>
          )}

          {searchResults.length > 0 && !isSearching && (
            <YStack space="$3">
              <Text fontSize={20} fontWeight="600" color="$color">
                Available Flights ({searchResults.length})
              </Text>
              
              {searchResults.map((flight) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  onSelect={handleFlightSelect}
                />
              ))}
            </YStack>
          )}

          {searchResults.length === 0 && !isSearching && !searchError && (
            <YStack padding="$8" alignItems="center" space="$3">
              <Text fontSize={48}>✈️</Text>
              <Text fontSize={18} fontWeight="600" color="$color" textAlign="center">
                Ready to find your next flight?
              </Text>
              <Text fontSize={14} color="$secondary" textAlign="center">
                Enter your departure and destination cities above to get started
              </Text>
            </YStack>
          )}
        </YStack>
      </ScrollView>
    </SafeAreaView>
  );
}

