import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bell, LogOut, MessageSquare, Moon, Search, SunMedium, UserRound } from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../../context/auth-context";
import { ThemeContext } from "../../context/theme-context";
import { getMediaUrl } from "@/lib/media";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { currentUser, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const avatarSrc = getMediaUrl(currentUser?.profilePic);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Failed to logout", error);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-transparent backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-4 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 font-semibold text-white shadow-lg">
            LS
          </div>
          <div>
            <p className="text-lg font-semibold text-white">LamaSocial</p>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">beta</p>
          </div>
        </div>

        <div className="panel-soft hidden flex-1 items-center gap-2 rounded-full px-4 py-2 text-sm md:flex">
          <Search className="h-4 w-4" />
          <Input
            type="search"
            placeholder="Search creators, posts, or tags"
            className="border-0 bg-transparent p-0 text-sm focus-visible:ring-0 placeholder:text-muted"
            style={{ color: "var(--text-primary)" }}
          />
        </div>

        <div className="ml-auto flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="hover:bg-white/10"
          >
            {theme === "dark" ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button variant="ghost" size="icon" className="hover:bg-white/10">
            <MessageSquare className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hover:bg-white/10">
            <Bell className="h-5 w-5" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="panel-soft flex items-center gap-3 rounded-full px-3 py-1 transition hover:opacity-90"
              >
                <Avatar className="h-9 w-9">
                  <AvatarImage src={avatarSrc} />
                  <AvatarFallback>
                    {currentUser?.name?.[0] || currentUser?.username?.[0] || "?"}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden text-left leading-tight md:block">
                  <p className="text-sm font-semibold">
                    {currentUser?.name || "User"}
                  </p>
                  <p className="text-xs uppercase tracking-wide text-muted">
                    {currentUser?.city || "Online"}
                  </p>
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuLabel>
                Signed in as
                <br />
                <span className="font-semibold">@{currentUser?.username}</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => navigate(`/profile/${currentUser?.id}`)}
              >
                <UserRound className="h-4 w-4" /> View profile
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer text-red-400 focus:text-red-400"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4" /> Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
