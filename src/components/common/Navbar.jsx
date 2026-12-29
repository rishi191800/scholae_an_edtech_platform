import React, { useEffect, useState } from 'react'
import navbarlinks from '../../data/navbar-links';
import { Link, matchPath, NavLink, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ChevronDown, Cross, Menu, ShoppingCartIcon, X } from 'lucide-react';
import { ACCOUNT_TYPE } from '../../utils/constants';
import ProfileDropDown from '../core/auth/ProfileDropDown';
import { getAllCategories } from '../../services/operations/courseDetailsAPI';
import logo from "../../assets/logo/Scholae_logo.png";

// const categoriesData = [
//   {
//     title: "Python",
//     link: "/catalog/python",
//   },
//   {
//     title: "javascript",
//     link: "/catalog/javascript",
//   },
//   {
//     title: "web-development",
//     link: "/catalog/web-development",
//   },
//   {
//     title: "Android Development",
//     link: "/catalog/Android Development",
//   },
// ];

const Navbar = () => {

    // fetching auth token form auth slice
    const { token } = useSelector((state) => state.auth);
    // fetching user from profile slice
    const { user } = useSelector((state) => state.profile);
    const { totalItems } = useSelector((state) => state.cart);
    const [subLinks, setSubLinks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const fetchSubLinks = async () => {
        setLoading(true);
        try {
            const result = await getAllCategories();
            // console.log("categories",result);
            setSubLinks(result ? result : []);
        } catch {
            setSubLinks([]);
        }
        setLoading(false);
    }

    useEffect(() => {
        fetchSubLinks();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const location = useLocation();

    const matchRoute = (route) => {
        return matchPath({ path: route }, location.pathname);
    }



    return (
        <>
            {/* Menu button */}
            <div className={`md:hidden p-3 ${menuOpen ? "hidden" : "block"} flex items-center gap-3`}>
                <button onClick={() => setMenuOpen(true)} className="text-richblack-5 cursor-pointer">
                    <Menu size={20} />
                </button>
                <Link to={"/"} className="h-12 flex-1 flex items-center justify-center">
                    <img src={logo} alt="Scholae Logo" width={150} />
                </Link>
            </div>

            {/* Mobile sidebar */}
            <div className={`fixed top-0 left-0 z-50 h-screen w-[50vw] bg-richblack-900 flex flex-col shadow-lg transform transition-transform duration-500 ease-in-out ${menuOpen ? "translate-x-0" : "-translate-x-full"}`} >
                {/* Sidebar header */}
                <div className="flex items-start justify-between p-4">
                    <h2 className="text-richblack-5 text-lg">Menu</h2>

                    <button onClick={() => setMenuOpen(false)} className="text-richblack-5 cursor-pointer"><X size={20} /></button>
                </div>

                {/* Navbar links */}
                <ul className="flex flex-col gap-6 p-4">
                    {navbarlinks.map((link, index) => (
                        <li key={index}>
                            {link?.title === "Catalog" ? (
                                <div className="group relative flex items-center gap-2 cursor-pointer">
                                    <p className="text-richblack-5">
                                        {link.title}
                                    </p>

                                    <ChevronDown className="size-4 text-richblack-5" />

                                    {/* Catalog dropdown */}
                                    <div className="invisible absolute left-0 top-full z-[1000] mt-2 flex w-[200px] flex-col rounded-lg bg-richblack-5 p-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                                        {loading ? (
                                            <p className="spinner"></p>
                                        ) : subLinks.length ? (
                                            subLinks.filter((subLink) => subLink?.courses?.length > 0).map((subLink, i) => (
                                                <Link key={i} to={`/catalog/${subLink.name.replaceAll(" ", "-").toLowerCase()}`} onClick={() => setMenuOpen(false)} className="rounded-lg py-3 px-2 text-richblack-900 hover:bg-richblack-50">
                                                    {subLink.name}
                                                </Link>
                                            ))
                                        ) : (
                                            <p>No Courses Found</p>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <NavLink to={link?.path} onClick={() => setMenuOpen(false)}>
                                    <span className={`${matchRoute(link?.path) ? "text-yellow-25" : "text-richblack-25"}`}>{link?.title}</span>
                                </NavLink>
                            )}
                        </li>
                    ))}
                </ul>
                <div className="flex flex-col gap-y-4 p-4">
                    {/* if user is logged in and user is not an instructor */}
                    {
                        user && user?.accountType != ACCOUNT_TYPE.INSTRUCTOR && (
                            <Link to={"/dashboard/cart"} className='relative' onClick={() => setMenuOpen(false)}>
                                <ShoppingCartIcon className="text-2xl text-richblack-100" />
                                {
                                    totalItems > 0 && (<span className="absolute -bottom-2 -right-2 grid h-5 w-5 place-items-center overflow-hidden rounded-full bg-richblack-600 text-center text-xs font-bold text-yellow-100">{totalItems}</span>)
                                }
                            </Link>
                        )
                    }
                    {/* if user not logged in */}
                    {
                        token === null && (
                            <Link to={"/login"} onClick={() => setMenuOpen(false)}>
                                <button className="rounded-[8px] border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100 cursor-pointer">Log in</button>
                            </Link>
                        )
                    }
                    {/* if user is not logged in */}
                    {
                        token === null && (
                            <Link to={"/signup"} onClick={() => setMenuOpen(false)}>
                                <button className="rounded-[8px] border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100 cursor-pointer">Sign up</button>
                            </Link>
                        )
                    }
                    {/* if user is logged in */}
                    {
                        token !== null && <ProfileDropDown />
                    }
                </div>
            </div>

            {/* Background overlay */}
            {
                menuOpen ? (
                    <div onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-black/50" />
                ) : (
                    <div className='hidden md:flex h-14 items-center justify-center border-b-[1px] border-b-richblue-700'>
                        <div className='flex w-11/12 max-w-maxContent items-center justify-between'>
                            <div className='flex items-center justify-center gap-x-3'>
                                {/* adding navbar logo */}
                                <Link to={"/"} className='cursor-pointer'>
                                    <img src="./src/assets/Logo/Scholae_logo.png" alt="Scholae Logo" className="md: h-10 lg:h-15 w-auto object-contain" loading="lazy" />
                                </Link>

                                {/* if admin login then show admin sign */}
                                {
                                    user && user?.accountType === ACCOUNT_TYPE.ADMIN && (
                                        <span className='bg-yellow-50 px-2 py-1 rounded-xl font-bold text-xs'>ADMIN</span>
                                    )
                                }
                            </div>

                            {/* nav links */}
                            <nav>
                                <ul className='flex items-center justify-center md:gap-x-3 lg:gap-x-6 text-richblack-25 text-md'>
                                    {
                                        navbarlinks.map((link, index) => (
                                            <li key={index}>
                                                {
                                                    link?.title === "Catalog" ? (<div className='group relative flex items-center justify-center gap-1 cursor-pointer'>
                                                        <p>{link.title}</p>
                                                        <ChevronDown className='size-4' />
                                                        <div className="invisible absolute left-[50%] top-[50%] z-[1000] flex w-[200px] translate-x-[-50%] translate-y-[3em] flex-col rounded-lg bg-richblack-5 p-4 text-richblack-900 opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-[1.65em] group-hover:opacity-100 lg:w-[300px]">
                                                            <div className="absolute left-[50%] top-0 -z-10 h-6 w-6 translate-x-[80%] translate-y-[-40%] rotate-45 select-none rounded bg-richblack-5"></div>
                                                            {loading ? (
                                                                <p className="spinner"></p>
                                                            ) : subLinks.length ? (
                                                                <>
                                                                    {subLinks
                                                                        //   ?.filter(
                                                                        //     (subLink) => subLink?.courses?.length > 0
                                                                        //   )
                                                                        ?.map((subLink, i) => (
                                                                            <Link to={`/catalog/${subLink.name.replaceAll(" ", "-").toLowerCase()}`} className="rounded-lg bg-transparent py-4 pl-4 hover:bg-richblack-50" key={i}>
                                                                                <p>{subLink.name}</p>
                                                                            </Link>
                                                                        ))}
                                                                </>
                                                            ) : (
                                                                <p className="text-center">No Courses Found</p>
                                                            )}
                                                        </div>
                                                    </div>) : (
                                                        <NavLink to={link?.path}>
                                                            <span className={`${matchRoute(link?.path) ? "text-yellow-25" : "text-richblack-25"}`}>{link?.title}</span>
                                                        </NavLink>
                                                    )
                                                }
                                            </li>
                                        ))
                                    }
                                </ul>
                            </nav>


                            {/* login and signup button and dashboard button etc */}
                            <div className="hidden items-center gap-x-4 md:flex">
                                {/* if user is logged in and user is not an instructor */}
                                {
                                    user && user?.accountType != ACCOUNT_TYPE.INSTRUCTOR && (
                                        <Link to={"/dashboard/cart"} className='relative'>
                                            <ShoppingCartIcon className="text-2xl text-richblack-100" />
                                            {
                                                totalItems > 0 && (<span className="absolute -bottom-2 -right-2 grid h-5 w-5 place-items-center overflow-hidden rounded-full bg-richblack-600 text-center text-xs font-bold text-yellow-100">{totalItems}</span>)
                                            }
                                        </Link>
                                    )
                                }
                                {/* if user not logged in */}
                                {
                                    token === null && (
                                        <Link to={"/login"}>
                                            <button className="rounded-[8px] border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100 cursor-pointer">Log in</button>
                                        </Link>
                                    )
                                }
                                {/* if user is not logged in */}
                                {
                                    token === null && (
                                        <Link to={"/signup"}>
                                            <button className="rounded-[8px] border border-richblack-700 bg-richblack-800 px-[12px] py-[8px] text-richblack-100 cursor-pointer">Sign up</button>
                                        </Link>
                                    )
                                }
                                {/* if user is logged in */}
                                {
                                    token !== null && <ProfileDropDown />
                                }
                            </div>
                        </div>
                    </div>
                )
            }
        </>
    )
}

export default Navbar;
