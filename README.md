# CleanBid Living Prototype

This is an interactive prototype that connects all the HTML screens from your CleanBid app into a navigable experience.

## Features

- **Interactive Navigation**: Navigate between all screens using the floating navigation panel
- **Role-based Flows**: Switch between Customer and Cleaner user journeys
- **Smart Button Handling**: Continue/Next buttons automatically advance through onboarding flows
- **Screen Transitions**: Smooth fade-in animations between screens
- **Responsive Design**: Works on desktop and mobile devices

## How to Use

1. **Open the Prototype**: Open `index.html` in your web browser
2. **Start with Role Selection**: Choose between Customer or Cleaner role
3. **Navigate Screens**: Use the floating navigation panel (top-right) to jump between screens
4. **Follow User Flows**: Click "Continue" or "Next" buttons to follow natural user journeys
5. **Switch Roles**: Use the "Switch Role" button in the navigation panel to change between Customer and Cleaner experiences

## Navigation Panel

The floating navigation panel (top-right corner) provides:
- Current screen indicator
- List of available screens for the current role
- Role switching functionality
- Quick access to any screen in the app

## User Flows

### Customer Flow
1. Role Selection → Customer Login → Onboarding (4 steps) → Home Screen
2. From Home: Post Job → Job Details → Accept Bid → Job Tracking → Complete → Review

### Cleaner Flow
1. Role Selection → Cleaner Login → Onboarding (3 steps) → Job Feed
2. From Job Feed: View Jobs → Place Bid → My Bids → Start Job → Complete

## Technical Details

- **Framework**: Vanilla JavaScript with Tailwind CSS
- **Screen Loading**: Dynamically loads HTML files from the original prototype folders
- **State Management**: Tracks current screen and user role
- **Event Handling**: Intercepts button clicks to provide smart navigation

## File Structure

```
living_prototype/
├── index.html          # Main prototype file
├── prototype.js        # Navigation and interaction logic
└── README.md          # This file
```

## Customization

To add new screens or modify navigation:
1. Update the `screens` object in `prototype.js`
2. Add new screen configurations with file paths
3. Update flow sequences in `handleContinueButton()` method
4. Modify role-specific navigation in `getNavigationOptions()`

## Browser Compatibility

- Modern browsers with ES6+ support
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- All original HTML files remain unchanged
- The prototype loads screens dynamically from their original locations
- Navigation state is maintained during the session
- Dark mode support is included
