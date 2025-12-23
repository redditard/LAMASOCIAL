import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/auth-context";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { getMediaUrl } from "@/lib/media";

const RightBar = () => {
  const { currentUser } = useContext(AuthContext);
  const queryClient = useQueryClient();
  const [dismissedIds, setDismissedIds] = useState([]);

  const { data: suggestions = [], isLoading: suggestionsLoading } = useQuery({
    queryKey: ["suggestions"],
    queryFn: () => makeRequest.get("/users/suggestions").then((res) => res.data),
  });

  const followMutation = useMutation({
    mutationFn: (userId) => makeRequest.post("/relationships", { userId }),
    onSuccess: (_data, userId) => {
      queryClient.setQueryData(["suggestions"], (old) =>
        old?.filter((user) => user.id !== userId) ?? []
      );
      setDismissedIds((prev) => prev.filter((id) => id !== userId));
      queryClient.invalidateQueries(["online-friends"]);
    },
  });

  const dismissSuggestion = (userId) => {
    setDismissedIds((prev) => [...prev, userId]);
  };

  const { data: onlineFriends = [], isLoading: onlineLoading } = useQuery({
    queryKey: ["online-friends"],
    queryFn: () => makeRequest.get("/relationships/following").then((res) => res.data),
  });

  const visibleSuggestions = suggestions.filter(
    (user) => !dismissedIds.includes(user.id)
  );

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-[90px] h-[calc(100vh-110px)] overflow-y-auto rounded-3xl panel p-6">
        <div className="space-y-6">
          <div className="panel-soft rounded-3xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.3em] text-muted">
                Suggestions
              </span>
              <div className="text-[10px] text-muted">live sync</div>
            </div>
            <div className="mt-4 space-y-4">
          {suggestionsLoading ? (
            <p className="text-sm text-muted mt-2">Loading suggestions...</p>
          ) : visibleSuggestions.length ? (
            visibleSuggestions.map((user) => (
              <div className="flex items-center justify-between rounded-2xl panel p-3" key={user.id}>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={getMediaUrl(user.profilePic)} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-semibold text-sm">{user.name}</span>
                    <span className="text-xs text-muted">@{user.username}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="bg-gradient-to-r from-indigo-500 to-purple-500 h-8 border-0 text-white" onClick={() => followMutation.mutate(user.id)}>
                    Follow
                  </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-8 border bg-transparent px-3 text-muted"
                      style={{ borderColor: "var(--panel-border)" }}
                      onClick={() => dismissSuggestion(user.id)}
                    >
                      Dismiss
                    </Button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted mt-2">You're all caught up!</p>
          )}
            </div>
        </div>

        <div className="panel-soft rounded-3xl p-5">
          <span className="text-xs uppercase tracking-[0.3em] text-muted">Latest Sync</span>
          <div className="flex items-center justify-between my-4">
            <div className="flex items-center gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src={getMediaUrl(currentUser.profilePic)} />
                <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
              </Avatar>
              <p className="text-sm text-muted">
                <span className="font-semibold text-[color:var(--text-primary)]">{currentUser.name}</span> changed their cover picture
              </p>
            </div>
            <span className="text-xs text-muted">Just now</span>
          </div>
          <div className="flex items-center justify-between my-4">
            <div className="flex items-center gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage src={getMediaUrl(currentUser.profilePic)} />
                <AvatarFallback>{currentUser.name[0]}</AvatarFallback>
              </Avatar>
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-black">{currentUser.name}</span> liked a post
              </p>
            </div>
            <span className="text-xs text-gray-400">1 min ago</span>
          </div>
        </div>

        <div className="panel-soft rounded-3xl p-5">
          <span className="text-xs uppercase tracking-[0.3em] text-muted">Online Friends</span>
          {onlineLoading ? (
            <p className="text-sm text-muted mt-4">Loading...</p>
          ) : onlineFriends.length ? (
            onlineFriends.map((friend) => (
              <div className="flex items-center gap-3 my-4 relative" key={friend.id}>
                <div className="relative">
                  <Avatar>
                    <AvatarImage src={getMediaUrl(friend.profilePic)} />
                    <AvatarFallback>{friend.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="w-3 h-3 bg-green-500 rounded-full absolute top-0 right-0 border-2 border-white"></div>
                </div>
                <span className="font-semibold text-sm">{friend.name}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted mt-4">No friends online.</p>
          )}
        </div>
      </div>
      </div>
    </aside>
  );
};

export default RightBar;
