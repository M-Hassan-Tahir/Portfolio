# My Portfolio

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern design with glassmorphism effects
- ✨ Smooth animations with Framer Motion
- 🌟 3D particle background with Three.js
- 📱 Fully responsive design
- 🎯 Scroll-triggered animations
- 📧 Contact form
- 🌐 SEO optimized

## Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **3D Graphics:** Three.js + React Three Fiber
- **Icons:** React Icons

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd my-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Add your assets:**
   - Place your profile photo in `public/profile.jpg`
   - Add project screenshots in `public/project1.jpg`, `public/project2.jpg`, etc.

4. **Customize the content:**
   - Update personal information in the components
   - Modify colors and styling in `tailwind.config.ts`
   - Add your actual projects and education details

5. **Run the development server:**
   ```bash
   npm run dev
   ```

6. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## Project Structure

```
my-portfolio/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/
│   ├── main/              # Main components
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Education.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Contact.tsx
│   │   ├── Navbar.tsx
│   │   └── Background3D.tsx
│   └── sub/               # Sub-components (if needed)
├── utils/
│   └── motion.ts          # Animation utilities
├── constants/             # Data constants
├── public/               # Static assets
└── package.json
```

## Customization

### Colors
Update the color scheme in `tailwind.config.ts`:

```typescript
colors: {
  primary: '#0F172A',    // Background
  secondary: '#1E293B',  // Cards
  accent: '#3B82F6',     // Blue accent
}
```

### Content
- **Hero:** Update name and description in `Hero.tsx`
- **About:** Modify bio and stats in `About.tsx`
- **Education:** Update education data in `Education.tsx`
- **Skills:** Change skills and levels in `Skills.tsx`
- **Projects:** Add your projects in `Projects.tsx`
- **Contact:** Update contact information in `Contact.tsx`

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Other Platforms
```bash
npm run build
npm start
```

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js