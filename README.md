# AI Resume Builder

A modern web application built with Next.js 13, React, TailwindCSS, and Radix UI for creating professional AI-enhanced resumes.

## Features

- 📝 **Interactive Resume Builder** - Fill in your information with a user-friendly form
- 🎨 **Modern UI** - Built with TailwindCSS and Radix UI components
- 🌓 **Dark Mode** - Light and dark theme support with persistent storage
- 📊 **Real-time Preview** - See your resume update as you type
- ⬇️ **Download Resume** - Export your resume as a text file
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- ⚡ **Fast Performance** - Optimized with Next.js 13 App Router

## Tech Stack

- **Framework**: Next.js 13
- **Styling**: TailwindCSS
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Language**: TypeScript
- **CSS Utilities**: class-variance-authority, clsx, tailwind-merge

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "ai resume"
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
ai-resume/
├── app/
│   ├── about/
│   │   └── page.tsx           # About page with project description
│   ├── layout.tsx             # Root layout with navigation and dark mode
│   ├── page.tsx               # Resume Builder home page
│   └── globals.css            # Global styles with TailwindCSS
├── components/
│   └── ui/
│       ├── button.tsx         # Button component
│       └── card.tsx           # Card component and variants
├── lib/
│   └── utils.ts              # Utility functions (cn function)
├── public/                    # Static files
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Pages

### Home Page (`/`)
Interactive Resume Builder with:
- Personal information form (name, professional title, email, phone)
- Skills management with add/remove functionality
- Work experience section with multiple entries
- Real-time resume preview
- Download functionality

### About Page (`/about`)
- Project overview and description
- "How AI Helps" section highlighting key AI features
- Key features list
- Step-by-step guide
- Why choose this application

## Building for Production

```bash
npm run build
npm start
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Environment Variables

Currently, no environment variables are required for basic functionality.

## Customization

### Adding More Skills
Edit the skills section in `app/page.tsx` to add custom skill categories.

### Customizing Colors
Modify the CSS variables in `app/globals.css`:
```css
:root {
  --primary: #000000;
  --secondary: #6b7280;
  --accent: #3b82f6;
}
```

### Changing Theme
The dark mode is controlled in `app/layout.tsx` with localStorage persistence.

## Future Enhancements

- [ ] AI-powered content suggestions
- [ ] Multiple resume templates
- [ ] PDF export functionality
- [ ] Online resume hosting
- [ ] Collaboration features
- [ ] Import from LinkedIn

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For support, please open an issue in the repository.
