# 👨‍💻 Responsive Portfolio - Juan Cruz Pérez

A modern, responsive portfolio website built with vanilla HTML, CSS, and JavaScript. Showcases my skills, projects, and professional information with a sleek dark theme design.

![Portfolio Preview](assets/img/home-perfil.png)

## ⚙️ How to Use

### 1. **Local Setup (No Build Required)**
```bash
# Simply open the index.html file in your web browser
open index.html
# or right-click > Open With Browser
```

**Requirements:**
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server, Node.js, or build tools required
- Static HTML/CSS/JS — pure vanilla web technologies

### 2. **Live Server (Recommended for Development)**
For better local development experience with auto-reload:
```bash
# Using Python 3.x
python -m http.server 8000
# Navigate to http://localhost:8000

# Using Node.js http-server
npx http-server
# Navigate to http://localhost:8080

# Using VS Code Live Server Extension
# Right-click index.html > Open with Live Server
```

### 3. **Customize Content**
- **Edit personal info**: Update name, email, phone in `index.html`
- **Change colors**: Modify CSS variables in `assets/css/styles.css` (`:root` section)
- **Update skills**: Edit skill items in the About section
- **Add projects**: Duplicate `.projects__card` blocks and update image/text
- **Update CV**: Replace `assets/pdf/Perez.Juan.Cruz.CV.ENG.pdf` with your own

### 4. **Email Service Setup (Contact Form)**
1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Create an email template in your EmailJS dashboard
3. Update these credentials in `assets/js/main.js` (lines 57-61):
   ```javascript
   emailjs.sendForm(
     "YOUR_SERVICE_ID",      // Replace: service_qpxtmhv
     "YOUR_TEMPLATE_ID",     // Replace: template_ir8vbff
     "#contact-form",
     "YOUR_PUBLIC_KEY"        // Replace: VynzXWi1SQiKQo4wL
   )
   ```
4. Test the contact form to verify email delivery

### 5. **Update Profile Images**
Replace these images in `assets/img/`:
- `home-perfil.png` — Profile image for home section (circular)
- `about-perfil.png` — Profile image for about section (rounded rectangle)
- `favicon.png` — Browser tab icon

## 🌟 Features

- **Responsive Design** - Fully responsive layout that works seamlessly on mobile, tablet, and desktop devices
- **Modern UI** - Clean and professional dark theme with smooth animations and transitions
- **Mobile Menu** - Functional hamburger menu for mobile navigation
- **Smooth Scrolling** - CSS smooth scroll behavior and scroll-active navigation links
- **Animated Text** - Dynamic typing animation using Typed.js
- **Scroll Effects** - Beautiful scroll reveal animations for sections
- **Contact Form** - Integrated email functionality using EmailJS
- **Social Links** - Direct links to LinkedIn, GitHub, and Twitter/X
- **Scroll-to-Top Button** - Fixed button to quickly navigate back to the top

## 📁 Project Structure

```
Portfolio/
├── index.html              # Main HTML file with complete page structure
├── README.md               # Project documentation (this file)
├── assets/
│   ├── css/
│   │   └── styles.css      # All styling and responsive design
│   ├── js/
│   │   └── main.js         # JavaScript functionality and interactivity
│   ├── img/
│   │   ├── home-perfil.png # Profile image for home section
│   │   ├── about-perfil.png # Profile image for about section
│   │   ├── work-in-progress.png # Placeholder for projects
│   │   ├── favicon.png     # Website favicon
│   │   └── avatartion.svg  # Avatar SVG asset
│   └── pdf/
│       └── Perez.Juan.Cruz.CV.ENG.pdf # Resume/CV PDF
```

## 🛠️ Technologies Used

### Frontend
- **HTML5** - Semantic markup and structure
- **CSS3** - Advanced styling with CSS Grid, Flexbox, and Media Queries
- **Vanilla JavaScript** - No framework dependencies

### Libraries & CDN
- **Remix Icon 4.6.0** - Icon library for UI elements
- **Typed.js 2.1.0** - Text animation library
- **ScrollReveal 4.0.9** - Scroll animation library
- **EmailJS 4** - Email service integration for contact form

## 🎨 Design Features

### Color Scheme
- **Primary Color (Blue)**: HSL(255, 70%, 64%) - Main accent color
- **Dark Theme**: HSL(255, 8%, 8%) - Body background
- **Light Text**: HSL(255, 8%, 92%) - Readable on dark background
- **Container**: HSL(255, 8%, 12%) - Subtle contrast for containers

