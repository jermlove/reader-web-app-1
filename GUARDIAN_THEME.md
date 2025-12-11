# Guardian MedKit Theme Integration

## Overview

The Guardian MedKit theme has been successfully integrated into Reader Web App 1. This theme features a friendly, secure, and modern design with Bubble Pink (#FF8FB7) to Sky Blue (#6DDCFF) color gradients.

## Theme Assets

All Guardian MedKit assets are located in `/public/themes/guardian-medkit/`:

### Logos & Icons
- `guardian-shield-full.svg` - Full shield logo (light mode)
- `guardian-shield-full-dark.svg` - Full shield logo (dark mode)
- `guardian-shield-mark.svg` - Shield mark icon (compact)
- PNG versions available at 1x and 3x resolutions

### Favicons
- `favicon.svg` - Vector favicon
- `favicon.png` - 16x16 favicon
- `favicon@2x.png` - 32x32 favicon
- `favicon@4x.png` - 64x64 favicon

### Backgrounds
- `guardian-medkit-light-bg.svg/.png/.jpg` - Light mode background
- `guardian-medkit-dark-bg.svg/.png/.jpg` - Dark mode background

## Theme Implementation

### 1. Custom CSS Classes

The theme is implemented via `/styles/guardian-theme.css` with custom CSS classes:

#### Gradients
- `.guardian-gradient` - Primary gradient (pink to blue)
- `.guardian-gradient-reverse` - Reverse gradient (blue to pink)
- `.guardian-gradient-vertical` - Vertical gradient

#### Buttons
- `.guardian-btn-primary` - Primary button with pink gradient
- `.guardian-btn-secondary` - Secondary button with blue gradient

#### Cards
- `.guardian-card` - Card with Guardian styling and hover effects
- `.guardian-card-header` - Card header with gradient background

#### Navigation
- `.guardian-nav` - Navigation bar with backdrop blur
- `.guardian-nav-link` - Navigation link with hover effects
- `.guardian-nav-link-active` - Active navigation link with gradient underline

#### Badges & Alerts
- `.guardian-badge` - Badge with pink gradient
- `.guardian-icon-container` - Icon container with gradient background
- `.guardian-alert-info` - Info alert with gradient tint
- `.guardian-alert-success` - Success alert
- `.guardian-alert-warning` - Warning alert
- `.guardian-alert-error` - Error alert

#### Utilities
- `.guardian-spinner` - Loading spinner with pink border
- `.guardian-heading` - Heading with gradient text
- `.guardian-shadow-sm/md/lg` - Shadow utilities
- `.guardian-rounded-sm/md/lg/xl/full` - Border radius utilities

### 2. Color Variables

CSS custom properties defined in `:root`:

```css
--guardian-pink: #FF8FB7
--guardian-pink-hover: #FF6FAE
--guardian-pink-active: #FF4F95
--guardian-blue: #6DDCFF
--guardian-blue-dark: #3EBCE5

--bg-gradient-start: #FF8FB7
--bg-gradient-mid: #FFA8C8
--bg-gradient-end: #6DDCFF

--text-dark: #143650
--text-medium: #2A5573
--text-link: #0D63B8
```

### 3. Page Updates

#### Layout (`src/app/layout.tsx`)
- ✅ Guardian theme CSS imported
- ✅ Metadata updated with Guardian branding
- ✅ Favicon set to Guardian icon

#### Home Page (`src/app/page.tsx`)
- ✅ Guardian gradient background
- ✅ Guardian shield logo displayed
- ✅ Guardian card styling for auth card
- ✅ Guardian buttons for sign-in/navigation
- ✅ Guardian cards for feature showcase

#### Dashboard (`src/app/dashboard/page.tsx`)
- ✅ Guardian navigation bar with logo
- ✅ Guardian gradient welcome section
- ✅ Guardian cards for statistics
- ✅ Guardian button for sign out
- ✅ Guardian spinner for loading state

#### Profile (`src/app/profile/page.tsx`)
- ✅ Guardian navigation bar
- ✅ Guardian gradient avatar
- ✅ Guardian cards for profile info and security
- ✅ Guardian badges for status indicators
- ✅ Guardian alert for privacy notice

## Color Palette

### Primary Colors
- **Bubble Pink**: `#FF8FB7` - Main brand color
- **Guardian Pink Hover**: `#FF6FAE` - Interactive state
- **Guardian Pink Active**: `#FF4F95` - Pressed state
- **Sky Blue**: `#6DDCFF` - Secondary brand color
- **Guardian Blue Dark**: `#3EBCE5` - Blue hover state

### Text Colors
- **Navy Dark**: `#143650` - Primary text
- **Medium Gray**: `#2A5573` - Secondary text
- **Link Blue**: `#0D63B8` - Hyperlinks

### Background Colors
- **Card Background**: `#FAFCFF` - Light surface
- **Card Border**: `rgba(255, 255, 255, 0.65)` - Subtle border

## Usage Guidelines

### Applying Guardian Theme to New Components

1. **Use Guardian gradient backgrounds**:
   ```jsx
   <div className="guardian-gradient">
     {/* Content */}
   </div>
   ```

2. **Use Guardian buttons**:
   ```jsx
   <button className="guardian-btn-primary px-6 py-3 rounded-lg">
     Primary Action
   </button>
   ```

3. **Use Guardian cards**:
   ```jsx
   <div className="guardian-card bg-white p-6">
     {/* Card content */}
   </div>
   ```

4. **Display Guardian logos**:
   ```jsx
   <img 
     src="/themes/guardian-medkit/guardian-shield-full.svg" 
     alt="Guardian MedKit"
     className="h-32 w-auto"
   />
   ```

5. **Use Guardian icons**:
   ```jsx
   <div className="guardian-icon-container w-12 h-12 rounded-lg">
     <svg>...</svg>
   </div>
   ```

## Responsive Design

The Guardian theme includes responsive breakpoints:

- **Mobile (< 480px)**: Reduced border radius, adjusted padding
- **Tablet (< 768px)**: Medium card styling
- **Desktop (≥ 768px)**: Full large card styling with hover effects

## Accessibility

- All interactive elements have clear focus states
- Color contrast ratios meet WCAG AA standards
- Guardian spinner animation respects `prefers-reduced-motion`
- Semantic HTML structure maintained

## Azure AD B2C Integration

The Guardian theme assets are Azure Entra ID compliant:

- All background images under 300 KB
- SVG logos for scalability
- Multiple favicon sizes for all platforms
- PNG fallbacks for older browsers

## Future Enhancements

Potential theme improvements:

1. Dark mode variant with Guardian dark colors
2. Additional component styles (modals, dropdowns, tooltips)
3. Animation library for Guardian-themed transitions
4. Theme configuration file for easy customization
5. Storybook documentation for all Guardian components

## Related Files

- Theme Assets: `/public/themes/guardian-medkit/`
- Theme CSS: `/styles/guardian-theme.css`
- Global CSS: `/src/app/globals.css`
- Layout: `/src/app/layout.tsx`
- Home: `/src/app/page.tsx`
- Dashboard: `/src/app/dashboard/page.tsx`
- Profile: `/src/app/profile/page.tsx`

## Support

For questions or issues with the Guardian theme integration, refer to:
- Guardian MedKit Theme Documentation: `design/theme-packs/guardian-medkit-theme-pack/README.md`
- Azure Entra ID Custom Branding: `docs/theme-guardian-medkit.md`
