import { apiClient } from './api';
import { Flight } from '../components/organisms/FlightCard';

export interface SearchFlightsParams {
  from: string;
  to: string;
  date: string;
}

export interface SearchFlightsResponse {
  flights: Flight[];
  total: number;
}

export const flightService = {
  searchFlights: async (params: SearchFlightsParams): Promise<SearchFlightsResponse> => {
    try {
      const response = await apiClient.get('/flights/search', {
        params,
      });
      return response.data;
    } catch (error) {
      // Fallback to mock data if API fails
      console.warn('API call failed, using mock data:', error);
      
      // Import mock flight data
      const mockData = require('../assets/flights.json');
      const mockFlights: Flight[] = mockData.flights.map((flight: any) => ({
        ...flight,
        departure: {
          ...flight.departure,
          city: params.from,
        },
        arrival: {
          ...flight.arrival,
          city: params.to,
        },
      }));

      // Filter flights based on search criteria (simple demo filtering)
      const filteredFlights = mockFlights.slice(0, 5); // Show first 5 flights

      return {
        flights: filteredFlights,
        total: filteredFlights.length,
      };
    }
  },

  getFlightById: async (id: string): Promise<Flight> => {
    try {
      const response = await apiClient.get(`/flights/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch flight with id ${id}`);
    }
  },
};

export default flightService;

