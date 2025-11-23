# Axiom Trade Token Discovery Table - Frontend Implementation

A stunning, pixel-perfect replica of Axiom Trade's token discovery table built with Next.js 14, TypeScript, and modern React patterns. Features real-time updates, advanced filtering, and beautiful UI/UX with glass-morphism effects.

## ✨ Enhanced Features

### 🎨 **Visual Enhancements**
- 🌈 **Modern Gradient Backgrounds**: Beautiful radial gradients with fixed attachment
- 💎 **Glass-Morphism Effects**: Frosted glass cards with backdrop blur
- ✨ **Smooth Animations**: Fade-in, slide-in, scale-in animations throughout
- 🎭 **Hover Effects**: Glow effects, scale transformations, and color transitions
- 🌟 **Pulse Animations**: Live status indicators and trending badges

### 🚀 **Core Features**
- ✅ **Three Token Columns**: New Pairs, Final Stretch, Migrated with badge counts
- ✅ **Rich Interactions**: Popovers, tooltips, modals, and sortable columns
- ✅ **Real-time Updates**: WebSocket mock with smooth color transitions
- ✅ **Advanced Search**: Global search across token name, symbol, and contract
- ✅ **Smart Filtering**: Multi-chain, price range, volume, and change filters
- ✅ **Stats Dashboard**: 6 key metrics with trend indicators
- ✅ **Loading States**: Enhanced skeleton loaders with shimmer effects
- ✅ **Error Boundaries**: Comprehensive error handling
- ✅ **Responsive Design**: Desktop table view + mobile card view (320px - 4K)

### 💼 **Professional Header**
- 🎯 **Branded Logo**: Animated gradient logo with glow effect
- 🔍 **Live Search Bar**: Real-time token filtering
- 📡 **Connection Status**: Live/Offline indicator with smooth transitions
- 📊 **Activity Badge**: 24h active status display

### 📱 **Mobile-First Design**
- 📱 **Card View**: Beautiful token cards on mobile/tablet
- 📊 **Table View**: Full-featured table on desktop
- 🎯 **Touch-Optimized**: Large touch targets and smooth scrolling
- 📐 **Auto-Layout**: Responsive grid that adapts from 320px to 4K


## 🏗️ Project Structure

```
src/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles & CSS variables
├── components/
│   ├── ui/                      # Base UI components (Atomic Design)
│   │   ├── button.tsx           # Button component
│   │   ├── card.tsx             # Card component
│   │   ├── dialog.tsx           # Modal/Dialog
│   │   ├── popover.tsx          # Popover component
│   │   ├── tooltip.tsx          # Tooltip component
│   │   ├── skeleton.tsx         # Enhanced loading skeletons
│   │   └── error-boundary.tsx   # Error handling
│   ├── table/                   # Table-specific components
│   │   ├── TableHeader.tsx      # Sortable table header
│   │   ├── TokenRow.tsx         # Token row with hover effects
│   │   └── TokenCard.tsx        # Mobile card view (NEW)
│   ├── features/                # Feature components
│   │   ├── TokenDiscoveryTable.tsx  # Main table component
│   │   ├── Header.tsx           # Branded header (NEW)
│   │   ├── StatsDashboard.tsx   # Metrics dashboard (NEW)
│   │   └── TokenFilters.tsx     # Advanced filters (NEW)
│   ├── modals/                  # Modal components
│   │   └── TokenDetailModal.tsx # Enhanced modal with charts
│   └── providers/               # Context providers
│       └── Providers.tsx        # Redux + React Query providers
├── hooks/                       # Custom React hooks
│   ├── useTokens.ts            # Data fetching hooks
│   ├── useWebSocket.ts         # WebSocket integration
│   └── useSortedTokens.ts      # Sorting logic
├── store/                       # Redux store
│   ├── index.ts                # Store configuration
│   ├── hooks.ts                # Typed Redux hooks
│   └── slices/
│       └── tokensSlice.ts      # Token state management
├── services/                    # External services
│   ├── mockData.ts             # Mock data generator
│   └── mockWebSocket.ts        # WebSocket mock
├── lib/                        # Utilities
│   └── utils.ts                # Helper functions
└── types/                      # TypeScript types
    └── index.ts                # Shared type definitions
```