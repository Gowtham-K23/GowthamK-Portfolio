# 🚀 Portfolio Website - Gowtham K

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

> A modern, responsive, and visually stunning portfolio website showcasing my journey as a Full-Stack Developer. Built with React.js and Tailwind CSS, featuring smooth animations, dark/light theme toggle, and an immersive user experience.

## ✨ Live Demo

🔗 **[View Live Portfolio](https://gowthamk-portfolio.vercel.app/)**

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Sections](#-sections)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [Customization](#-customization)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 Features

### Core Features
- ⚡ **Lightning Fast**: Built with Vite for optimal performance
- 🎨 **Modern UI/UX**: Beautiful gradient designs with glassmorphism effects
- 🌓 **Dark/Light Mode**: Seamless theme switching with smooth transitions
- 📱 **Fully Responsive**: Perfect display on all devices and screen sizes
- 🎭 **Smooth Animations**: Engaging micro-interactions and scroll animations
- 🎨 **Custom Color Scheme**: Purple/Pink for light theme, Blue/Cyan for dark theme

### Interactive Elements
- 🔄 **Animated Navbar**: Glassmorphism navbar with scroll effects
- 🎪 **Hero Section**: Dynamic animations with floating particles
- 📚 **Education Timeline**: Clean presentation of academic achievements
- 💼 **Interactive Skills**: Category-based skill showcase with hover effects
- 🎯 **Project Cards**: Hover-activated detailed project information
- 🏆 **Certificate Carousel**: Auto-playing certificate slider with manual controls
- 📧 **Contact Form**: Multiple contact methods with copy-to-clipboard functionality
- 🔝 **Scroll-to-Top**: Smooth navigation button with tooltip

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (18.x) - UI Library
- **Tailwind CSS** (3.x) - Utility-first CSS Framework
- **Vite** (5.x) - Build Tool & Dev Server
- **Lucide React** - Beautiful Icon Library

### Development Tools
- **ESLint** - Code Linting
- **PostCSS** - CSS Processing
- **Autoprefixer** - CSS Vendor Prefixing

---

## 📑 Sections

### 1. **Hero Section**
- Eye-catching introduction with animated profile image
- Gradient text effects and floating particles
- Professional tagline and quote

### 2. **About Section**
- Detailed personal introduction
- Achievement statistics (Academic %, Problems Solved, Projects, Tech Stacks)
- Skill highlights and professional summary

### 3. **Education Section**
- Academic qualifications with percentages
- Institution details and timelines
- Status indicators (Ongoing/Completed)

### 4. **Skills Section**
- Interactive category-based skill display
- **Frontend**: HTML, CSS, JavaScript, React.js, Tailwind CSS
- **Backend**: Node.js, Express.js, Spring, Spring Boot, RESTful APIs
- **Programming Languages**: Java, Python, C, C++
- **Databases**: MySQL, MongoDB
- **Tools & IDEs**: VS Code, IntelliJ IDEA, Eclipse, PyCharm, GitHub, Postman, etc.

### 5. **Projects Section**
- Featured project showcase with hover effects
- Technology stack badges
- GitHub repository links
- Project descriptions and screenshots

**Featured Projects:**
1. Travel Agency Website
2. Portfolio Website
3. Cookify - Recipe Discovery Platform
4. Product Store - E-commerce Backend
5. Hotel Management System

### 6. **Certificates Section**
- Auto-playing carousel with 10 certifications
- Manual navigation controls
- Progress bar and play/pause functionality

**Certifications:**
- Java for Beginners (Guvi HCL)
- Python Programming (Guvi HCL & Cisco)
- Database Programming with SQL (Oracle Academy)
- MongoDB Basics
- Machine Learning (Guvi & Infosys)
- AWS Academy Cloud Foundations
- CodeChef 500 Difficulty Ratings

### 7. **Contact Section**
- Email with copy-to-clipboard
- Phone number with direct call link
- Location information
- Quick message button
- Social media links (LinkedIn, GitHub, Twitter, Instagram, WhatsApp)

### 8. **Footer**
- Quick navigation links
- Personal interests showcase
- Copyright information
- Scroll-to-top functionality

---

## 🚀 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/Gowtham-K23/Portfolio.git
cd Portfolio
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Start development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open in browser**
```
http://localhost:5173
```

---

## 💻 Usage

### Development
```bash
npm run dev
```
Starts the development server with hot module replacement.

### Build
```bash
npm run build
```
Creates an optimized production build in the `dist` folder.

### Preview Build
```bash
npm run preview
```
Previews the production build locally.

### Lint Code
```bash
npm run lint
```
Runs ESLint to check code quality.

---

## 📁 Project Structure

```
portfolio/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, certificates, resume
│   │   ├── Images/
│   │   │   ├── certificates/
│   │   │   ├── projects/
│   │   │   ├── heroImg.jpg
│   │   │   └── logo.png
│   │   └── resume/
│   │       └── resume.pdf
│   ├── components/        # React components
│   │   ├── Navbar.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── EducationSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── CertificatesSection.jsx
│   │   ├── ContactSection.jsx
│   │   └── Footer.jsx
│   ├── App.jsx            # Main app component
│   ├── index.css          # Global styles
│   └── main.jsx           # Entry point
├── .eslintrc.cjs          # ESLint configuration
├── .gitignore             # Git ignore rules
├── index.html             # HTML template
├── package.json           # Dependencies
├── postcss.config.js      # PostCSS configuration
├── tailwind.config.js     # Tailwind configuration
├── vite.config.js         # Vite configuration
└── README.md              # Project documentation
```

---

## 🎨 Customization

### 1. **Personal Information**
Update personal details in respective component files:
- `ContactSection.jsx` - Email, phone, social links
- `HeroSection.jsx` - Name, tagline, description
- `AboutSection.jsx` - Bio, statistics
- `Footer.jsx` - Copyright year, interests

### 2. **Colors & Theme**
Modify color schemes in component files:
- **Dark Theme**: Blue (#3B82F6) and Cyan (#06B6D4)
- **Light Theme**: Purple (#A855F7) and Pink (#EC4899)

### 3. **Projects**
Add/Edit projects in `ProjectsSection.jsx`:
```javascript
const projects = [
  {
    id: 1,
    title: "Your Project",
    description: "Project description",
    techStack: ["Tech1", "Tech2"],
    githubLink: "your-github-link",
    image: "path-to-image"
  }
]
```

### 4. **Certificates**
Update certificates in `CertificatesSection.jsx`:
- Import certificate images
- Add to certificates array with details

### 5. **Skills**
Modify skills in `SkillsSection.jsx`:
```javascript
const skillsData = [
  {
    category: "Category Name",
    skills: ["Skill1", "Skill2", "Skill3"]
  }
]
```

### 6. **Resume**
Replace `src/assets/resume/resume.pdf` with your resume.

---

## 🌐 Deployment

### Deploy to Vercel

1. Install Vercel CLI
```bash
npm install -g vercel
```

2. Deploy
```bash
vercel
```

### Deploy to Netlify

1. Build the project
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify](https://app.netlify.com/)

### Deploy to GitHub Pages

1. Install gh-pages
```bash
npm install gh-pages --save-dev
```

2. Add to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

3. Deploy
```bash
npm run deploy
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Contact

**Gowtham K**

- 📧 Email: [gowthamk2394@gmail.com](mailto:gowthamk2394@gmail.com)
- 💼 LinkedIn: [linkedin.com/in/gowtham-k-b40480264](https://www.linkedin.com/in/gowtham-k-b40480264)
- 🐱 GitHub: [github.com/Gowtham-K23](https://github.com/Gowtham-K23)
- 🐦 Twitter: [x.com/GowthamK_23](https://x.com/GowthamK_23)
- 📸 Instagram: [instagram.com/gowthamk_23](https://www.instagram.com/gowthamk_23)
- 📱 WhatsApp: [Chat on WhatsApp](https://wa.me/qr/Y2BCVUP4NP4JM1)

---

## ⭐ Show Your Support

Give a ⭐️ if you like this project!

---

## 🙏 Acknowledgments

- Icons from [Lucide React](https://lucide.dev/)
- Inspiration from modern portfolio designs
- Color schemes and gradients from [Tailwind CSS](https://tailwindcss.com/)
- Hosting by [Vercel](https://vercel.com/)

---

<div align="center">

**Made with ❤️ and passion by Gowtham K**

![Profile Views](https://komarev.com/ghpvc/?username=Gowtham-K23&color=blueviolet&style=for-the-badge)

</div>
