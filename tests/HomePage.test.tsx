import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import HomePage from '../app/index';
import { ThemeProvider } from '../theme';

// Mock the flight service
jest.mock('../services/flightService', () => ({
  flightService: {
    searchFlights: jest.fn().mockResolvedValue({
      flights: [
        {
          id: '1',
          airline: 'Test Airways',
          flightNumber: 'TA123',
          departure: {
            airport: 'JFK',
            city: 'New York',
            time: '08:30',
          },
          arrival: {
            airport: 'LAX',
            city: 'Los Angeles',
            time: '11:45',
          },
          duration: '5h 15m',
          price: 299,
          currency: '$',
        },
      ],
      total: 1,
    }),
  },
}));

const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
      mutations: {
        retry: false,
      },
    },
  });

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        {component}
      </ThemeProvider>
    </QueryClientProvider>
  );
};

describe('HomePage', () => {
  it('renders welcome message and search form', () => {
    const { getByText, getByPlaceholderText } = renderWithProviders(<HomePage />);

    expect(getByText('Find Your Perfect Flight')).toBeTruthy();
    expect(getByText('Search and compare flights from multiple airlines')).toBeTruthy();
    expect(getByPlaceholderText('Departure city')).toBeTruthy();
    expect(getByPlaceholderText('Destination city')).toBeTruthy();
    expect(getByPlaceholderText('YYYY-MM-DD')).toBeTruthy();
    expect(getByText('Search Flights')).toBeTruthy();
  });

  it('shows validation errors for empty form submission', async () => {
    const { getByText } = renderWithProviders(<HomePage />);

    const searchButton = getByText('Search Flights');
    fireEvent.press(searchButton);

    await waitFor(() => {
      expect(getByText('From location is required')).toBeTruthy();
      expect(getByText('To location is required')).toBeTruthy();
      expect(getByText('Date is required')).toBeTruthy();
    });
  });

  it('performs search with valid form data', async () => {
    const { getByText, getByPlaceholderText } = renderWithProviders(<HomePage />);

    const fromInput = getByPlaceholderText('Departure city');
    const toInput = getByPlaceholderText('Destination city');
    const dateInput = getByPlaceholderText('YYYY-MM-DD');
    const searchButton = getByText('Search Flights');

    fireEvent.changeText(fromInput, 'New York');
    fireEvent.changeText(toInput, 'Los Angeles');
    fireEvent.changeText(dateInput, '2024-12-25');
    fireEvent.press(searchButton);

    await waitFor(() => {
      expect(getByText('Available Flights (1)')).toBeTruthy();
      expect(getByText('Test Airways')).toBeTruthy();
    });
  });

  it('displays empty state when no search has been performed', () => {
    const { getByText } = renderWithProviders(<HomePage />);

    expect(getByText('Ready to find your next flight?')).toBeTruthy();
    expect(getByText('Enter your departure and destination cities above to get started')).toBeTruthy();
  });
});

