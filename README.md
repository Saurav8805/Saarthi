# 🧭 Saarthi - Your MHT-CET Admission Guide

A modern, responsive landing page for MHT-CET counseling services built with Next.js 16 and TypeScript.

## 🚀 Features

### Landing Page Sections
- **Hero Carousel** - Auto-scrolling full-screen carousel with 4 slides (3-second intervals)
- **Features Section** - 6 key features displayed in a responsive grid
- **Package Selection** - Two counseling packages (Classic ₹500, Premium ₹1000)
- **Stats Section** - Key metrics and achievements
- **How It Works** - Step-by-step process guide
- **FAQ Section** - Collapsible accordion with common questions
- **Contact/CTA Section** - Call-to-action with contact information
- **Footer** - Clean white footer with navigation and contact details

### Counseling Packages

#### 📊 Classic Package (₹500)
- Deep analysed college recommendations based on your score
- Detailed cutoff analysis for your category
- Branch-wise suggestions matching preferences
- Comprehensive digital college list report
- Valid for current admission cycle
- Delivered within 24 hours via email

#### 👨‍🏫 Premium Package (₹1000)
- Everything in Classic Package
- One-on-one telephonic counseling (45 minutes)
- Dedicated personal mentor assigned to you
- Expert guidance on CAP choice filling strategy
- Support during all admission rounds
- 24/7 WhatsApp support for all your queries
- Follow-up call after admission results

### Booking System
- Modal-based booking form with 15 required fields
- Form validation for all inputs
- District-wise preferences (all 36 Maharashtra districts)
- Caste category selection (11 categories)
- Mobile number validation (10 digits)
- Email validation

### Single-Page Navigation
- Smooth scroll to sections
- No page reloads for better UX
- Mobile-responsive menu
- Anchor-based navigation (#home, #features, #counseling, etc.)

## 🛠️ Tech Stack

- **Framework:** Next.js 16.2.9 with Turbopack
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **React:** React 19.2.4
- **Linting:** ESLint 9

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 🎨 Design Highlights

### Brand Identity
- **Name:** Saarthi (सारथी - meaning "Guide" in Hindi)
- **Logo:** 🧭 Compass icon with orange gradient
- **Primary Color:** Orange (#F97316)
- **Tagline:** "Your Admission Guide"

### Color Palette
- Primary: Orange gradients (orange-500 to orange-600)
- Secondary: Blue, Purple, Green gradients for sections
- Background: White with colorful gradient sections
- Text: Gray scale for hierarchy

### Typography
- Large, bold headings for impact
- Responsive font sizes (mobile-first)
- Clear visual hierarchy
- Italic taglines for elegance

## 📱 Responsive Design

Fully responsive across all devices:
- **Mobile:** 320px and up
- **Tablet:** 768px and up
- **Desktop:** 1024px and up
- **Large Desktop:** 1280px and up

## 🗂️ Project Structure

```
saarthi/
├── app/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header
│   │   ├── HeroSection.tsx     # Hero carousel + packages
│   │   ├── FeaturesSection.tsx # Features grid
│   │   ├── StatsSection.tsx    # Statistics display
│   │   ├── HowItWorks.tsx      # Process steps
│   │   ├── FAQSection.tsx      # FAQ accordion
│   │   ├── CTASection.tsx      # Call-to-action
│   │   └── Footer.tsx          # Footer navigation
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── public/                     # Static assets
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── tailwind.config.js          # Tailwind config
└── next.config.ts              # Next.js config
```

## 🔧 Configuration

### Environment Variables
No environment variables required for basic setup.

### Build Configuration
- Uses Turbopack for faster builds
- Static site generation for all pages
- TypeScript strict mode enabled
- ESLint with Next.js config

## 📞 Contact Information

- **Phone:** +91 7666679366
- **Email:** support@saarthi.in
- **Location:** Pune, Maharashtra, India

## 🎯 Target Audience

Students preparing for MHT-CET examination in Maharashtra who need:
- College recommendations based on their scores
- Cutoff analysis for different categories
- Expert counseling for admission process
- Guidance on CAP choice filling

## 📄 License

© 2025 Saarthi. All rights reserved.

## 🤝 Support

For any queries or support, reach out to us at:
- 📞 Call: +91 7666679366
- 📧 Email: support@saarthi.in
- 💬 24/7 WhatsApp Support (Premium Package)

---

Built with ❤️ for MHT-CET aspirants
