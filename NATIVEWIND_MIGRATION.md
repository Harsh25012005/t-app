# NativeWind V4 Migration Guide

## Completed Steps

### 1. ✅ Project Structure Cleanup
- Deleted `package-lock.json` (using bun.lock instead)
- Identified all project files and structure

### 2. ✅ NativeWind V4 Configuration
- Installed `tailwindcss` dependency
- Created `tailwind.config.js` with custom theme colors matching original design
- Created `metro.config.js` with NativeWind CSS support
- Created `global.css` with Tailwind directives
- Created `nativewind-env.d.ts` for TypeScript support
- Updated `tsconfig.json` to include nativewind-env.d.ts
- Updated `app/_layout.tsx` to import global.css

### 3. ✅ Migrated Components
- **BottomTabBar.tsx** - Fully migrated to NativeWind V4
- **app/auth/login.tsx** - Fully migrated to NativeWind V4

## Remaining Files to Migrate

The following files still need to be migrated from StyleSheet to NativeWind className:

### Auth Screens
- `app/auth/register.tsx`
- `app/auth/forgot-password.tsx`
- `app/auth/reset-password.tsx`
- `app/auth/verify-otp.tsx`
- `app/auth/_layout.tsx`

### Main Screens
- `app/main/dashboard.tsx`
- `app/main/clients.tsx`
- `app/main/orders.tsx`
- `app/main/payments.tsx`
- `app/main/settings.tsx`
- `app/main/_layout.tsx`

### Nested Screens
- `app/main/clients/add.tsx`
- `app/main/clients/[id].tsx`
- `app/main/orders/add.tsx`
- `app/main/orders/[id].tsx`
- `app/main/payments/[id].tsx`

## Migration Pattern

### Before (StyleSheet):
```tsx
import { StyleSheet, View, Text } from 'react-native';
import Colors from '@/constants/colors';

export default function Component() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
  },
});
```

### After (NativeWind V4):
```tsx
import { View, Text } from 'react-native';

export default function Component() {
  return (
    <View className="flex-1 bg-surface p-6">
      <Text className="text-[28px] font-bold text-text">Hello</Text>
    </View>
  );
}
```

## Tailwind Theme Colors

Your `tailwind.config.js` includes these custom colors matching your original design:

- **primary**: `#0891B2` (cyan-600)
- **primary-dark**: `#0E7490`
- **primary-light**: `#06B6D4`
- **secondary**: `#10B981` (emerald-500)
- **secondary-dark**: `#059669`
- **background**: `#F9FAFB` (gray-50)
- **surface**: `#FFFFFF` (white)
- **text**: `#111827` (gray-900)
- **text-secondary**: `#6B7280` (gray-500)
- **text-light**: `#9CA3AF` (gray-400)
- **border**: `#E5E7EB` (gray-200)
- **border-light**: `#F3F4F6` (gray-100)

Use them with `bg-primary`, `text-text-secondary`, `border-border`, etc.

## Common Conversion Patterns

### Spacing
- `padding: 24` → `p-6` (24px = 6 * 4px)
- `margin: 16` → `m-4`
- `marginTop: 8` → `mt-2`
- `paddingHorizontal: 12` → `px-3`

### Sizing
- `width: 48` → `w-12`
- `height: 52` → `h-[52px]` (custom sizes use [])
- `flex: 1` → `flex-1`

### Layout
- `flexDirection: 'row'` → `flex-row`
- `justifyContent: 'center'` → `justify-center`
- `alignItems: 'center'` → `items-center`

### Text
- `fontSize: 16` → `text-base`
- `fontSize: 28` → `text-[28px]`
- `fontWeight: '700'` → `font-bold`
- `fontWeight: '600'` → `font-semibold`

### Borders & Radius
- `borderRadius: 12` → `rounded-xl`
- `borderWidth: 1` → `border`
- `borderColor: Colors.border` → `border-border`

### Colors
- `backgroundColor: Colors.primary` → `bg-primary`
- `color: Colors.text` → `text-text`

### Conditional Classes
Use template literals for conditional styling:
```tsx
className={`base-classes ${condition ? 'true-class' : 'false-class'}`}
```

## Next Steps

1. Migrate remaining auth screens following the login.tsx pattern
2. Migrate main screens (dashboard, clients, orders, payments, settings)
3. Migrate nested detail/add screens
4. Delete `constants/colors.ts` (no longer needed)
5. Delete `*.backup` files once migration is confirmed working
6. Test the app thoroughly on iOS, Android, and Web

## Running the App

```bash
npm start
```

Make sure to clear cache if you encounter issues:
```bash
npx expo start --clear
```

## Notes

- NativeWind V4 uses a CSS-first approach through `global.css`
- The `contentContainerClassName` prop is available for ScrollView in NativeWind V4
- For colors not in your theme, use hex values directly: `color="#6B7280"`
- Complex styles (like shadows, absolute positioning) might need `style` prop instead of `className`
