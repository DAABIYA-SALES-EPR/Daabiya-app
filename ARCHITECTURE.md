# Coddle App Architecture

## Folder Structure

```
app/
├── (auth)/                          # Auth route group (doesn't affect URL)
│   ├── login/
│   │   └── page.tsx
│   └── register/
│       └── page.tsx
│
├── (dashboard)/                     # Protected dashboard route group
│   ├── hotel/                       # Hotel module
│   ├── housekeeping/                # Housekeeping module
│   ├── restaurant/                  # Restaurant module
│   ├── pos/                         # POS module
│   └── events/                      # Events module
│
├── api/                             # API routes
│   └── proxy/                       # Proxy to backend
│
├── components/
│   ├── layout/                      # Layout components
│   │   ├── auth/                    # Auth-specific layouts
│   │   │   ├── AuthLayout.tsx
│   │   │   └── SocialButtons.tsx
│   │   ├── AppShell.tsx
│   │   ├── Home.tsx
│   │   └── SettingsPanel.tsx
│   │
│   ├── modules/                     # Module-specific components
│   │   ├── hotel/
│   │   ├── restaurant/
│   │   ├── pos/
│   │   ├── events/
│   │   └── housekeeping/
│   │
│   ├── pages/                       # Page-specific components
│   └── ui/                          # Reusable UI components
│       ├── AppShell.tsx
│       ├── BrandMark.tsx
│       ├── buttonClasses.tsx
│       ├── ChatMessages.tsx
│       ├── Composer.tsx
│       ├── Sidebar.tsx
│       ├── SuggestionChips.tsx
│       └── TopHeader.tsx
│
├── context/                         # React contexts
├── providers/                       # App providers (Auth, Theme, etc.)
├── lib/
│   ├── hooks/                       # Custom hooks
│   ├── services/                    # API services
│   │   └── auth.ts
│   └── utils/                       # Helper functions
│
├── types/                           # Shared TypeScript types
│   └── index.ts
├── globals.css
├── layout.tsx
└── page.tsx
```

## Key Changes Made

1. **Route Groups Created**
   - `(auth)` - Contains login and register pages
   - `(dashboard)` - Will contain protected module pages

2. **Moved Files**
   - `login/` → `(auth)/login/`
   - `register/` → `(auth)/register/`
   - `components/auth/` → `components/layout/auth/`
   - `lib/auth.ts` → `lib/services/auth.ts`
   - `components/ui/types.ts` → `types/index.ts`
   - `components/Home.tsx` → `components/layout/Home.tsx`

3. **New Folders Created**
   - `types/` - Centralized TypeScript types
   - `context/` - React contexts
   - `providers/` - App providers
   - `lib/hooks/` - Custom hooks
   - `lib/utils/` - Helper functions
   - `lib/services/` - API services
   - `components/modules/` - Module-specific components
   - `api/proxy/` - API proxy routes

4. **Updated Imports**
   - All files updated to reflect new structure
   - Types now imported from `./types` instead of `./components/ui/types`
   - Auth services imported from `./lib/services/auth`

## Next Steps

1. Create module pages in `(dashboard)/` folders
2. Add authentication middleware to protect dashboard routes
3. Create custom hooks in `lib/hooks/` (e.g., `useAuth`, `useModules`)
4. Set up React context for global state
5. Create API proxy in `api/proxy/` for backend communication
