import { create } from 'zustand';
import { Flight } from '../components/organisms/FlightCard';
import { SearchFormData } from '../components/molecules/SearchBar';

interface FlightState {
  // Search state
  searchParams: SearchFormData | null;
  searchResults: Flight[];
  isSearching: boolean;
  searchError: string | null;
  
  // Selected flight
  selectedFlight: Flight | null;
  
  // Actions
  setSearchParams: (params: SearchFormData) => void;
  setSearchResults: (flights: Flight[]) => void;
  setIsSearching: (loading: boolean) => void;
  setSearchError: (error: string | null) => void;
  setSelectedFlight: (flight: Flight | null) => void;
  clearSearch: () => void;
}

export const useFlightStore = create<FlightState>((set) => ({
  // Initial state
  searchParams: null,
  searchResults: [],
  isSearching: false,
  searchError: null,
  selectedFlight: null,
  
  // Actions
  setSearchParams: (params) => set({ searchParams: params }),
  setSearchResults: (flights) => set({ searchResults: flights, searchError: null }),
  setIsSearching: (loading) => set({ isSearching: loading }),
  setSearchError: (error) => set({ searchError: error, isSearching: false }),
  setSelectedFlight: (flight) => set({ selectedFlight: flight }),
  clearSearch: () => set({
    searchParams: null,
    searchResults: [],
    isSearching: false,
    searchError: null,
    selectedFlight: null,
  }),
}));

export default useFlightStore;

