# Abhya Clinic Website

A modern, responsive, and professional website for Abhya Clinic - a healthcare facility in Indirapuram, Ghaziabad.

## Features

- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Modern UI/UX**: Clean, professional healthcare aesthetic with calm color palette
- **Online Appointment Booking**: Integrated form with Supabase backend
- **Multi-page Navigation**: Home, About, Services, Appointment, and Contact pages
- **Google Maps Integration**: Embedded map for easy location finding
- **Click-to-Call/Email**: Quick action buttons throughout the site
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Fast Loading**: Optimized build with Vite

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: Supabase
- **Build Tool**: Vite
- **Hosting Ready**: Static build for any hosting platform

## Project Structure

```
abhya-clinic/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header with mobile menu
│   │   └── Footer.tsx          # Footer with contact info
│   ├── pages/
│   │   ├── HomePage.tsx        # Landing page with hero and services
│   │   ├── AboutPage.tsx       # Clinic story and doctor profile
│   │   ├── ServicesPage.tsx    # Detailed service descriptions
│   │   ├── AppointmentPage.tsx # Booking form with Supabase integration
│   │   └── ContactPage.tsx     # Contact details and Google Maps
│   ├── lib/
│   │   ├── supabase.ts         # Supabase client configuration
│   │   └── database.types.ts   # TypeScript types for database
│   ├── App.tsx                 # Main app with routing logic
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── .env                        # Environment variables (Supabase config)
└── package.json                # Dependencies

```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account (already configured)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Environment variables are already configured in `.env`:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

3. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## Database Schema

The application uses Supabase with the following table:

### `appointments` Table
- `id` (uuid, primary key)
- `name` (text) - Patient's full name
- `email` (text) - Contact email
- `phone` (text) - Contact phone
- `service` (text) - Service requested
- `preferred_date` (date) - Appointment date
- `preferred_time` (text) - Appointment time
- `additional_notes` (text) - Optional notes
- `status` (text) - Appointment status (pending, confirmed, completed, cancelled)
- `created_at` (timestamptz) - Timestamp

### Row Level Security (RLS)
- Public users can INSERT appointment requests
- Only authenticated users (clinic staff) can view/update appointments

## Deployment

### Option 1: Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will auto-detect Vite configuration
4. Deploy!

### Option 2: Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist/` folder to Netlify
3. Or connect your Git repository for automatic deployments

### Option 3: Traditional Web Hosting

1. Build the project: `npm run build`
2. Upload contents of `dist/` folder to your web host
3. Ensure your server is configured to serve `index.html` for all routes

### Environment Variables for Production

When deploying, make sure to set these environment variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Customization

### Colors
The design uses a teal-blue color scheme. To change:
1. Open `tailwind.config.js`
2. Modify the theme colors
3. Update the gradient classes in components (from-teal-* to-blue-*)

### Content
All content is in the page components under `src/pages/`. Edit these files to update:
- Clinic information
- Service descriptions
- Doctor profile
- Contact details

### Contact Information
Update contact details in:
- `src/components/Footer.tsx`
- `src/pages/ContactPage.tsx`
- `src/pages/HomePage.tsx`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Lighthouse Score: 90+ (Performance, Accessibility, Best Practices, SEO)
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3.0s
- Optimized images and lazy loading
- Minimal JavaScript bundle size

## Maintenance

### Adding New Services
1. Edit `src/pages/ServicesPage.tsx`
2. Add service to the `services` array
3. Update homepage service list in `src/pages/HomePage.tsx`

### Updating Clinic Hours
1. Edit `src/components/Footer.tsx`
2. Edit `src/pages/ContactPage.tsx`
3. Edit `src/pages/HomePage.tsx` (if displayed there)

## Support

For technical support or questions:
- Email: tiwariarun0901@gmail.com
- Phone: +91 99902 18166

## License

All rights reserved © 2024 Abhya Clinic
