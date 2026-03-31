import { NavLink, Outlet } from "react-router-dom";

const menuList = [
  {
    name: "Dashboard",
    pathName: "/dashboard",
  },
  {
    name: "Users",
    pathName: "/users",
  },
  {
    name: "Products",
    pathName: "/products",
  },
];

const Layout = () => {
  return (
    <>
      <div className="flex p-10">
        <div className="sidemenu-scroll shadow shadow-blue-700/20">
          <div className="sidemenu-logo py-5 ps-6">
            <h5 className="mb-0 text-blue-800 text-2xl font-bold">
              User Managament
            </h5>
          </div>
          <ul className="sidemenu-nav">
            {menuList.map((menu, index) => (
              <li key={index} className="mx-6">
                <NavLink
                  to={menu.pathName}
                  className={({ isActive }) =>
                    `p-3 block rounded-xl ${
                      isActive ? "bg-blue-800 text-white" : "text-gray-600 hover:text-gray-800"
                    }`
                  }
                >
                  {menu.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="workspace-wrapper">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Layout;
