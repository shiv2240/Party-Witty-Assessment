# PartyWitty Frontend Assessment

This project is a React-based implementation of the PartyWitty frontend assessment, featuring a fully responsive design for the "Feed Bids", "Event Listing", and "Verification Flow" screens. It was built matching the provided Figma specifications.

## Technologies Used
- React 18
- Vite
- Vanilla CSS (with CSS variables for theming)
- React Router (for navigation)
- Lucide React (for icons)

## Features Implemented
1. **Responsive Layouts**: Designed to work smoothly across Desktop, Tablet, and Mobile screens.
2. **Glassmorphism & Backdrop Blurs**: Extensively uses CSS `backdrop-filter` and specific radial gradients as requested to match the premium dark/glass aesthetic.
3. **Interactive Feed Bids Page**: Includes the Zoe Miller profile card and "How It Works" promotional sidebar.
4. **Interactive Event Listing Page**: Horizontal scrolling event cards with stacked avatars and dynamic tags.
5. **Multi-step Verification Modal**:
   - Step 1: Intro page ("You're one step away")
   - Step 2: Camera Simulation ("Look straight" scanning frame)
   - Step 3: Success state with Identity Match meter
   - Step 4: Photo upload grid ("Show your vibe")

## Setup & Run Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Clone the repository or extract the ZIP file.
2. Navigate to the project directory:
   ```bash
   cd party-witty-app
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Development Server
To start the application locally:
```bash
npm run dev
```
Open your browser and visit `http://localhost:5173` to view the application.

### Building for Production
To create a production build:
```bash
npm run build
```
The compiled static files will be placed in the `dist` directory.

## Evaluation Notes
- **Verification Flow**: To test the verification flow, go to the Home page (`/`) and click on the **"Get Verified"** button in the right sidebar. This will open the multi-step modal. The "Scanning" step automatically advances to the "Success" step after 2 seconds to simulate a real scan.
- **Responsiveness**: The Sidebar automatically collapses into a bottom navigation bar on mobile devices (<= 768px). The grid layouts stack cleanly for smaller viewports.
- **Custom Fonts**: The application uses `Lexend` and `Inter` from Google Fonts as specified in the original designs.
- **Assets**: Image assets provided in the `Figma FIles` directory were mapped to the `public/` folder and utilized across components to accurately replicate the layout.
