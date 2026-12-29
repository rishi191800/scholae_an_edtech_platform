<div align="center">

<img src="src/assets/Logo/Scholae_logo.png" alt="Scholae Logo" width="210" />

# Scholae — Full-Stack EdTech Learning & Marketplace Platform

**A production-deployed, end-to-end EdTech platform built with the MERN stack, React 19, Vite, Tailwind CSS v4, Redux Toolkit, Chart.js, Razorpay, and Cloudinary.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://scholae-an-edtech-platform.vercel.app)
[![Backend API](https://img.shields.io/badge/Backend-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://scholae-an-edtech-platform.onrender.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_v5-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Razorpay](https://img.shields.io/badge/Payments-Razorpay-0C2451?style=for-the-badge&logo=razorpay&logoColor=white)](https://razorpay.com/)

[🚀 Launch Live Website](https://scholae-an-edtech-platform.vercel.app) · [Explore Repository](https://github.com/rishi191800/scholae_an_edtech_platform/) · [Report Bug](https://github.com/rishi191800/scholae_an_edtech_platform/issues)

</div>

---

## 🌐 Live Deployment & Demo Credentials

**Live App:** [https://scholae-an-edtech-platform.vercel.app](https://scholae-an-edtech-platform.vercel.app)

Explore every role directly on the live site using the built-in demo credentials (also displayed on the Login/Signup screen):

| Role | Email | Password | What You Can Test |
|---|---|---|---|
| **Student** | `student@scholae.com` | `123456` | Browse & enroll in courses, Razorpay checkout, stream videos, track progress, leave reviews, raise support tickets |
| **Instructor** | `instructor@scholae.com` | `123456` | Build multi-section courses, upload Cloudinary videos/thumbnails, capture webcam avatar, view Chart.js analytics |
| **Admin** | `admin@scholae.com` | `123456` | View Revenue & Enrollment charts, moderate courses & users, manage categories, track payouts/commission, resolve tickets & contact inquiries, toggle Maintenance Mode |

> **Note:** The backend runs on Render's free tier, so the first request after inactivity may take ~30–50 seconds while the server wakes up.

---

## 📸 Application Screenshots

All screenshots below are captured directly from the live **Scholae** application (`src/assets/screenshot/`), organized by user role.

### 🎓 Student Portal

<table>
  <tr>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/student/Screenshot%202026-12-29%20at%2010.00.27%E2%80%AFAM.png" alt="Student My Profile" width="100%" />
      <br /><sub><b>My Profile</b><br />Personal details, bio & profile management</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/student/Screenshot%202026-12-29%20at%2010.00.46%E2%80%AFAM.png" alt="Student Enrolled Courses" width="100%" />
      <br /><sub><b>Enrolled Courses</b><br />Course library with live progress bars</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/student/Screenshot%202026-12-29%20at%209.59.37%E2%80%AFAM.png" alt="Student Support Tickets" width="100%" />
      <br /><sub><b>My Support Ticket</b><br />Raise & track support requests in real time</sub>
    </td>
  </tr>
</table>

---

### 🧑‍🏫 Instructor Portal

<table>
  <tr>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/instructor/Screenshot%202026-12-29%20at%2010.01.38%E2%80%AFAM.png" alt="Instructor Dashboard Analytics" width="100%" />
      <br /><sub><b>Instructor Dashboard</b><br />Chart.js Students & Income visualization</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/instructor/Screenshot%202026-12-29%20at%2010.01.50%E2%80%AFAM.png" alt="Instructor My Courses" width="100%" />
      <br /><sub><b>My Courses</b><br />Published courses, duration, pricing & actions</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/instructor/Screenshot%202026-12-29%20at%2010.02.02%E2%80%AFAM.png" alt="Instructor Add Course Builder" width="100%" />
      <br /><sub><b>Multi-Step Course Builder</b><br />Course Information → Builder → Publish</sub>
    </td>
  </tr>
</table>

---

### 🛡️ Admin Console *(Independently Designed & Built)*

<table>
  <tr>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/admin/Screenshot%202026-12-29%20at%2010.02.42%E2%80%AFAM.png" alt="Admin Profile" width="100%" />
      <br /><sub><b>Admin Profile & Console Switch</b><br />Dedicated Admin badge & sidebar entry</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/admin/Screenshot%202026-12-29%20at%2010.02.57%E2%80%AFAM.png" alt="Admin Dashboard Analytics" width="100%" />
      <br /><sub><b>Admin Dashboard</b><br />Revenue & Enrollment charts with time filters</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/admin/Screenshot%202026-12-29%20at%2010.03.09%E2%80%AFAM.png" alt="Manage Categories" width="100%" />
      <br /><sub><b>Manage Categories</b><br />Create, edit & organize catalog categories</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/admin/Screenshot%202026-12-29%20at%2010.03.23%E2%80%AFAM.png" alt="Manage Courses" width="100%" />
      <br /><sub><b>Manage Courses</b><br />Approve, unpublish, filter & delete courses</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/admin/Screenshot%202026-12-29%20at%2010.03.34%E2%80%AFAM.png" alt="Manage Users" width="100%" />
      <br /><sub><b>Manage Users</b><br />Filter roles & activate/suspend accounts</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/admin/Screenshot%202026-12-29%20at%2010.03.47%E2%80%AFAM.png" alt="Payments and Revenue" width="100%" />
      <br /><sub><b>Payments & Revenue</b><br />Razorpay volume, 20% commission, payouts & CSV export</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/admin/Screenshot%202026-12-29%20at%2010.04.01%E2%80%AFAM.png" alt="Support Queries" width="100%" />
      <br /><sub><b>Support Queries</b><br />Resolve & reopen Student/Instructor tickets</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/admin/Screenshot%202026-12-29%20at%2010.04.17%E2%80%AFAM.png" alt="Reach Contact Inquiries" width="100%" />
      <br /><sub><b>Reach — Contact Inquiries</b><br />Track Pending, In Progress & Resolved messages</sub>
    </td>
    <td align="center" width="33%">
      <img src="src/assets/screenshot/admin/Screenshot%202026-12-29%20at%2010.04.30%E2%80%AFAM.png" alt="Platform Settings" width="100%" />
      <br /><sub><b>Platform Settings</b><br />Commission %, Auto-approve & Maintenance Mode</sub>
    </td>
  </tr>
</table>

---

## 📖 Overview

**Scholae** is a complete EdTech web application connecting **Students**, **Instructors**, and **Platform Administrators**:

- **Students** discover courses via the Catalog and **Explore All Courses** marketplace, preview curricula, purchase securely with **Razorpay**, stream lectures with progress tracking, submit reviews, and raise support tickets.
- **Instructors** build structured multi-section video courses, manage Draft/Published states, upload media to **Cloudinary** (including live webcam profile photo capture), and monitor student enrollments & income with **Chart.js**.
- **Admins** operate a full custom-built **Admin Console** with revenue & enrollment line charts, user moderation (`Active`/`Suspended`), course approval/deletion, category CRUD, commission & instructor payout tracking with CSV export, support ticket resolution, **Reach** contact-inquiry management, and platform-wide **Maintenance Mode**.

This repository contains both the **React + Vite frontend** (`src/`) and the **Node.js + Express v5 REST API** (`server/`), configured with `vercel.json` for Vercel SPA routing and `server/package.json` for Render deployment.

---

## ✨ Key Facilities & Features

### 🎓 Student Experience
- **Explore All Courses & Catalog:** Browse all published courses (`Courses.jsx` + `CourseCard`), filter by category, and explore top-selling & recommended courses via Swiper carousels.
- **Course Details & Curriculum Preview:** View full course sections, sub-section previews, instructor details, ratings, and learner counts before purchasing.
- **Cart & Razorpay Checkout:** Persistent per-user cart, Razorpay checkout modal, server-side HMAC signature verification, payment record creation, and enrollment confirmation emails.
- **Course Video Player & Progress Tracking:** Stream uploaded lectures, mark sub-sections complete, and track progress bars across enrolled courses.
- **Ratings, Reviews & Support Tickets:** Submit star ratings/reviews and raise/track support tickets via **Raise Your Ticket**.

### 🧑‍🏫 Instructor Experience
- **Multi-Step Course Builder:** Create rich courses (**Course → Sections → Video Sub-Sections**) with thumbnails, tags, categories, instructions, and **Draft / Pending Review / Published** states.
- **Course & Media Management:** Edit, publish, or delete courses; upload videos and images directly to **Cloudinary** (plus live webcam avatar capture in Profile Settings).
- **Instructor Analytics Dashboard:** Interactive **Chart.js** visualizations toggling between **Students** enrolled and **Income** generated per course alongside KPI cards.

### 🛡️ Admin Console *(Independently Designed & Built)*
- **Admin Dashboard & Charts:** Real-time metrics and **Chart.js** Revenue & Enrollment charts with **24 Hours / 7 Days / 30 Days / 1 Year** filters.
- **Manage Users:** Inspect user accounts and toggle `Active` / `Suspended` status (enforced across login and protected API middleware).
- **Manage Courses & Categories:** Approve, unpublish, or delete courses, and create, update, or delete categories.
- **Payments & Revenue:** Track Razorpay gross volume, instructor payouts, Scholae's configurable commission percentage, and export transaction reports as CSV.
- **Support Queries & Reach:** Manage and resolve Student/Instructor tickets (**Support Queries**) and public Contact Us messages (**Reach**).
- **Platform Settings & Maintenance Mode:** Configure commission percentage, toggle **Auto-Approve Courses**, and activate **Maintenance Mode** (displaying a dedicated `MaintenanceMode` screen to non-admin users across all routes).

### 🔐 Authentication, Emails & Security
- **OTP Email Verification:** 6-digit OTP verification stored with 5-minute TTL and emailed via Nodemailer.
- **JWT & Role-Based Access Control:** Protected client routes (`OpenRoute`, `PrivateRoute`, Admin routes) and Express middleware (`auth`, `isStudent`, `isInstructor`, `isAdmin`, `isAdminOrInstructor`, `isStudentOrInstructor`).
- **Transactional Emails:** Styled HTML templates for OTP verification, enrollment, payment receipts, password resets, and contact form acknowledgements.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 8, React Router v7, Tailwind CSS v4 (`@tailwindcss/vite`) |
| **State & Forms** | Redux Toolkit (`@reduxjs/toolkit`), React Redux, React Hook Form |
| **UI & Charts** | Chart.js & `react-chartjs-2`, Swiper, Lucide React, React Icons, React Hot Toast, React Webcam, `@ramonak/react-progress-bar`, `react-super-responsive-table` |
| **Backend** | Node.js, Express v5, Mongoose v9 (MongoDB Atlas) |
| **Auth & Security** | JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `cors`, `otp-generator` |
| **Payments & Cloud** | Razorpay SDK, Cloudinary SDK, `express-fileupload`, Nodemailer |
| **Hosting** | Vercel (Frontend SPA), Render (Express API), MongoDB Atlas (Database) |

---

## 📊 Data Architecture

```mermaid
erDiagram
    USER ||--o| PROFILE : has
    USER ||--o{ COURSE : "enrolls in / instructs"
    USER ||--o{ COURSE_PROGRESS : tracks
    USER ||--o{ QUERY : raises
    USER ||--o{ PAYMENT : makes
    COURSE ||--o{ SECTION : contains
    SECTION ||--o{ SUB_SECTION : contains
    COURSE ||--o{ RATING_AND_REVIEWS : receives
    COURSE }o--|| CATEGORY : "belongs to"
    USER ||--o{ RATING_AND_REVIEWS : writes
    COURSE ||--o{ COURSE_PROGRESS : measures
    COURSE ||--o{ PAYMENT : settles
    ADMIN_SETTINGS ||--o| USER : "updated by"
```

---

## 📁 Project Structure

```text
scholae/
├── src/
│   ├── assets/
│   │   ├── Images/                 # Platform UI & marketing graphics
│   │   ├── Logo/                   # Scholae_logo.png & payment partner logos
│   │   └── screenshot/             # Role-wise app screenshots (student/, instructor/, admin/)
│   ├── components/
│   │   ├── common/                 # Navbar, Footer, CategoryForm, ConfirmationModal, IconBtn, RatingStars, ReviewSlider, Tab
│   │   └── core/
│   │       ├── about/              # About sections, CardTop, LearningGrid, Quote
│   │       ├── adminDashboard/     # AdminDashboard, AdminSettings, AdminSidebar, ManageCategories,
│   │       │                       # ManageCourses, ManageUsers, Payments, Reach, SupportAndQueries, MessageModal
│   │       ├── auth/               # LoginForm, SignupForm, Template (with demo credentials), OpenRoute, PrivateRoute, ProfileDropDown
│   │       ├── catalog/            # CourseCard, CourseSlider
│   │       ├── course/             # CourseDetailsCard, CourseAccordionBar, CourseSubSectionAccordion
│   │       ├── coursePage/         # courseCard (Explore All Courses card)
│   │       ├── dashboard/          # Sidebar, MyProfile, EnrolledCourses, MyCourses, RaisedTicketForm,
│   │       │                       # cart/, settings/, instructorCourses/, instructorDashboard/
│   │       ├── homepage/           # CodeBlocks, ExploreMore, TimeLineSection, LearningSection, InstructorSection, VideoSection
│   │       └── viewCourse/         # VideoDetails, VideoDetailsSidebar, CourseReviewModal
│   ├── data/                       # adminData, navigation, footer, homepage-explore, dashboard-links, country codes
│   ├── hooks/                      # Custom React hooks
│   ├── pages/                      # Home, Courses, Catalog, CourseDetails, About, Contact, Dashboard, AdminPanel,
│   │                               # RaisedYourTicket, MaintenanceMode, ViewCourse, Auth pages, Error
│   ├── reducer/                    # Root Redux reducer
│   ├── services/                   # apiConnector, endpoint map (apis.js), and API operation modules
│   ├── slice/                      # auth, profile, course, cart, viewCourse, ratingAndReview, admin slices
│   └── utils/                      # constants, avgRating, dateFormatter, enrollment, errorHandler
├── server/
│   ├── config/                     # database.js, cloudinary.js, razorpay.js
│   ├── controllers/                # Auth, Category, ContactUs, Course, CourseProgress, Payments,
│   │                               # Profile, Query, RatingAndReviews, ResetPassword, Section, SubSection
│   ├── mail/templates/             # HTML email templates
│   ├── middlewares/                # auth.js (JWT + role & suspension checks)
│   ├── models/                     # User, Profile, Course, Section, SubSection, CourseProgress, Category,
│   │                               # OTP, RatingAndReviews, Payment, Query, ContactMessage, AdminSettings
│   ├── routes/                     # User.js, Profile.js, Course.js, Payments.js, Contact.js
│   ├── utils/                      # imageUploader, videoUploader, mailSender, secToDuration
│   ├── index.js                    # Express entry point (port 4000)
│   └── package.json
├── vercel.json                     # Vercel SPA rewrite rules
├── package.json                    # Frontend dependencies & concurrent dev scripts
└── vite.config.js
```

---

## 🚀 Getting Started (Local Development)

### Prerequisites
- **Node.js** v18+ and **npm**
- **MongoDB** (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- **Cloudinary** account for images & lecture videos
- **Razorpay** keys for payment checkout
- **SMTP credentials** (e.g. Gmail App Password) for emails

### 1. Clone & Install Dependencies

```bash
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

Create a `.env` file in the **root directory** (frontend):

```env
VITE_REACT_APP_BASE_URL=http://localhost:4000/api/v1
VITE_RAZORPAY_KEY=your_razorpay_key_id
```

Create a `.env` file in the **`server/` directory** (backend):

```env
PORT=4000
FRONTEND_URL=http://localhost:5173
DATABASE_URL=mongodb+srv://<username>:<password>@cluster.mongodb.net/scholae
JWT_SECRET=your_jwt_secret_key

CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET=your_cloudinary_api_secret
CLOUDINARY_FOLDER=scholae

RAZORPAY_KEY=your_razorpay_key_id
RAZORPAY_SECRET=your_razorpay_key_secret
RAZORPAY_WEBHOOK_SECRET=your_razorpay_webhook_secret

MAIL_HOST=smtp.gmail.com
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_email_app_password
```

### 3. Run Locally

```bash
# Run both Vite frontend (http://localhost:5173) and Express backend (http://localhost:4000)
npm run dev
```

Other scripts from root:

```bash
npm start          # Start Vite frontend only
npm run server     # Start Express backend only (nodemon)
npm run build      # Build production frontend bundle to dist/
npm run preview    # Preview production build locally
npm run lint       # Run ESLint across the frontend
```

---

## 📡 API Reference

Base URL: `/api/v1`

<details>
<summary><strong>Auth & Password Routes</strong> (<code>/api/v1/auth</code>)</summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/signup` | Public | Register a new user with OTP verification |
| `POST` | `/login` | Public | Authenticate user and issue JWT |
| `POST` | `/sendOtp` | Public | Generate and email a 6-digit verification OTP |
| `POST` | `/changePassword` | Authenticated | Update current user password |
| `POST` | `/reset-password-token` | Public | Send password reset token link via email |
| `POST` | `/reset-password` | Public | Reset password using valid token |

</details>

<details>
<summary><strong>Profile, Admin & Query Routes</strong> (<code>/api/v1/profile</code>)</summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/getUserDetails` | Authenticated | Fetch logged-in user and profile details |
| `PUT` | `/updateProfile` | Authenticated | Update profile metadata |
| `PUT` | `/updateProfilePicture` | Authenticated | Upload/update avatar on Cloudinary |
| `DELETE` | `/deleteProfile` | Authenticated | Delete user profile |
| `GET` | `/getEnrolledCourses` | Student | Fetch enrolled courses & progress |
| `GET` | `/instructorDashboard` | Instructor | Fetch instructor course stats & revenue |
| `GET` | `/adminDashboard` | Admin | Fetch filtered analytics, courses, users & payments |
| `POST` | `/changeUserStatus` | Admin | Activate or suspend a user account |
| `GET` | `/getMaintenanceStatus` | Public | Check if platform maintenance mode is active |
| `GET` | `/getAdminSetting` | Admin | Fetch platform settings |
| `PUT` | `/updateAdminSetting` | Admin | Update commission %, auto-approve & maintenance mode |
| `POST` | `/createQuery` | Student / Instructor | Create a support ticket |
| `POST` | `/updateQuery` | Student / Instructor / Admin | Update or resolve a support ticket |
| `GET` | `/getAllQuery` | Authenticated | Fetch support queries |

</details>

<details>
<summary><strong>Course, Category, Progress & Rating Routes</strong> (<code>/api/v1/course</code>)</summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/createCourse` | Instructor | Create a new course |
| `POST` | `/editCourse` | Instructor | Edit existing course details |
| `POST` | `/changeCourseStatus` | Instructor / Admin | Change course status (`Draft`, `Pending Review`, `Published`) |
| `DELETE` | `/deleteCourse` | Instructor / Admin | Delete a course |
| `GET` | `/getInstructorCourses` | Instructor | List courses created by the instructor |
| `GET` | `/getAllCourses` | Public | Fetch all published courses |
| `POST` | `/getCourseDetails` | Public | Fetch public details for a course |
| `POST` | `/getFullCourseDetails` | Authenticated | Fetch full course content |
| `POST` | `/addSection` | Instructor | Add a section to a course |
| `POST` | `/updateSection` | Instructor | Update a section |
| `POST` | `/deleteSection` | Instructor | Delete a section |
| `POST` | `/createSubSection` | Instructor | Add a video sub-section |
| `POST` | `/updateSubSection` | Instructor | Update a sub-section |
| `POST` | `/deleteSubSection` | Instructor | Delete a sub-section |
| `POST` | `/updateCourseProgress` | Student | Mark a lecture as completed |
| `POST` | `/getProgressPercentage` | Student | Retrieve course completion percentage |
| `POST` | `/createCategory` | Admin | Create a course category |
| `PUT` | `/updateCategory` | Admin | Update a category |
| `DELETE` | `/deleteCategory` | Admin | Delete a category |
| `GET` | `/getAllCategories` | Public | Fetch all categories |
| `POST` | `/getCategoryPageDetails` | Public | Fetch category courses & recommendations |
| `POST` | `/createRating` | Student | Submit a course rating and review |
| `GET` | `/getAverageRating` | Public | Fetch average rating for a course |
| `GET` | `/getReviews` | Public | Fetch all platform reviews |

</details>

<details>
<summary><strong>Payment & Contact Routes</strong> (<code>/api/v1/payment</code> & <code>/api/v1/contact</code>)</summary>

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/payment/capturePayment` | Student | Create a Razorpay order for selected courses |
| `POST` | `/payment/verifyPayment` | Student | Verify Razorpay signature, record commission & enroll student |
| `POST` | `/payment/sendPaymentSuccessEmail` | Student | Dispatch payment confirmation email |
| `POST` | `/contact/createContactMessage` | Public | Submit a Contact Us inquiry |
| `POST` | `/contact/updateContactMessage` | Admin | Update inquiry resolution status |
| `GET` | `/contact/getAllContactMessages` | Admin | Fetch all Contact Us inquiries |
| `DELETE` | `/contact/deleteContactMessage` | Admin | Delete a Contact Us inquiry |

</details>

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
  Made with ❤️ by <a href="https://github.com/rishi191800"><strong>Rishikesh Kumar</strong></a><br />
  <sub>Foundations learned under <strong>Love Babbar (CodeHelp)</strong> · Admin Dashboard, Query System & Platform Enhancements built independently</sub>
</div>
