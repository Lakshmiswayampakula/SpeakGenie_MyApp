# SpeakGenie

A modern React + TypeScript + Tailwind CSS application for language learning through interactive audio stories, practice calls with AI characters and humans, and comprehensive quiz systems. Built with a focus on user engagement, gamification, and seamless user experience.

## 🚀 Features

- **Audio Stories**: Listen to engaging audio stories with full playback controls
- **Interactive Quizzes**: Test understanding with story-based quizzes and custom topic quizzes
- **Practice Calls**: Practice speaking with AI characters or connect with human partners
- **XP & Leveling System**: Gamified learning experience with XP points and achievement levels
- **User Profile**: Track progress, view achievements, and customize profile
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Real-time Progress Tracking**: Monitor learning stats and activity history

## 🛠️ Tech Stack

- **React** 19.2.3 - Modern UI library with hooks
- **TypeScript** 5.9.3 - Type-safe JavaScript
- **Tailwind CSS** 4.1.18 - Utility-first CSS framework
- **Vite** 7.2.4 - Fast build tool and dev server
- **React Router DOM** 7.11.0 - Client-side routing

## 📋 Prerequisites

- **Node.js** v18 or higher
- **npm** (comes with Node.js) or **yarn**
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🚀 How to Run the Project

### Installation

1. Clone or download the project and navigate to the project directory:
```bash
cd SpeakGenie_MyApp
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

The dev server includes:
- Hot Module Replacement (HMR) for instant updates
- Fast refresh for React components
- Source maps for debugging

### Build for Production

Create an optimized production build:
```bash
npm run build
```

The built files will be generated in the `dist` directory, ready for deployment.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

This serves the production build at `http://localhost:4173` for testing before deployment.

## 📁 Folder Structure

```
SpeakGenie_MyApp/
├── public/                 # Static assets
│   ├── audio/             # Audio story files (story1.mp3 - story6.mp3)
│   ├── images/            # Image assets
│   │   ├── story_*.png    # Story cover images (1-6)
│   │   ├── s*.png         # Story artwork for player (1-6)
│   │   ├── ai*.jpg        # AI character images (1-8)
│   │   └── humans*.png    # Practice with humans images (1-6)
│   └── index.html         # HTML template
│
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ActionIcons.tsx        # Main action buttons (Video, Peer, Stories, AI)
│   │   ├── AICharacterCarousel.tsx  # AI character carousel component
│   │   ├── BottomNav.tsx          # Bottom navigation bar
│   │   ├── PracticeCarousel.tsx   # Practice cards carousel
│   │   ├── StoryCarousel.tsx      # Story cards carousel
│   │   ├── UserDashboard.tsx      # User profile dashboard header
│   │   └── XPProgress.tsx         # XP progress display component
│   │
│   ├── screens/           # Main screen components
│   │   ├── AICallScreen.tsx       # AI character call interface
│   │   ├── CallScreen.tsx         # Practice calls selection screen
│   │   ├── FindingPartnerScreen.tsx  # Partner matching screen
│   │   ├── HomeScreen.tsx         # Main home screen
│   │   ├── LivePracticeScreen.tsx    # Live practice interface
│   │   ├── NowPlayingScreen.tsx   # Audio story player screen
│   │   ├── ProfileScreen.tsx      # User profile and settings
│   │   ├── QuizScreen.tsx         # Custom quiz creation
│   │   ├── QuizQuestionsScreen.tsx   # Quiz questions interface
│   │   ├── StoriesListScreen.tsx  # All stories listing
│   │   └── StoryQuizScreen.tsx    # Story-based quiz interface
│   │
│   ├── types/             # TypeScript type definitions
│   │   └── index.ts       # Shared type interfaces
│   │
│   ├── utils/             # Utility functions
│   │   ├── greeting.ts   # Time-based greeting generator
│   │   └── xpSystem.ts   # XP and leveling system logic
│   │
│   ├── App.tsx            # Main app component with routing
│   ├── main.tsx           # Application entry point
│   └── style.css          # Global styles and Tailwind directives
│
├── dist/                  # Production build output (generated)
├── node_modules/          # Dependencies (generated)
├── package.json           # Project configuration and dependencies
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite build configuration
└── README.md              # This file
```

