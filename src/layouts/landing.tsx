import BadgeWrapper from "@/components/badge/badge-wrapper";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/features/auth/hooks/useAuthStore";
import { useCartCount } from "@/features/cart/hooks/useCartCount";
import ThemeToggleButton from "@/features/theme/components/theme-toggle";
import clsx from "clsx";
import { ShoppingCart } from "lucide-react";
import React from "react";
import { Link, Outlet } from "react-router-dom";

const LandingLayouts: React.FC = () => {
  const { users, clearUsers } = useAuthStore();
  const cartData = useCartCount();
  const data = users.token ? cartData.data : { count: 0 };

  return (
    <div className="text-support-100">
      <div className="sticky top-0 bg-background border-b-2 border-border p-4 flex justify-center items-center duration-300 transition-all z-50">
        <div className="flex justify-between items-center md:w-3/4 w-full gap-4">
          <Link to={"/"}>
            <h1 className="font-semibold text-xl">Online.Store</h1>
          </Link>

          <div className="flex gap-4 items-center">
            <div className={clsx(users.token ? "" : "hidden")}>
              <BadgeWrapper count={data?.count}>
                <Link to="/cart" className="btn-icon-outline">
                  {/* <Icon path={mdiCartOutline} size={1} /> */}
                  <Button variant={"outline"} size={"icon"}>
                    <ShoppingCart />
                  </Button>
                </Link>
              </BadgeWrapper>
            </div>
            <ThemeToggleButton />

            {users?.token ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex flex-row items-center gap-2">
                  <Avatar>
                    <AvatarFallback>
                      {users.name ? users.name[0] : "U"}
                    </AvatarFallback>
                  </Avatar>
                  {users.name}
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={clearUsers}>
                    Log Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to={"/login"}>
                <Button>Login</Button>
              </Link>
            )}
          </div>
        </div>
      </div>
      <div>
        <Outlet />
      </div>
    </div>
  );
};

export default LandingLayouts;
