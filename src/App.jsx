import { Route, Routes, useNavigate } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Navbar from './components/common/Navbar'
import OpenRoute from './components/core/auth/OpenRoute';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import UpdatePassword from './pages/UpdatePassword';
import VerifyEmail from './pages/VerifyEmail';
import About from './pages/About';
import MyProfile from './components/core/dashboard/MyProfile';
import PrivateRoute from './components/core/auth/PrivateRoute';
import Dashboard from './pages/Dashboard';
import Settings from './components/core/dashboard/settings';
import { ACCOUNT_TYPE } from './utils/constants';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getMaintenanceStatus, getUserDetails } from './services/operations/profileAPI';
import ViewCourse from './pages/ViewCourse';
import AddCourse from './components/core/dashboard/instructorCourses/AddCourse'
import MyCourses from './components/core/dashboard/MyCourses';
import EnrolledCourses from './components/core/dashboard/EnrolledCourses';
import Cart from './components/core/dashboard/cart';
import EditCourse from './components/core/dashboard/EditCourse';
import Catalog from './pages/Catalog';
import CourseDetails from './pages/CourseDetails';
import VideoDetails from './components/core/viewCourse/VideoDetails'
import Instructor from './components/core/dashboard/instructorDashboard/Instructor';
import AdminPanel from './pages/AdminPanel';
import AdminDashboard from './components/core/adminDashboard/AdminDashboard';
import ManageCategories from './components/core/adminDashboard/ManageCategories';
import ManageUsers from './components/core/adminDashboard/ManageUsers';
import Payments from './components/core/adminDashboard/Payments';
import SupportAndQueries from './components/core/adminDashboard/SupportAndQueries';
import ManageCourses from './components/core/adminDashboard/ManageCourses';
import AdminSettings from './components/core/adminDashboard/AdminSettings';
import RaisedYourTicket from './pages/RaisedYourTicket';
import MaintenanceMode from './pages/MaintenanceMode';
import Contact from './pages/Contact';
import Reach from './components/core/adminDashboard/Reach';
import Courses from './pages/Courses';

function App() {

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.profile);
  const { adminData } = useSelector((state) => state.admin);

  useEffect(() => {
    if (localStorage.getItem("token")) {
      const token = JSON.parse(localStorage.getItem("token"))
      dispatch(getUserDetails(token, navigate))
    }
    getMaintenanceStatus(dispatch);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const isMaintenanceActive =
    Boolean(adminData?.maintenanceMode) && user?.accountType !== ACCOUNT_TYPE.ADMIN;

  return (
    <div className="flex min-h-screen w-screen flex-col bg-richblack-900 font-inter">
      {isMaintenanceActive ? (
        <Routes>
          <Route path="*" element={<MaintenanceMode />} />
        </Routes>
      ) : (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            {/* <Route path="/contact" element={<Contact />} /> */}
            <Route path="course/:courseId" element={<CourseDetails />} />
            <Route path="catalog/:catalogName" element={<Catalog />} />

            {/* Open Route - for Only Non Logged in User */}

            <Route path="login" element={<OpenRoute><Login /></OpenRoute>} />
            <Route path="forgot-password" element={<OpenRoute><ForgotPassword /></OpenRoute>} />
            <Route path="update-password/:id" element={<OpenRoute><UpdatePassword /></OpenRoute>} />
            <Route path="signup" element={<OpenRoute><Signup /></OpenRoute>} />
            <Route path="contact" element={<OpenRoute><Contact /></OpenRoute>} />
            <Route path="verify-email" element={<OpenRoute><VerifyEmail /></OpenRoute>} />
            <Route path="courses" element={<OpenRoute><Courses /></OpenRoute>} />

            {/* Private Route - for Only Logged in User */}

            <Route element={<PrivateRoute><Dashboard /></PrivateRoute>}
            >
              {/* Route for all users */}
              <Route path="dashboard/my-profile" element={<MyProfile />} />
              <Route path="dashboard/settings" element={<Settings />} />
              {/* Route only for Instructors */}
              {user?.accountType === ACCOUNT_TYPE.INSTRUCTOR && (
                <>
                  <Route path="dashboard/instructor" element={<Instructor />} />
                  <Route path="dashboard/my-courses" element={<MyCourses />} />
                  <Route path="dashboard/add-course" element={<AddCourse />} />
                  <Route path="dashboard/edit-course/:courseId" element={<EditCourse />} />
                  <Route path="dashboard/raised-your-ticket" element={<RaisedYourTicket />} />
                </>
              )}
              {/* Route only for Students */}
              {user?.accountType === ACCOUNT_TYPE.STUDENT && (
                <>
                  <Route path="dashboard/enrolled-courses" element={<EnrolledCourses />} />
                  <Route path="/dashboard/cart" element={<Cart />} />
                  <Route path="dashboard/raised-your-ticket" element={<RaisedYourTicket />} />
                </>
              )}
              <Route path="dashboard/settings" element={<Settings />} />
            </Route>

            {/* For the watching course lectures */}
            <Route element={<PrivateRoute><ViewCourse /></PrivateRoute>}>
              {user?.accountType === ACCOUNT_TYPE.STUDENT && (
                <>
                  <Route path="view-course/:courseId/section/:sectionId/sub-section/:subSectionId" element={<VideoDetails />} />
                </>
              )}
            </Route>


            {/* Admin Route */}
            <Route element={<PrivateRoute><AdminPanel /></PrivateRoute>}>
              <Route path='/panel/admin/dashboard' element={<AdminDashboard />} />
              {
                user?.accountType === ACCOUNT_TYPE.ADMIN && (
                  <>
                    <Route path='/panel/admin/manageCategories' element={<ManageCategories />} />
                    <Route path='/panel/admin/manageCourses' element={<ManageCourses />} />
                    <Route path='/panel/admin/manageUsers' element={<ManageUsers />} />
                    <Route path='/panel/admin/payments' element={<Payments />} />
                    <Route path='/panel/admin/support-and-queries' element={<SupportAndQueries />} />
                    <Route path='/panel/admin/settings' element={<AdminSettings />} />
                    <Route path='/panel/admin/reach' element={<Reach />} />
                  </>
                )
              }
            </Route>


            {/* 404 Page */}
            <Route path="*" element={<Error />} />
          </Routes>
        </>
      )}
    </div >
  )
}

export default App
