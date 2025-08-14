import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { FlightCard, Flight } from '../components/organisms/FlightCard';
import { ThemeProvider } from '../theme';

const mockFlight: Flight = {
  id: '1',
  airline: 'SkyLine Airways',
  flightNumber: 'SL123',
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
};

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider>
      {component}
    </ThemeProvider>
  );
};

describe('FlightCard', () => {
  it('renders flight information correctly', () => {
    const { getByText } = renderWithTheme(
      <FlightCard flight={mockFlight} />
    );

    expect(getByText('SkyLine Airways')).toBeTruthy();
    expect(getByText('SL123')).toBeTruthy();
    expect(getByText('08:30')).toBeTruthy();
    expect(getByText('11:45')).toBeTruthy();
    expect(getByText('JFK')).toBeTruthy();
    expect(getByText('LAX')).toBeTruthy();
    expect(getByText('New York')).toBeTruthy();
    expect(getByText('Los Angeles')).toBeTruthy();
    expect(getByText('5h 15m')).toBeTruthy();
    expect(getByText('$299')).toBeTruthy();
  });

  it('calls onSelect when pressed', () => {
    const mockOnSelect = jest.fn();
    const { getByText } = renderWithTheme(
      <FlightCard flight={mockFlight} onSelect={mockOnSelect} />
    );

    const card = getByText('SkyLine Airways').parent?.parent?.parent;
    if (card) {
      fireEvent.press(card);
      expect(mockOnSelect).toHaveBeenCalledWith(mockFlight);
    }
  });

  it('renders without onSelect callback', () => {
    const { getByText } = renderWithTheme(
      <FlightCard flight={mockFlight} />
    );

    expect(getByText('SkyLine Airways')).toBeTruthy();
  });

  it('displays correct price format', () => {
    const flightWithDifferentCurrency: Flight = {
      ...mockFlight,
      price: 250,
      currency: '€',
    };

    const { getByText } = renderWithTheme(
      <FlightCard flight={flightWithDifferentCurrency} />
    );

    expect(getByText('€250')).toBeTruthy();
  });
});

