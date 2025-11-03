# NativeWind Setup Fix

## Issue
The current setup has Tailwind CSS v4.x installed, but NativeWind v4 requires Tailwind CSS v3.x for compatibility.

## Solution Steps

### 1. Install Correct Dependencies
Run these commands to install the correct versions:

```bash
# Remove current tailwindcss
npm uninstall tailwindcss

# Install NativeWind v4 with correct Tailwind CSS v3
npm install nativewind@^4.0.1 tailwindcss@^3.3.0 --legacy-peer-deps
```

### 2. Update Metro Config
Replace `metro.config.js` content with:

```javascript
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, {
  input: './global.css',
});
```

### 3. Update Babel Config
Replace `babel.config.js` content with:

```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: ["nativewind/babel"],
  };
};
```

### 4. Re-enable Global CSS
In `app/_layout.tsx`, add back the import:

```typescript
import '../global.css';
```

And change the GestureHandlerRootView back to:

```typescript
<GestureHandlerRootView className="flex-1">
```

### 5. Clear Cache and Restart
```bash
# Clear Expo cache
npx expo start --clear

# Or clear npm cache if needed
npm start -- --reset-cache
```

## Alternative: Use NativeWind v2 (Stable)

If v4 continues to have issues, you can use the stable v2:

```bash
# Remove current nativewind
npm uninstall nativewind tailwindcss

# Install NativeWind v2
npm install nativewind@^2.0.11 tailwindcss@^3.3.0 --legacy-peer-deps
```

Then update `tailwind.config.js` for v2:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Your custom colors here
        primary: 'rgb(79, 70, 229)',
        background: 'rgb(252, 252, 252)',
        // ... rest of your colors
      },
    },
  },
  plugins: [],
}
```

## Current Status

I've temporarily disabled NativeWind to get the app running:
- ✅ Metro config simplified
- ✅ Babel config reverted
- ✅ Global CSS import removed
- ✅ GestureHandlerRootView uses style prop

The app should now start without errors, but className props won't work until NativeWind is properly configured.

## Next Steps

1. Follow the solution steps above to install correct dependencies
2. Test that `npm start` works without errors
3. Verify that className props work in components
4. If issues persist, consider using NativeWind v2 instead

All the component code is already converted to use className, so once NativeWind is properly installed, everything should work perfectly!