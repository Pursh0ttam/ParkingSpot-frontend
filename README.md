# ParkSpot - Frontend

## Folder Structure

```
frontend/src/
│
├── components/              → Reusable UI components
│   ├── common/              → Buttons, Inputs, Modals, Cards, Loader, Toast
│   ├── layout/              → Navbar, Footer, Sidebar, PageWrapper
│   ├── auth/                → LoginForm, SignupForm, OTPInput
│   ├── home/                → HeroSection, HowItWorks, Testimonials
│   ├── search/              → SearchBar, FilterPanel, SpotCard, SearchResults
│   ├── booking/             → BookingForm, DurationPicker, BookingConfirmation
│   ├── dashboard/
│   │   ├── host/            → ListingCard, EarningsChart, BookingRequests
│   │   └── driver/          → ActiveBooking, BookingHistory, SavedSpots
│   ├── listings/            → ListingForm, ImageUpload, PricingSetup, SpotDetails
│   ├── payment/             → PaymentForm, PaymentSuccess, PaymentHistory
│   └── map/                 → MapView, MapMarker, MapPopup, LocationPicker
│
├── pages/                   → Page-level components (one per route)
│   (Home, Search, SpotDetails, Booking, Login, Signup,
│    HostDashboard, DriverDashboard, AddListing, Payment, Profile)
│
├── hooks/                   → Custom React hooks
│   (useAuth, useLocation, useSearch, useBooking, useDebounce)
│
├── services/                → API call functions (axios instances)
│   (authService, listingService, bookingService, paymentService, userService)
│
├── utils/                   → Helper/utility functions
│   (formatDate, formatCurrency, validateForm, calculateDistance)
│
├── assets/                  → Static assets
│   ├── images/              → Photos, illustrations
│   └── icons/               → SVG icons
│
├── styles/                  → Global styles, Tailwind config overrides
│
├── context/                 → React Context providers
│   (AuthContext, BookingContext, LocationContext)
│
├── types/                   → TypeScript interfaces & types
│   (User, Listing, Booking, Payment, ApiResponse)
│
├── constants/               → App-wide constants
│   (API_URLS, ROUTES, VEHICLE_TYPES, BOOKING_STATUS)
│
└── routes/                  → Route configuration & protected routes
    (AppRoutes, ProtectedRoute, PublicRoute)
```

## Implementation Phases

### Phase 1: Core Pages (Build First)

| #  | Page                | Key Components                                      | Status |
|----|---------------------|-----------------------------------------------------|--------|
| 1  | Landing/Home Page   | Navbar, Hero + SearchBar, HowItWorks, Footer        | ⬜     |
| 2  | Auth (Login/Signup) | LoginForm, SignupForm, Role selection (Driver/Host)  | ⬜     |
| 3  | Search Results      | MapView, SpotCard list, FilterPanel, Sort options    | ⬜     |
| 4  | Spot Details        | Image gallery, Pricing, Reviews, Availability, Book | ⬜     |
| 5  | Booking Flow        | DurationPicker, Summary, Payment, Confirmation      | ⬜     |

### Phase 2: Dashboards

| #  | Page              | Key Components                                        | Status |
|----|-------------------|-------------------------------------------------------|--------|
| 6  | Host Dashboard    | AddListing form, ManageListings, BookingRequests, Earnings | ⬜     |
| 7  | Driver Dashboard  | ActiveBookings, BookingHistory, SavedSpots             | ⬜     |

### Phase 3: Supporting Pages

| #  | Page             | Key Components                                    | Status |
|----|------------------|---------------------------------------------------|--------|
| 8  | Payment Page     | PaymentForm (Razorpay), Success/Failure screens   | ⬜     |
| 9  | Profile/Settings | EditProfile, VehicleDetails, PayoutSettings       | ⬜     |
| 10 | Reviews          | WriteReview, ReviewList, StarRating               | ⬜     |

### Phase 4: Polish & Extras

| #  | Task                  | Details                                       | Status |
|----|-----------------------|-----------------------------------------------|--------|
| 11 | Responsive Design     | Mobile-first, tablet, desktop breakpoints     | ⬜     |
| 12 | Loading & Error States| Skeleton loaders, error boundaries, toasts    | ⬜     |
| 13 | SEO & Performance     | Meta tags, lazy loading, code splitting       | ⬜     |

---

## Scripts

```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run preview    # Preview production build
npm run lint       # Run ESLint
```
