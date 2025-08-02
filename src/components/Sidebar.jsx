import React, { useState } from 'react';
import {
  FaTachometerAlt,
  FaShoppingCart,
  FaUsers,
  FaUser,
  FaBox,
  FaFolder,
  FaThLarge,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';

const Sidebar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  const SidebarItem = ({ icon: Icon, label, menuKey }) => (
    <li className="text-xl">
      <div
        onClick={() => toggleDropdown(menuKey)}
        className="flex items-center justify-between py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer hover:bg-blue-600 hover:text-white"
      >
        <div className="flex items-center space-x-4">
          <Icon />
          <span className="hidden md:inline">{label}</span>
        </div>
        <span className="hidden md:inline">
          {openDropdown === menuKey ? <FaChevronUp /> : <FaChevronDown />}
        </span>
      </div>

      {openDropdown === menuKey && (
        <ul className="ml-10 mt-1 text-sm space-y-1 transition-all duration-300">
          <li className="hover:text-blue-600 cursor-pointer">➤ Add {label}</li>
          <li className="hover:text-blue-600 cursor-pointer">➤ View {label}</li>
          <li className="hover:text-blue-600 cursor-pointer">➤ Update {label}</li>
        </ul>
      )}
    </li>
  );

  return (
    <div className="bg-gray-100 text-gray-900 h-screen px-4 fixed w-16 md:w-64 border-r border-gray-300 dark:border-gray-600 dark:bg-gray-900 dark:text-white overflow-y-auto">
      <h1 className='text-2xl font-bold hidden md:block mt-4 text-center italic'>CWY Shop</h1>
      <ul className='flex flex-col mt-5 space-y-2'>
        <SidebarItem icon={FaTachometerAlt} label="Dashboard" menuKey="dashboard" />
        <SidebarItem icon={FaShoppingCart} label="Orders" menuKey="orders" />
        <SidebarItem icon={FaUsers} label="Customers" menuKey="customers" />
        <SidebarItem icon={FaUser} label="Users" menuKey="users" />
        <SidebarItem icon={FaBox} label="Products" menuKey="products" />
        <SidebarItem icon={FaFolder} label="Category" menuKey="category" />
        <SidebarItem icon={FaThLarge} label="Coupons" menuKey="coupons" />
      </ul>
    </div>
  );
};

export default Sidebar;