### Typography
- **Font Family**: Unbounded (Google Fonts)
- **Font Weights**: Light (300), Regular (400), Medium (500), Semi-bold (600)
- **Responsive Font Sizes**: Scales from mobile to desktop

### Responsive Breakpoints
- **320px**: Extra small devices (mobile)
- **540px**: Small devices
- **768px**: Tablets
- **1150px**: Desktop screens
- **2048px**: Large displays (with zoom)

## 📱 Page Sections

### 1. **Header & Navigation**
- Fixed header with logo
- Responsive navigation menu with mobile toggle
- Active link highlighting for current section
- Smooth hover effects

### 2. **Home Section**
- Circular profile image with border and shadow
- Social media links (LinkedIn, GitHub, Twitter/X)
- Dynamic typing subtitle using Typed.js
- Call-to-action buttons (Download CV, View Projects)

### 3. **About Section**
- Personal description and background
- Skills section with tag-style skill items
- Hover effects on skill items
- Profile image display

### 4. **Projects Section**
- Grid layout of project cards (responsive: 1→2→3 columns)
- Project preview images
- Overlay with project details and action button
- Smooth opacity transitions on hover

### 5. **Contact Section**
- Contact form with validation
- Email integration via EmailJS
- Contact information display (email, phone, location, availability)
- Success/error message feedback

### 6. **Footer**
- Logo and links
- Copyright information
- Responsive grid layout

## 🚀 Features Breakdown

### JavaScript Functionality (`main.js`)

1. **Mobile Menu Toggle**
   - Opens/closes navigation menu on mobile devices
   - Closes menu when a link is clicked

2. **Typed.js Integration**
   - Animates job titles: "Student", "Web Developer", "Freelancer"
   - Customizable text, speed, and loop behavior

3. **Header Shadow**
   - Adds subtle shadow when scrolling beyond 50px
   - Improves visual separation

4. **Email Form**
   - Handles form submission via EmailJS
   - Shows success/error messages
   - Auto-resets form after successful submission

5. **Scroll-to-Top Button**
   - Appears when scroll position exceeds 350px
   - Smooth animation on hover

6. **Active Navigation Highlighting**
   - Updates active link based on current scroll position
   - Works with section IDs for accurate detection

7. **Scroll Reveal Animations**
   - Reveals sections with enter animations
   - Different delays and origins for visual interest

### CSS Features

1. **Responsive Grid System**
   - `max-width: 1120px` container for content control
   - CSS Grid for layout flexibility
   - Flexbox for component alignment

2. **Animations & Transitions**
   - Smooth color transitions (0.4s)
   - Transform effects on hover
   - Backdrop blur for modern look

3. **Custom Scrollbar**
   - Styled scrollbar matching dark theme
   - Smooth appearance with hover state


## 🌐 Deployment

This is a static site and can be deployed to:
- **GitHub Pages** - Free hosting directly from GitHub
- **Netlify** - Easy CI/CD with git integration
- **Vercel** - Optimized for web projects
- **Traditional Hosting** - Any web hosting provider

### GitHub Pages Deployment
1. Create a GitHub repository named `yourusername.github.io`
2. Push this project to the repository
3. Your portfolio will be live at `https://yourusername.github.io`

## 📊 Browser Support

- **Chrome** ✅ (Latest 2 versions)
- **Firefox** ✅ (Latest 2 versions)
- **Safari** ✅ (Latest 2 versions)
- **Edge** ✅ (Latest 2 versions)
- **Mobile Browsers** ✅ (iOS Safari, Chrome Mobile)

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Juan Cruz Pérez**
- Email: perez.juan.cruz.dev@gmail.com
- Phone: +54 11 69408679
- Location: Buenos Aires, Argentina
- LinkedIn: [juan-cruz-perez-b96019399](https://www.linkedin.com/in/juan-cruz-perez-b96019399/)
- GitHub: [PerezJuanCruz](https://github.com/PerezJuanCruz)
- Twitter/X: [@juan_dev_perez](https://x.com/juan_dev_perez)


## 📞 Support

For questions or feedback, please reach out via:
- Email: perez.juan.cruz.dev@gmail.com
- LinkedIn: Direct message
- GitHub: Open an issue

---

**Last Updated**: December 2025
