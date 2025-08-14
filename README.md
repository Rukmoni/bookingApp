# Flight Booking App

A complete, production-quality React Native + Expo project scaffold for a flight booking app frontend architect assessment. This project demonstrates modern cross-platform development with a single codebase that runs seamlessly on iOS, Android, and Web.

## 🚀 Tech Stack

- **Expo SDK 51** with TypeScript
- **Expo Router** for navigation
- **Tamagui** for cross-platform theming & responsive layouts
- **Zustand** for global state management
- **React Query** for API fetching & caching
- **Axios** for HTTP requests (with interceptors)
- **Storybook** configured for React Native (iOS/Android) and Web
- **Jest + React Testing Library** for unit & integration tests
- **react-hook-form + Zod** for form handling & validation
- **Environment variables** for configuration

## 📁 Project Structure

```
flight-booking-app/
├── app/                      # Expo Router pages
│   ├── _layout.tsx          # Root layout with providers
│   └── index.tsx            # Home page with search functionality
├── components/
│   ├── atoms/               # Base UI elements (Button, Input)
│   ├── molecules/           # Small reusable UI parts (SearchBar)
│   └── organisms/           # Larger composite components (FlightCard)
├── hooks/                   # Shared custom hooks (useFlights)
├── services/                # API service layer (flightService, api)
├── store/                   # Zustand stores (flightStore)
├── theme/                   # Tamagui config & theme provider
├── .storybook/              # Storybook configuration
├── tests/                   # Jest + RTL tests
├── assets/                  # Icons, images & mock data
├── .env                     # Environment variables
├── package.json
├── tsconfig.json
├── babel.config.js
├── tamagui.config.ts
├── app.json
└── README.md
```

## 🛠️ Installation

1. **Clone and navigate to the project:**
   ```bash
   cd flight-booking-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Expo CLI globally (if not already installed):**
   ```bash
   npm install -g @expo/cli
   ```

## 🚀 Running the Application

### Web Development
```bash
npm run web
```
The app will open in your browser at `http://localhost:8081`

### iOS Development
```bash
npm run ios
# or
npx expo run:ios
```
**Note:** Requires macOS and Xcode. Alternatively, use the Expo Go app on your iOS device.

### Android Development
```bash
npm run android
# or
npx expo run:android
```
**Note:** Requires Android Studio and Android SDK setup.

### Development Server (All Platforms)
```bash
npm start
```
This opens the Expo development server where you can choose your target platform.

## 📚 Storybook

### Running Storybook (Native)
```bash
npm run storybook
```

### Running Storybook (Web)
```bash
npm run storybook:web
```
Opens at `http://localhost:6006`

### Building Storybook
```bash
npm run build-storybook
```

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Run Tests with Coverage
```bash
npm run test:coverage
```

## 🎨 Code Quality

### Linting
```bash
npm run lint
npm run lint:fix
```

### Formatting
```bash
npm run format
npm run format:check
```

## 🌟 Features

### UI Components
- **Responsive Design**: Works seamlessly across iOS, Android, and Web
- **Dark/Light Mode**: Automatic theme switching based on system preferences
- **Atomic Design**: Well-organized component hierarchy (atoms → molecules → organisms)

### Search Functionality
- **Form Validation**: Real-time validation using react-hook-form + Zod
- **API Integration**: Mock API calls with fallback to local data
- **State Management**: Global state with Zustand
- **Caching**: Smart caching with React Query

### Development Experience
- **TypeScript**: Full type safety across the codebase
- **Hot Reload**: Fast development with Expo's hot reload
- **Storybook**: Component development and documentation
- **Testing**: Comprehensive unit and integration tests
- **Code Quality**: ESLint + Prettier configuration

## 🔧 Configuration

### Environment Variables
The app uses environment variables for configuration. See `.env` file:

```env
EXPO_PUBLIC_API_BASE_URL=https://mockapi.io/projects/demo-flight-booking/api/v1
```

### API Configuration
The app is configured to work with a mock API. If the API is unavailable, it falls back to local mock data from `assets/flights.json`.

## 📱 Cross-Platform Compatibility

This app is designed to work identically across:
- **iOS**: Native iOS app experience
- **Android**: Native Android app experience  
- **Web**: Progressive Web App (PWA) experience

All components are responsive and adapt to different screen sizes and orientations.

## 🧩 Component Stories

The following components have Storybook stories:
- **Button** (atoms): Different variants and sizes
- **SearchBar** (molecules): Form states and validation
- **FlightCard** (organisms): Various flight data scenarios

## 🧪 Test Coverage

The project includes:
- **Unit Tests**: Individual component testing (FlightCard)
- **Integration Tests**: Full user flow testing (HomePage search)
- **Cross-Platform**: Tests work on all platforms

## 🚀 Deployment

This scaffold is ready for deployment to:
- **Expo Application Services (EAS)** for native apps
- **Vercel/Netlify** for web deployment
- **App Store/Google Play** for production releases

## 📄 License

This project is created for assessment purposes and demonstrates modern React Native development practices.

## 🤝 Contributing

This is a scaffold project for assessment. The code demonstrates:
- Modern React Native development patterns
- Cross-platform compatibility
- Production-ready architecture
- Comprehensive testing strategies
- Developer experience optimization

---

**Ready to build amazing cross-platform apps!** 🚀