## 🎯 Key Features Explained

### Audio Stories System
- Full-featured audio player with play/pause, seek, volume control
- Progress tracking and time display
- Story-specific quizzes based on content
- 6 pre-loaded audio stories with transcripts

### Quiz System
- **Story Quizzes**: 7 questions per story based on audio content
- **Custom Quizzes**: User-generated quizzes with topic selection and difficulty levels
- Progress tracking with percentage completion
- Detailed results with explanations

### Practice Calls
- **AI Characters**: 8 AI characters for conversation practice
- **Human Partners**: 6 practice topics for peer-to-peer learning
- Call interface with mute, speaker, and end call controls
- Partner matching simulation

### User Progress
- XP system with level progression (starts at Level 1)
- Achievement system with 6 unlockable achievements
- Learning statistics tracking
- Profile customization with photo upload

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production (TypeScript check + Vite build)
- `npm run preview` - Preview production build locally

## 💾 Data Storage

The application uses **localStorage** for client-side data persistence:

- `userXP`: Total XP points (default: 100 for Level 1)
- `userProfilePhoto`: Base64 encoded profile photo
- Data persists across browser sessions

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- Responsive breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Custom color scheme with green primary color
- Glassmorphism effects for modern UI
- Smooth transitions and hover effects

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet**: Enhanced layouts for medium screens
- **Desktop**: Centered layouts with max-width containers
- Touch-friendly buttons and interactions

## 🔍 Assumptions Made

1. **User Data**: User profile data (XP, level, profile photo) is stored in browser localStorage
2. **Audio Files**: Audio story files are expected to be in `/public/audio/` directory (story1.mp3 through story6.mp3)
3. **Images**: All images are expected to be in `/public/images/` directory:
   - Story images: `story_1.png` through `story_6.png` and `s1.png` through `s6.png`
   - AI character images: `ai1.jpg` through `ai8.jpg`
   - Practice with humans images: `humans1.png` through `humans6.png`
4. **User Avatar**: Default avatars are generated using DiceBear API (`https://api.dicebear.com/7.x/avataaars/svg?seed=Username`)
5. **XP System**: Users start at Level 1 (100 XP) by default
6. **Responsive Design**: Optimized for mobile, tablet, and desktop viewports
7. **Browser Support**: Modern browsers with ES6+ support and localStorage API
8. **Routing**: Uses HashRouter for client-side routing (works with static hosting)

## 🚢 Deployment

### Static Hosting

The application can be deployed to any static hosting service:

1. Build the project:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting service:
   - **Vercel**: `vercel --prod`
   - **Netlify**: Drag and drop `dist` folder
   - **GitHub Pages**: Push `dist` contents to `gh-pages` branch
   - **AWS S3**: Upload `dist` contents to S3 bucket

### Environment Considerations

- No environment variables required
- All assets are bundled or served from `/public`
- Works with any static file server

## 🐛 Troubleshooting

### Build Errors

- **TypeScript errors**: Run `tsc --noEmit` to check types
- **Missing dependencies**: Run `npm install` again
- **Port already in use**: Change port in `vite.config.ts` or kill the process using port 5173

### Runtime Issues

- **Images not loading**: Ensure images are in `/public/images/` directory
- **Audio not playing**: Check browser console for CORS or file path issues
- **localStorage errors**: Ensure browser supports localStorage API

### Development Issues

- **Hot reload not working**: Restart dev server
- **Styles not updating**: Clear browser cache or hard refresh (Ctrl+Shift+R)

## 📝 Code Structure

- **Components**: Reusable, self-contained UI components
- **Screens**: Full-page components with routing
- **Utils**: Pure functions for business logic
- **Types**: Shared TypeScript interfaces
- **No state management library**: Uses React hooks (useState, useEffect, useContext)

## 🔐 Security Notes

- Client-side only application
- No authentication required (localStorage-based)
- Profile photos stored as base64 in localStorage
- No sensitive data handling

## 📄 License

This project is created for educational and portfolio purposes.

## 🤝 Contributing

This is a personal project. For suggestions or improvements, please open an issue or contact the maintainer.

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Ensure all dependencies are installed correctly

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
