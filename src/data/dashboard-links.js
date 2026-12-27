import { ACCOUNT_TYPE } from "../utils/constants"

export const sidebarLinks = [
  {
    id: 1,
    name: "My Profile",
    path: "/dashboard/my-profile",
    icon: "VscAccount",
  },
  {
    id: 2,
    name: "Dashboard",
    path: "/dashboard/instructor",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "VscDashboard",
  },
  {
    id: 3,
    name: "Admin Panel",
    path: "/panel/admin/dashboard",
    type: ACCOUNT_TYPE.ADMIN,
    icon: "VscTools" 
  },
  {
    id: 4,
    name: "My Courses",
    path: "/dashboard/my-courses",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "VscVm",
  },
  {
    id: 5,
    name: "Add Course",
    path: "/dashboard/add-course",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "VscAdd",
  },
  {
    id: 6,
    name: "Enrolled Courses",
    path: "/dashboard/enrolled-courses",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "VscMortarBoard",
  },
  {
    id: 7,
    name: "Cart",
    path: "/dashboard/cart",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "VscArchive",
  },
  {
    id: 8,
    name: "Raise Your Ticket",
    path: "/dashboard/raised-your-ticket",
    type: ACCOUNT_TYPE.STUDENT,
    icon: "VscAskCompact"
  },
  {
    id: 9,
    name: "Raise Your Ticket",
    path: "/dashboard/raised-your-ticket",
    type: ACCOUNT_TYPE.INSTRUCTOR,
    icon: "VscAskCompact"
  }

]
