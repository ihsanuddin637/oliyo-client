import { useState } from "react";
import {
  GrAnnounce,
  GrDocumentText,
  GrLogout,
  GrOverview,
} from "react-icons/gr";
import { FcSettings } from "react-icons/fc";
import { AiOutlineBars } from "react-icons/ai";
import { BsGraphUp } from "react-icons/bs";
// import MenuItem from './Menu/MenuItem'

// import AdminMenu from './Menu/AdminMenu'
import { Link, Navigate, NavLink } from "react-router";
import { FaJediOrder, FaUser } from "react-icons/fa";
import {
  MdForum,
  MdManageAccounts,
  MdOutlineDiscount,
  MdOutlineDocumentScanner,
  MdOutlinePostAdd,
  MdPostAdd,
} from "react-icons/md";
import { GoReport } from "react-icons/go";
import { toast } from "react-toastify";
import useAuth from "../../../Hooks/useAuth";
import useRole from "../../../Hooks/useRole";
import Loading from "../../../Page/Loading/Loading";
const Sidebar = () => {
  const { logOut } = useAuth();
  const [isActive, setActive] = useState(false);
  const [role, isRoleLoading] = useRole();

  const handleSignOut = () => {
    logOut()
      .then(() => {
        Navigate("/");
        toast.warn("Sign Out Successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  // Sidebar Responsive Handler
  const handleToggle = () => {
    setActive(!isActive);
  };
  if (isRoleLoading) return <Loading></Loading>;
  return (
    <>
      {/* Small Screen Navbar */}
      <div className="bg-gray-100 text-gray-800 flex justify-between md:hidden">
        <div>
          <div className="block cursor-pointer p-4 font-bold">
            <Link to="/" className="flex items-center">
              <p>
                <MdForum className="w-10 h-10" />
              </p>
              <h2 className="font-bold text-2xl">Byte Forum</h2>
            </Link>
          </div>
        </div>

        <button
          onClick={handleToggle}
          className="mobile-menu-button p-4 focus:outline-none focus:bg-gray-200"
        >
          <AiOutlineBars className="h-5 w-5" />
        </button>
      </div>

      {/* Sidebar */}
      <div
        className={`z-10 md:fixed flex flex-col justify-between overflow-x-hidden bg-gray-100 w-64 space-y-6 px-2 py-4 absolute inset-y-0 left-0 transform ${
          isActive && "-translate-x-full"
        }  md:translate-x-0  transition duration-200 ease-in-out`}
      >
        <div>
          <div>
            <div className="w-full hidden md:flex px-4 py-2 shadow-lg rounded-lg justify-center items-center bg-lime-100 mx-auto">
              <Link to="/" className="flex items-center">
                <h2 className="font-bold text-2xl">Oliyo</h2>
              </Link>
            </div>
          </div>

          {/* Nav Items */}
          <div className="flex flex-col justify-between flex-1 mt-6">
            <nav>
              <ul>
                {role === "user" && (
                  <NavLink
                    className={({ isActive }) =>
                      `flex items-center px-4 py-2 my-1 transition-colors duration-300 transform  hover:bg-gray-300   hover:text-gray-700 ${
                        isActive
                          ? "bg-gray-300  text-gray-700"
                          : "text-gray-600"
                      }`
                    }
                    to="/dashboard/my-profile"
                  >
                    <li className="flex items-center gap-2">
                      <FaUser className="w-4 h-4" />
                      My Profile
                    </li>
                  </NavLink>
                )}

                {role === "user" && (
                  <NavLink
                    className={({ isActive }) =>
                      `flex items-center px-4 py-2 my-1 transition-colors duration-300 transform  hover:bg-gray-300   hover:text-gray-700 ${
                        isActive
                          ? "bg-gray-300  text-gray-700"
                          : "text-gray-600"
                      }`
                    }
                    to="/dashboard/my-profile"
                  >
                    <li className="flex items-center gap-2">
                      <FaUser className="w-4 h-4" />
                      My Profile
                    </li>
                  </NavLink>
                )}

                {role === "admin" && (
                  <NavLink
                    className={({ isActive }) =>
                      `flex items-center px-4 py-2 my-1 transition-colors duration-300 transform  hover:bg-gray-300   hover:text-gray-700 ${
                        isActive
                          ? "bg-gray-300  text-gray-700"
                          : "text-gray-600"
                      }`
                    }
                    to="/dashboard/overview"
                  >
                    <li className="flex items-center gap-2">
                      <GrOverview className="w-4 h-4" />
                      Overview
                    </li>
                  </NavLink>
                )}

                {role === "admin" && (
                  <NavLink
                    className={({ isActive }) =>
                      `flex items-center px-4 py-2 my-1 transition-colors duration-300 transform hover:bg-gray-300   hover:text-gray-700 ${
                        isActive
                          ? "bg-gray-300  text-gray-700"
                          : "text-gray-600"
                      }`
                    }
                    to="/dashboard/product-management"
                  >
                    <li className="flex items-center gap-2">
                      <MdOutlinePostAdd className="w-5 h-5" />
                      Product Management
                    </li>
                  </NavLink>
                )}
                {role === "admin" && (
                  <NavLink
                    className={({ isActive }) =>
                      `flex items-center px-4 py-2 my-1 transition-colors duration-300 transform  hover:bg-gray-300   hover:text-gray-700 ${
                        isActive
                          ? "bg-gray-300  text-gray-700"
                          : "text-gray-600"
                      }`
                    }
                    to="/dashboard/manage-order"
                  >
                    <li className="flex items-center gap-2">
                      <FaJediOrder className="w-5 h-5" />
                      Order Management
                    </li>
                  </NavLink>
                )}

                {role === "admin" && (
                  <NavLink
                    className={({ isActive }) =>
                      `flex items-center px-4 py-2 my-1 transition-colors duration-300 transform  hover:bg-gray-300   hover:text-gray-700 ${
                        isActive
                          ? "bg-gray-300  text-gray-700"
                          : "text-gray-600"
                      }`
                    }
                    to="/dashboard/manage-users"
                  >
                    <li className="flex items-center gap-2">
                      <MdManageAccounts className="w-5 h-5" />
                      Customer Management
                    </li>
                  </NavLink>
                )}
                {role === "admin" && (
                  <NavLink
                    className={({ isActive }) =>
                      `flex items-center px-4 py-2 my-1 transition-colors duration-300 transform  hover:bg-gray-300   hover:text-gray-700 ${
                        isActive
                          ? "bg-gray-300  text-gray-700"
                          : "text-gray-600"
                      }`
                    }
                    to="/dashboard/reported-comment"
                  >
                    <li className="flex items-center gap-2">
                      <MdOutlineDiscount className="w-4 h-4" />
                      Sales & Discounts
                    </li>
                  </NavLink>
                )}
              </ul>
            </nav>
          </div>
        </div>

        <div>
          <hr />

          {/* <MenuItem
            icon={FcSettings}
            label='Profile'
            address='/dashboard/profile'
          /> */}
          <button
            onClick={handleSignOut}
            className="flex w-full items-center px-4 py-2 mt-4 text-gray-600 hover:bg-gray-300   hover:text-gray-700 transition-colors duration-300 transform"
          >
            <GrLogout className="w-5 h-5" />

            <span className="mx-4 font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
