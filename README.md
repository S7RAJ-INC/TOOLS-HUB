# 🚀 Multi Tools Hub - Comprehensive Productivity Platform

**A modern, all-in-one web application providing 30+ professional-grade tools without installation or subscription.**

![Next.js](https://img.shields.io/badge/Next.js-15.2.4-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Project Structure](#project-structure)
- [Available Tools](#available-tools)
- [Contributing](#contributing)
- [Author](#author)

---

## 🎯 Overview

Multi Tools Hub is a comprehensive productivity platform developed as an academic project by **Suraj S Patil** (Roll: 115) from **SM Shetty College of Science, Commerce & Management Studies** under the guidance of **Prof. Himani Shukla**.

This application provides instant access to 30+ professional-grade tools including generators, converters, analyzers, and utilities all within a modern, responsive web interface. No software installation or subscription required!

### Key Highlights:
- ✅ **Privacy-First**: All data processing happens locally on your device
- ✅ **Cross-Platform**: Works seamlessly on desktop and mobile devices
- ✅ **Fast & Responsive**: Real-time processing with minimal loading times
- ✅ **No Installation**: Access directly through your web browser
- ✅ **User Authentication**: Sign up/Sign in system for personalized experience
- ✅ **Dark Mode Support**: Built-in theme switching capability

---

## ✨ Features

### 🔧 30+ Productivity Tools
- **Text Tools**: Word Counter, Text Case Converter, Lorem Ipsum Generator, Password Generator, UUID Generator
- **Image Tools**: Image Compressor, Image Converter, Image Resizer, Image Cropper, Background Remover
- **Data Tools**: JSON Formatter, Base64 Encoder/Decoder, Text Hash Generator, QR Code Generator
- **Conversion Tools**: Unit Converter, Video Converter, Audio Converter, PDF Merger, PDF to Image
- **Calculators**: BMI Calculator, Percentage Calculator, Tip Calculator, Compound Interest, EMI Calculator, SIP Calculator
- **Code Tools**: Color Picker, CSS Gradient Generator, Markdown Previewer
- **Media Tools**: Audio Trimmer, Speech to Text, Text to Speech, Website Screenshot, Barcode Generator
- **Utilities**: Age Calculator, Timer/Stopwatch, URL Shortener, Typing Speed Test

### 🎨 Modern UI/UX
- Responsive design that adapts to all screen sizes
- Smooth animations and transitions
- Intuitive navigation with search functionality
- Theme switching (Light/Dark mode)
- Multi-language support ready

### 👤 User Authentication
- Sign Up / Sign In functionality
- Session management with auto-expiry
- User profile and account management
- Logout functionality

### 📱 Accessibility
- Mobile-optimized interface
- Touch-friendly controls
- Keyboard navigation support
- WCAG compliance considerations

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15.2.4 (React 19)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4.1
- **UI Components**: Radix UI
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod

### Backend/Services
- **Auth**: Supabase (OAuth & Session Management)
- **State Management**: React Hooks
- **Local Storage**: Browser LocalStorage API

### Development Tools
- **Package Manager**: pnpm
- **Linting**: ESLint
- **PostCSS**: For CSS processing
- **File Format Support**: PDF (pdf-lib), Markdown, JSON, CSV

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.0 or higher
- **pnpm**: v8.0 or higher (or npm/yarn)
- **Git**: For version control
- **Modern Web Browser**: Chrome, Firefox, Safari, or Edge

### System Requirements
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: 500MB free space for project
- **Internet**: Required for initial setup only

---

## 📦 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/primesama05-glitch/pro.git
cd pro
```

### 2. Install Dependencies
Using **pnpm** (recommended):
```bash
pnpm install
```

Or using **npm**:
```bash
npm install
```

Or using **yarn**:
```bash
yarn install
```

### 3. Environment Setup (Optional - for Supabase)
Create a `.env.local` file in the root directory:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

---

## ▶️ Running the Project

### Development Server
Start the development server with hot reload:

**Using pnpm**:
```bash
pnpm dev
```

**Using npm**:
```bash
npm run dev
```

**Using yarn**:
```bash
yarn dev
```

The application will be available at: **http://localhost:3000**

### Production Build

**Build the project**:
```bash
pnpm build
```

**Run production server**:
```bash
pnpm start
```

### Linting
Check and fix code quality:
```bash
pnpm lint
```

---

## 📁 Project Structure

```
pro/
├── app/                          # Next.js app directory
│   ├── api/
│   │   └── chat/                # API routes
│   ├── about/                   # About page
│   ├── account/                 # User account page
│   ├── assistant/               # AI Assistant page
│   ├── contact/                 # Contact page
│   ├── settings/                # Settings page
│   ├── signin/                  # Sign in page
│   ├── signup/                  # Sign up page
│   ├── tools/                   # Tools listing page
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
│
├── components/
│   ├── tools/                   # Individual tool components (30+)
│   │   ├── age-calculator.tsx
│   │   ├── audio-converter.tsx
│   │   ├── background-remover.tsx
│   │   ├── bmi-calculator.tsx
│   │   ├── json-formatter.tsx
│   │   ├── pdf-merger.tsx
│   │   ├── text-to-speech.tsx
│   │   └── ... (25+ more tools)
│   │
│   ├── ui/                      # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── tabs.tsx
│   │   ├── toast.tsx
│   │   └── ... (more UI components)
│   │
│   ├── navigation.tsx           # Main navigation component
│   ├── language-provider.tsx    # i18n support
│   ├── theme-provider.tsx       # Theme management
│   └── tool-modal.tsx           # Tool modal wrapper
│
├── hooks/
│   └── use-toast.ts            # Custom toast hook
│
├── lib/
│   ├── translations.ts          # Multi-language support
│   └── utils.ts                 # Utility functions
│
├── public/                      # Static assets
├── styles/                      # CSS files
│
├── package.json                 # Project dependencies
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.mjs          # PostCSS configuration
├── next.config.mjs             # Next.js configuration
└── README.md                   # This file
```

---

## 🛠️ Available Tools

### Text Processing (8 tools)
- Word Counter - Count words, characters, and lines
- Text Case Converter - Convert between cases (upper, lower, title, sentence)
- Lorem Ipsum Generator - Generate placeholder text
- Password Generator - Create secure random passwords
- UUID Generator - Generate unique identifiers
- Text Hash Generator - Generate MD5, SHA hashes
- Markdown Previewer - Preview markdown in real-time
- Speech to Text - Convert voice to text

### Image Tools (5 tools)
- Image Compressor - Reduce image file size
- Image Converter - Convert between image formats
- Image Resizer - Resize images to custom dimensions
- Image Cropper - Crop images
- Background Remover - Remove image backgrounds

### Calculators (6 tools)
- BMI Calculator - Calculate Body Mass Index
- Percentage Calculator - Quick percentage calculations
- Tip Calculator - Calculate tips and split bills
- Compound Interest Calculator - Calculate investment returns
- EMI Calculator - Calculate loan EMIs
- SIP Calculator - Calculate SIP returns

### Data Tools (8 tools)
- JSON Formatter - Format and validate JSON
- Base64 Encoder - Encode/Decode Base64
- QR Code Generator - Generate QR codes
- Barcode Generator - Create barcodes
- Color Picker - Pick and convert colors
- CSS Gradient Generator - Create CSS gradients
- URL Shortener - Shorten long URLs
- Website Screenshot - Capture web pages

### Conversion Tools (4 tools)
- Unit Converter - Convert units (length, weight, temperature)
- Video Converter - Convert video formats
- Audio Converter - Convert audio formats
- PDF to Image - Convert PDF pages to images
- PDF Merger - Merge multiple PDFs

### Multimedia (2 tools)
- Audio Trimmer - Trim audio files
- Text to Speech - Convert text to voice

### Utilities (2 tools)
- Age Calculator - Calculate age from birthdate
- Timer/Stopwatch - Countdown timer and stopwatch
- Typing Speed Test - Test typing speed and accuracy

---

## 🔐 Authentication

### Sign Up Process
1. Navigate to `/signup`
2. Enter full name, email, and password
3. Account created with 24-hour session

### Sign In Process
1. Navigate to `/signin`
2. Enter email and password
3. Session established for 24 hours

### Logout
- Click user avatar in top navigation
- Select "Logout" from dropdown menu
- Session cleared and redirected to home

---

## 🌍 Browser Support

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📝 License

This project is created for educational purposes as part of the IT Bachelor's degree program at SM Shetty College.

---

## 👨‍💻 Author

**Suraj S Patil**
- # A DEVLOPER WHO KEEPS LEARNING AND GROWING

---

## 📧 Contact & Support

For issues, suggestions, or contributions:
- **GitHub**: [primesama05-glitch/pro](https://github.com/primesama05-glitch/pro)
- **Email**: surajpatil@smsc.edu.in

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
