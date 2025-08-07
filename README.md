# Falony Designs Landing Page

A modern, responsive landing page for Falony Designs web design services. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern Design**: Clean, professional design with magenta and teal color scheme
- 📱 **Responsive**: Mobile-first design that works on all devices
- ♿ **Accessible**: Built with accessibility best practices
- ⚡ **Fast**: Optimized for performance with Next.js
- 🎯 **SEO Ready**: Proper meta tags and structured data
- 🔧 **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Fonts**: Google Fonts (Lato & Raleway)
- **Deployment**: Ready for Vercel/Netlify

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/scootsmagoo/falony-designs-clean.git
cd falony-designs-clean
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
falony-designs-clean/
├── src/
│   └── app/
│       ├── globals.css      # Global styles and Tailwind config
│       ├── layout.tsx       # Root layout component
│       └── page.tsx         # Home page component
├── public/
│   └── favicon.svg          # Custom favicon
├── package.json
├── .gitignore
└── README.md
```

## Customization

### Colors
The color scheme uses custom magenta and teal colors defined in `src/app/globals.css`:

```css
:root {
  --magenta: #e91e63;
  --teal: #009688;
  /* ... other shades */
}
```

### Fonts
The site uses Google Fonts:
- **Lato**: Body text
- **Raleway**: Headings

### Content
Update the content in `src/app/page.tsx` to match your business needs.

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify
1. Build the project: `npm run build`
2. Deploy the `out` directory to Netlify

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Adding Features

- **Contact Form**: Add a contact form component with email functionality
- **Blog**: Integrate a CMS like Sanity or Contentful
- **Portfolio**: Add a projects/portfolio section
- **Analytics**: Add Google Analytics or Plausible

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

For support or questions, please open an issue on GitHub or contact Falony Designs.

---

Built with ❤️ by Falony Designs
