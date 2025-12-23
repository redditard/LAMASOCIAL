import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../../context/auth-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users, Store, PlayCircle, Clock, Calendar, Gamepad2, Image, MessageCircle, LayoutGrid } from "lucide-react";
import { getMediaUrl } from "@/lib/media";

const LeftBar = () => {
  const { currentUser } = useContext(AuthContext);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-[90px] h-[calc(100vh-110px)] overflow-y-auto rounded-3xl p-6 panel">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 rounded-2xl panel-soft p-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={getMediaUrl(currentUser.profilePic)} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name?.[0] || currentUser.username?.[0] || "?"}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">{currentUser.name}</p>
              <p className="text-xs text-muted">@{currentUser.username}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            {[{ icon: Users, label: "Friends", to: "/friends", color: "text-blue-400" }].map(
              ({ icon, label, color, to }) => {
                const IconComponent = icon;
                return (
                  <NavLink
                    key={label}
                    to={to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium transition hover:opacity-90 ${
                        isActive ? "panel-soft" : "text-muted"
                      }`
                    }
                  >
                    <IconComponent className={`h-5 w-5 ${color}`} />
                    <span>{label}</span>
                  </NavLink>
                );
              }
            )}
            {[
              { icon: LayoutGrid, label: "Collections" },
              { icon: Store, label: "Marketplace" },
              { icon: PlayCircle, label: "Clips" },
              { icon: Clock, label: "Memories" },
            ].map(({ icon, label }) => {
              const IconComponent = icon;
              return (
                <button
                  key={label}
                  className="flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-medium text-muted transition hover:opacity-80"
                >
                  <IconComponent className="h-5 w-5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-3 rounded-2xl panel-soft p-4">
            <p className="text-xs uppercase tracking-widest text-muted">Shortcuts</p>
            {[{
              icon: Calendar,
              label: "Events"
            }, {
              icon: Gamepad2,
              label: "Gaming"
            }, {
              icon: Image,
              label: "Gallery"
            }, {
              icon: MessageCircle,
              label: "Messages"
            }].map(({ icon, label }) => {
              const IconComponent = icon;
              return (
                <button
                  key={label}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm transition hover:opacity-80"
                >
                  <IconComponent className="h-4 w-4 text-muted" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default LeftBar;
