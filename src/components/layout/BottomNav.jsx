import { Link, useLocation } from "react-router-dom";
import { Home, ShoppingCart, User, List } from "lucide-react";
import { Button } from "@/components/ui/button";

const BottomNav = () => {
  const location = useLocation();
  
  const navItems = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Category",
      path: "/category",
      icon: List,
    },
    {
      name: "Cart",
      path: "/cart",
      icon: ShoppingCart,
    },
    {
      name: "Account",
      path: "/account",
      icon: User,
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 md:hidden">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const IconComponent = item.icon;
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex flex-col items-center justify-center w-full py-2 rounded-lg transition-colors ${
                isActive 
                  ? "text-primary" 
                  : "text-gray-500 hover:text-primary"
              }`}
            >
              <IconComponent 
                size={20} 
                className={isActive ? "text-primary" : "text-gray-500"} 
              />
              {/* <span 
                className={`text-xs mt-1 ${
                  isActive ? "text-primary font-medium" : "text-gray-500"
                }`}
              >
                {item.name}
              </span> */}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNav;