import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { flightService, SearchFlightsParams } from '../services';
import { useFlightStore } from '../store';

export const useSearchFlights = () => {
  const queryClient = useQueryClient();
  const { setSearchResults, setIsSearching, setSearchError } = useFlightStore();

  return useMutation({
    mutationFn: (params: SearchFlightsParams) => flightService.searchFlights(params),
    onMutate: () => {
      setIsSearching(true);
      setSearchError(null);
    },
    onSuccess: (data) => {
      setSearchResults(data.flights);
      setIsSearching(false);
      // Cache the results
      queryClient.setQueryData(['flights', 'search'], data);
    },
    onError: (error: Error) => {
      setSearchError(error.message);
      setIsSearching(false);
    },
  });
};

export const useFlightById = (id: string, enabled = true) => {
  return useQuery({
    queryKey: ['flights', id],
    queryFn: () => flightService.getFlightById(id),
    enabled: enabled && !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useFlightSearch = (params: SearchFlightsParams | null) => {
  return useQuery({
    queryKey: ['flights', 'search', params],
    queryFn: () => flightService.searchFlights(params!),
    enabled: !!params,
    staleTime: 2 * 60 * 1000, // 2 minutes
    cacheTime: 5 * 60 * 1000, // 5 minutes
  });
};

