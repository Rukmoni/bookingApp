import type { Meta, StoryObj } from '@storybook/react-native';
import { action } from '@storybook/addon-actions';
import { FlightCard, Flight } from './FlightCard';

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

const meta: Meta<typeof FlightCard> = {
  title: 'Organisms/FlightCard',
  component: FlightCard,
  args: {
    onSelect: action('flight-selected'),
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    flight: mockFlight,
  },
};

export const ExpensiveFlight: Story = {
  args: {
    flight: {
      ...mockFlight,
      id: '2',
      airline: 'Premium Airways',
      flightNumber: 'PA456',
      price: 899,
      duration: '4h 30m',
    },
  },
};

export const BudgetFlight: Story = {
  args: {
    flight: {
      ...mockFlight,
      id: '3',
      airline: 'Budget Air',
      flightNumber: 'BA789',
      price: 149,
      duration: '6h 45m',
    },
  },
};

export const InternationalFlight: Story = {
  args: {
    flight: {
      ...mockFlight,
      id: '4',
      airline: 'Global Airways',
      flightNumber: 'GA101',
      departure: {
        airport: 'JFK',
        city: 'New York',
        time: '22:15',
      },
      arrival: {
        airport: 'LHR',
        city: 'London',
        time: '10:30+1',
      },
      duration: '7h 15m',
      price: 1299,
      currency: '$',
    },
  },
};

