// import React from "react";
// import { Link, useLocation } from "react-router-dom";
// import { clsx } from "clsx";

// interface SidebarItem {
//   name: string;
//   href: string;
//   icon: React.ComponentType<{ className?: string }>;
//   children?: SidebarItem[];
// }

// interface SidebarProps {
//   items: SidebarItem[];
//   isOpen: boolean;
//   onClose: () => void;
// }

// export const Sidebar: React.FC<SidebarProps> = ({ items, isOpen, onClose }) => {
//   const location = useLocation();

//   const isActive = (href: string) => location.pathname === href;

//   return (
//     <>
//       {/* Mobile overlay */}
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//           onClick={onClose}
//         />
//       )}

//       {/* Sidebar */}
//       <div
//         className={clsx(
//           "fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
//           isOpen ? "translate-x-0" : "-translate-x-full"
//         )}
//       >
//         <div className="flex flex-col h-full">
//           <div className="flex-1 overflow-y-auto py-4">
//             <nav className="space-y-1 px-3">
//               {items.map((item) => (
//                 <div key={item.name}>
//                   <Link
//                     to={item.href}
//                     onClick={onClose}
//                     className={clsx(
//                       "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
//                       isActive(item.href)
//                         ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
//                         : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
//                     )}
//                     title={`Accéder à ${item.name}`}
//                   >
//                     <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
//                     {item.name}
//                   </Link>

//                   {item.children && (
//                     <div className="ml-8 space-y-1 mt-1">
//                       {item.children.map((child) => (
//                         <Link
//                           key={child.name}
//                           to={child.href}
//                           onClick={onClose}
//                           className={clsx(
//                             "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
//                             isActive(child.href)
//                               ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
//                               : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
//                           )}
//                           title={`Accéder à ${child.name}`}
//                         >
//                           <child.icon className="mr-3 h-4 w-4 flex-shrink-0" />
//                           {child.name}
//                         </Link>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </nav>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { clsx } from "clsx";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: SidebarItem[];
}

interface SidebarProps {
  items: SidebarItem[];
  isOpen: boolean;
  onClose: () => void;
  collapsed?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items,
  isOpen,
  onClose,
  collapsed = false,
}) => {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const isActive = (href: string) => location.pathname === href;

  const isParentActive = (item: SidebarItem) => {
    if (isActive(item.href)) return true;
    return item.children?.some((child) => isActive(child.href)) || false;
  };

  const toggleExpanded = (itemName: string) => {
    setExpandedItems((prev) =>
      prev.includes(itemName)
        ? prev.filter((name) => name !== itemName)
        : [...prev, itemName]
    );
  };

  const isExpanded = (itemName: string) => expandedItems.includes(itemName);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={clsx(
          "fixed inset-y-0 left-0 z-50 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          collapsed ? "lg:w-16" : "w-64"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="space-y-1 px-3">
              {items.map((item) => {
                const hasChildren = item.children && item.children.length > 0;
                const isItemExpanded = isExpanded(item.name);
                const parentActive = isParentActive(item);

                return (
                  <div key={item.name}>
                    {hasChildren && !collapsed ? (
                      // Item avec enfants (mode normal)
                      <button
                        onClick={() => toggleExpanded(item.name)}
                        className={clsx(
                          "group flex items-center justify-between w-full px-3 py-2 text-sm font-medium rounded-md transition-colors",
                          parentActive
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                            : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                        )}
                        title={`Accéder à ${item.name}`}
                      >
                        <div className="flex items-center">
                          <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                          <span>{item.name}</span>
                        </div>
                        {isItemExpanded ? (
                          <ChevronUpIcon className="h-4 w-4" />
                        ) : (
                          <ChevronDownIcon className="h-4 w-4" />
                        )}
                      </button>
                    ) : (
                      // Item sans enfants ou mode collapsed
                      <Link
                        to={item.href}
                        onClick={onClose}
                        className={clsx(
                          "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                          collapsed ? "justify-center" : "",
                          isActive(item.href) || parentActive
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                            : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                        )}
                        title={`Accéder à ${item.name}`}
                      >
                        <item.icon
                          className={clsx(
                            "h-5 w-5 flex-shrink-0",
                            collapsed ? "" : "mr-3"
                          )}
                        />
                        {!collapsed && <span>{item.name}</span>}
                      </Link>
                    )}

                    {/* Sous-menu (uniquement si expanded et non collapsed) */}
                    {hasChildren && isItemExpanded && !collapsed && (
                      <div className="ml-8 space-y-1 mt-1">
                        {item.children!.map((child) => (
                          <Link
                            key={child.name}
                            to={child.href}
                            onClick={onClose}
                            className={clsx(
                              "group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                              isActive(child.href)
                                ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                                : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                            )}
                            title={`Accéder à ${child.name}`}
                          >
                            <child.icon className="mr-3 h-4 w-4 flex-shrink-0" />
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};
