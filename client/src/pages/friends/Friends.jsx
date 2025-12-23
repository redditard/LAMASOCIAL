import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { makeRequest } from "../../axios";
import { getMediaUrl } from "@/lib/media";

const Friends = () => {
  const { data: people = [], isLoading } = useQuery({
    queryKey: ["friends-page"],
    queryFn: () => makeRequest.get("/users/suggestions?limit=12").then((res) => res.data),
  });

  return (
    <section className="space-y-6">
      <div className="panel rounded-3xl p-6">
        <p className="text-xs uppercase tracking-[0.4em] text-muted">Community</p>
        <h1 className="mt-2 text-2xl font-semibold">Friends & Collaborators</h1>
        <p className="text-sm text-muted">
          Curated creators and friends who vibe with your energy. Follow, DM, or create shared boards with them.
        </p>
      </div>

      <div className="panel rounded-3xl p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">People you may know</h2>
          <span className="text-xs text-muted">Auto-refreshed suggestions</span>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="panel-soft h-40 rounded-2xl" />
              ))
            : people.map((person) => (
                <div key={person.id} className="panel-soft flex flex-col gap-4 rounded-2xl p-4">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={getMediaUrl(person.profilePic)} />
                      <AvatarFallback>{person.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{person.name}</p>
                      <p className="text-sm text-muted">@{person.username}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white" size="sm">
                      Follow
                    </Button>
                    <Button
                      variant="ghost"
                      className="flex-1 border border-white/10 bg-transparent text-sm"
                      size="sm"
                      style={{ borderColor: "var(--panel-border)" }}
                    >
                      Message
                    </Button>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
};

export default Friends;
