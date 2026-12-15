<div align="center">

# 📚 Scholae — Full-Stack EdTech Platform

**A modern, full-stack online learning and course marketplace built with the MERN stack, Tailwind CSS v4, Redux Toolkit, Razorpay, and Cloudinary.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_v5-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay-0C2451?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com/)

[Explore Repository](https://github.com/rishi191800/scholae_an_edtech_platform/) · [Report Bug](https://github.com/rishi191800/scholae_an_edtech_platform/issues) · [Request Feature](https://github.com/rishi191800/scholae_an_edtech_platform/issues)

</div>

---

## 📖 Overview

**Scholae** is an end-to-end EdTech web application where **Instructors** can build, publish, and track courses with interactive analytics, **Students** can discover courses by category, purchase seamlessly via Razorpay, stream lectures, and track completion progress, and **Admins** can organize platform categories.

This repository contains both the **React + Vite frontend** (`src/`) and the **Node.js + Express REST API** (`server/`), configured to run concurrently in development.

---

## ✨ Key Features

### 🎓 Student Experience
- **Course Discovery & Catalog:** Browse category-wise courses with top-selling, new, and related recommendations powered by Swiper carousels.
- **Course Details & Curriculum Preview:** Inspect course syllabus (sections & sub-sections), instructor info, ratings, and pricing before enrolling.
- **Cart & Razorpay Checkout:** Add courses to cart, calculate totals, and complete payments securely via Razorpay with server-side HMAC signature verification and enrollment confirmation emails.
- **Course Player & Progress Tracking:** Watch uploaded lecture videos, navigate between sections and sub-sections, mark lectures as complete, and monitor overall progress bars.
- **Ratings & Reviews:** Leave star ratings and written reviews on enrolled courses, featured across course pages and the homepage testimonial slider.

### 🧑‍🏫 Instructor Experience
- **Multi-Step Course Builder:** Create courses with thumbnails, tags, categories, instructions, and rich hierarchical curriculum (**Course → Sections → Video Sub-Sections**), supporting **Draft** and **Published** states.
- **Course Management:** View, edit, publish, or delete created courses directly from the instructor dashboard.
- **Instructor Analytics Dashboard:** Visualize course performance with interactive **Chart.js** pie charts (toggleable between **Students** enrolled and **Income** earned per course) alongside total courses, total students, total income, and top course cards.

### 🔐 Authentication, Profiles & Security
- **OTP Email Verification:** Automated 6-digit OTP verification via Nodemailer during signup.
- **JWT & Role-Based Access Control:** Protected client routes (`OpenRoute` / `PrivateRoute`) and Express auth middleware (`auth`, `isStudent`, `isInstructor`, `isAdmin`).
- **Password & Profile Management:** Tokenized forgot/reset password flow via email, password updates, profile editing, Cloudinary avatar upload, and account deletion.

### 📧 Automated Emails & Cloud Media
- **Transactional Emails:** Styled HTML templates for OTP verification, course enrollment, payment success, password updates, and contact form acknowledgements.
- **Cloud Media Pipeline:** Images (thumbnails, avatars) and lecture videos uploaded directly to **Cloudinary** via `express-fileupload`.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 8, React Router v7, Tailwind CSS v4 (`@tailwindcss/vite`) |
| **State & Forms** | Redux Toolkit (`@reduxjs/toolkit`), React Redux, React Hook Form |
| **UI & Visualization** | Chart.js & `react-chartjs-2`, Swiper, Lucide React, React Icons, React Hot Toast, `@ramonak/react-progress-bar`, `react-super-responsive-table` |
| **Backend** | Node.js, Express v5, Mongoose v9 (MongoDB) |
| **Auth & Security** | JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `cors`, `otp-generator` |
| **Payments & Media** | Razorpay SDK, Cloudinary SDK, `express-fileupload`, Nodemailer |
| **Dev Tooling** | ESLint, Concurrently, Nodemon |

---

## 📊 Data Architecture

```mermaid
erDiagram
    USER ||--o| PROFILE : has
    USER ||--o{ COURSE : "enrolls in / instructs"
    USER ||--o{ COURSE_PROGRESS : tracks
    COURSE ||--o{ SECTION : contains
    SECTION ||--o{ SUB_SECTION : contains
    COURSE ||--o{ RATING_AND_REVIEWS : receives
    COURSE }o--|| CATEGORY : "belongs to"
    USER ||--o{ RATING_AND_REVIEWS : writes
    COURSE ||--o{ COURSE_PROGRESS : measures
```

---

## 📁 Project Structure

```text
scholae/
├── src/
│   ├── assets/                     # Images, logos, timeline SVGs, banner video
│   ├── components/
│   │   ├── common/                 # Navbar, Footer, ConfirmationModal, IconBtn, RatingStars, ReviewSlider, Tab
│   │   └── core/
│   │       ├── about/              # About page sections & contact form
│   │       ├── auth/               # LoginForm, SignupForm, OpenRoute, PrivateRoute, ProfileDropDown
│   │       ├── catalog/            # CourseCard, CourseSlider
│   │       ├── contactUs/          # ContactUsForm
│   │       ├── course/             # CourseDetailsCard, CourseAccordionBar, CourseSubSectionAccordion
│   │       ├── dashboard/          # Sidebar, MyProfile, EnrolledCourses, MyCourses, EditCourse,
│   │       │                       # cart/, settings/, instructorCourses/, instructorDashboard/
│   │       ├── homepage/           # CodeBlocks, ExploreMore, TimeLineSection, LearningSection, InstructorSection
│   │       └── viewCourse/         # VideoDetails, VideoDetailsSidebar, CourseReviewModal
│   ├── data/                       # Navigation, footer, homepage explore, dashboard links, country codes
│   ├── hooks/                      # Custom hooks (useOnClickOutside, useRouteMatch)
│   ├── pages/                      # Home, About, Catalog, CourseDetails, Dashboard, ViewCourse, Auth pages, Error
│   ├── reducer/                    # Root Redux store reducer
│   ├── services/                   # Axios apiConnector, endpoint map, and API operation modules
│   ├── slice/                      # auth, profile, course, cart, viewCourse, ratingAndReview slices
│   └── utils/                      # Constants, date & average rating helpers
├── server/
│   ├── config/                     # database.js, cloudinary.js, razorpay.js
│   ├── controllers/                # Auth, Category, ContactUs, Course, CourseProgress, Payments,
│   │                               # Profile, RatingAndReviews, ResetPassword, Section, SubSection
│   ├── mail/templates/             # HTML email templates
│   ├── middlewares/                # auth.js (JWT + role guards)
│   ├── models/                     # User, Profile, Course, Section, SubSection, CourseProgress, Category, OTP, RatingAndReviews
│   ├── routes/                     # User.js, Profile.js, Course.js, Payments.js
│   ├── utils/                      # imageUploader, videoUploader, mailSender, secToDuration
│   ├── index.js                    # Express entry point (port 4000)
│   └── package.json
├── package.json                    # Frontend dependencies & concurrent dev scripts
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ and **npm**
- **MongoDB** database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Cloudinary** account for image & video storage
- **Razorpay** account (Test/Live keys) for checkout
- **SMTP credentials** (e.g. Gmail App Password) for transactional emails

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone https://github.com/rishi191800/scholae_an_edtech_platform.git
cd scholae_an_edtech_platform

# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

### 2. Configure Environment Variables

Create a `.env` file in the **root directory** (for the Vite frontend):

```env
VITE_REACT_APP_BASE_URL=http://localhost:4000/api/v1
VITE_RAZORPAY_KEY=your_razorpay_key_id
```

Create a `.env` file in the **`server/` directory** (for the Express backend):

```env
# Server
PORT=4000

# Database
DATABASE_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/scholae

# JWT
JWT_SECRET=your_jwt_secret_key

# Cloudinary
CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET=your_cloudinary_api_secret
CLOUDINARY_FOLDER=scholae

# Razorpay
RAZORPAY_KEY=your_razorpay_key_id
RAZORPAY_SECRET=your_razorpay_key_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret

# Email (SMTP)
MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_email_app_password
```

### 3. Run the Application

```bash
# Run both frontend (http://localhost:5173) and backend (http://localhost:4000) concurrently
npm run dev
```

Other available scripts from the project root:

```bash
npm start          # Start Vite frontend only
npm run server     # Start Express backend only (with nodemon)
npm run build      # Build production frontend bundle to dist/
npm run preview    # Preview production build locally
npm run lint       # Run ESLint across the frontend
```

---

## 📡 API Reference

Base URL: `/api/v1`

<details>
<summary><strong>Auth Routes</strong> (<code>/api/v1/auth</code>)</summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/signup` | Public | Register a new user with OTP verification |
| `POST` | `/login` | Public | Authenticate user and issue JWT |
| `POST` | `/sendOtp` | Public | Generate and email a verification OTP |
| `POST` | `/changePassword` | Authenticated | Update current user password |
| `POST` | `/reset-password-token` | Public | Send password reset token link via email |
| `POST` | `/reset-password` | Public | Reset password using valid token |

</details>

<details>
<summary><strong>Profile Routes</strong> (<code>/api/v1/profile</code>)</summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/getUserDetails` | Authenticated | Fetch logged-in user and profile details |
| `PUT` | `/updateProfile` | Authenticated | Update profile metadata |
| `PUT` | `/updateProfilePicture` | Authenticated | Upload/update avatar on Cloudinary |
| `DELETE` | `/deleteProfile` | Authenticated | Delete user account |
| `GET` | `/getEnrolledCourses` | Student | Fetch student's enrolled courses & progress |
| `GET` | `/instructorDashboard` | Instructor | Fetch instructor course stats & revenue |

</details>

<details>
<summary><strong>Course, Category, Progress & Rating Routes</strong> (<code>/api/v1/course</code>)</summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/createCourse` | Instructor | Create a new course |
| `POST` | `/editCourse` | Instructor | Edit existing course details |
| `POST` | `/publishCourse` | Instructor | Publish a draft course |
| `DELETE` | `/deleteCourse` | Instructor | Delete a course |
| `GET` | `/getInstructorCourses` | Instructor | List courses created by the instructor |
| `GET` | `/getAllCourses` | Public | Fetch all published courses |
| `POST` | `/getCourseDetails` | Public | Fetch public details for a course |
| `POST` | `/getFullCourseDetails` | Authenticated | Fetch full course content for enrolled/authorized user |
| `POST` | `/addSection` | Instructor | Add a section to a course |
| `POST` | `/updateSection` | Instructor | Update a section |
| `POST` | `/deleteSection` | Instructor | Delete a section |
| `POST` | `/createSubSection` | Instructor | Add a video sub-section |
| `POST` | `/updateSubSection` | Instructor | Update a sub-section |
| `POST` | `/deleteSubSection` | Instructor | Delete a sub-section |
| `POST` | `/updateCourseProgress` | Student | Mark a lecture sub-section as completed |
| `POST` | `/getProgressPercentage` | Student | Retrieve course completion percentage |
| `POST` | `/createCategory` | Admin | Create a course category |
| `GET` | `/getAllCategories` | Public | Fetch all categories |
| `POST` | `/getCategoryPageDetails` | Public | Fetch category courses & recommendations |
| `POST` | `/createRating` | Student | Submit a course rating and review |
| `GET` | `/getAverageRating` | Public | Fetch average rating for a course |
| `GET` | `/getReviews` | Public | Fetch all platform reviews |

</details>

<details>
<summary><strong>Payment Routes</strong> (<code>/api/v1/payment</code>)</summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/capturePayment` | Student | Create a Razorpay order for selected courses |
| `POST` | `/verifyPayment` | Student | Verify Razorpay payment signature & enroll student |
| `POST` | `/sendPaymentSuccessEmail` | Student | Dispatch payment confirmation email |

</details>

---

## 🗺️ Project Status & Future Updates

The core platform (authentication, course builder, catalog, Razorpay checkout, video player with progress tracking, reviews, and instructor analytics) is complete for the current release. Planned future enhancements include:
- Dedicated Contact Us page route & admin category management UI
- Coupon / discount code redemption flow during checkout
- Automated test coverage and production deployment configuration

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

Licensed under the **ISC License**.

---

<div align="center">
  Made with ❤️ by <a href="https://github.com/rishi191800"><strong>Rishikesh Kumar</strong></a> under the guidance of Love Babbar (CodeHelp)
</div>
