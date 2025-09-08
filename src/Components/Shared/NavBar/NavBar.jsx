import React from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";
import { FcSportsMode } from "react-icons/fc";
import {
  ChevronRight,
  Ellipsis,
  Heart,
  Menu,
  Search,
  ShoppingCart,
  User,
} from "lucide-react";
import useAuth from "../../../Hooks/useAuth";
import useRole from "../../../Hooks/useRole";
import Loading from "./../../../Page/Loading/Loading";
import { useCart } from "../../../Hooks/useCart";

// import { AuthContext } from "../../Context/AuthContext";

const NavBar = () => {
  const { user, logOut } = useAuth();
  const [role, isRoleLoading] = useRole();
  const { cart, removeFromCart } = useCart();
  // const [search, setSearch] = useState(false);
  console.log(user);
  const navigate = useNavigate();
  const handleSignOut = () => {
    logOut()
      .then(() => {
        navigate("/");
        toast.warn("Sign Out Successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const links = (
    <>
      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#129ee7]" : ""
        }
        to={`/Women`} // 👈 real value, not :mainCategory
      >
        <li>Women</li>
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#129ee7]" : ""
        }
        to={`/Men`}
      >
        <li>Men</li>
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#129ee7]" : ""
        }
        to={`/Kids`}
      >
        <li>Kids</li>
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "border-b-2 font-extrabold text-[#129ee7]" : ""
        }
        to={`/Puja`}
      >
        <li>Puja 25</li>
      </NavLink>
    </>
  );
  if (isRoleLoading) <Loading />;

  // const handleSearch = () => {
  //   setSearch(true);
  // };

  return (
    <div className="z-50">
      <div className="bg-[#362f2f] flex items-center justify-center h-7 py-4">
        <h2 className="flex font-normal text-sm text-white items-center">
          Get early access on launches and offers.{" "}
          <span className="underline flex items-center">
            Sign Up For Texts <ChevronRight />
          </span>
        </h2>
      </div>

      <div className="navbar h-8 bg-base-100 shadow-sm border-b-1 border-b-[#DDDBDC]">
        <div className="drawer">
          <input id="my-drawer-3" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content flex flex-col">
            {/* Navbar */}
            <div className="navbar w-full flex items-center justify-between">
              <div className="flex text-2xl text-[#1E1E1E] font-bold uppercase">
                <Link to="/">Oliyo</Link>
              </div>
              <div className="flex-none lg:hidden">
                <label
                  htmlFor="my-drawer-3"
                  aria-label="open sidebar"
                  className="btn btn-square btn-ghost"
                >
                  <span className="lg:hidden flex cursor-pointer">
                    {" "}
                    <Menu></Menu>
                  </span>
                </label>
              </div>
              <div className="hidden flex-none lg:block">
                <ul className="menu-horizontal flex gap-4 text-sm uppercase">
                  {links}
                </ul>
              </div>
              <div className="flex">
                <div className="flex items-center gap-4">
                  {/* <p onClick={() => handleSearch(!search)}>
                    {search ? (
                      <label className="input">
                        <svg
                          className="h-[1em] opacity-50"
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                        >
                          <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                          >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                          </g>
                        </svg>
                        <input type="search" required placeholder="Search" />
                      </label>
                    ) : (
                      <Search />
                    )}
                  </p> */}
                  <div>
                    {user ? (
                      <div className="dropdown dropdown-hover">
                        <div tabIndex={0}>
                          <User />
                        </div>
                        <ul
                          tabIndex={0}
                          className="dropdown-content menu bg-base-100 -ml-10 rounded-box z-1 w-40 p-2 shadow-sm"
                        >
                          <li>
                            {role == "user" ? (
                              <Link to="/dashboard/my-profile">My Profile</Link>
                            ) : (
                              <Link to="/dashboard/overview">
                                Admin Dashboard
                              </Link>
                            )}
                          </li>
                          <li>
                            <a onClick={handleSignOut}>Sign Out</a>
                          </li>
                        </ul>
                      </div>
                    ) : (
                      <Link to="/auth/sign-In" className="cursor-pointer">
                        <User />
                      </Link>
                    )}
                  </div>
                  <p>
                    <Heart />
                  </p>
                  <div>
                    <div className="drawer drawer-end">
                      <input
                        id="my-drawer-4"
                        type="checkbox"
                        className="drawer-toggle"
                      />
                      <div className="drawer-content">
                        {/* Page content here */}
                        <label htmlFor="my-drawer-4">
                          <ShoppingCart />
                        </label>
                      </div>
                      <div className="drawer-side">
                        <label
                          htmlFor="my-drawer-4"
                          aria-label="close sidebar"
                          className="drawer-overlay"
                        ></label>
                        <ul className="menu bg-base-200 text-base-content min-h-full w-[350px] p-4">
                          {/* Sidebar content here */}
                          <h1>Shopping Cart</h1>
                          {cart.items.length === 0 && <p>No items yet.</p>}
                          <ul>
                            {cart.items.map((item) => (
                              <li className="flex" key={item.id}>
                                <img
                                  className="w-20 h-24"
                                  src={item.image}
                                  alt=""
                                />
                                {item.title} - {item.qty} {item.price}
                                <button>Proceed To Pay</button>
                                <button onClick={() => removeFromCart(item.id)}>
                                  Remove
                                </button>
                              </li>
                            ))}
                          </ul>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <p>
                    <Ellipsis />
                  </p>
                </div>
              </div>
            </div>
            {/* Page content here */}
          </div>
          <div className="drawer-side z-50">
            <label
              htmlFor="my-drawer-3"
              aria-label="close sidebar"
              className="drawer-overlay"
            ></label>
            <ul className="menu btn bg-base-200 min-h-full w-60 p-4">
              {links}
              <div>
                <button className="btn btn-neutral w-full">Hire me</button>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
