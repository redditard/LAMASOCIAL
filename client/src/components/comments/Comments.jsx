import { useContext, useState } from "react";
import { AuthContext } from "../../context/auth-context";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import moment from "moment";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getMediaUrl } from "@/lib/media";

const Comments = ({ postId }) => {
  const [desc, setDesc] = useState("");
  const { currentUser } = useContext(AuthContext);

  const { isLoading, data } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () =>
      makeRequest.get("/comments?postId=" + postId).then((res) => {
        return res.data;
      }),
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newComment) => {
      return makeRequest.post("/comments", newComment);
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries(["comments", postId]);
    },
  });

  const handleClick = async (e) => {
    e.preventDefault();
    mutation.mutate({ desc, postId });
    setDesc("");
  };

  return (
    <div className="panel-soft mt-4 rounded-3xl p-5">
      <div className="mb-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-transparent p-3">
        <Avatar className="w-10 h-10">
          <AvatarImage src={getMediaUrl(currentUser.profilePic)} alt={currentUser.name} />
          <AvatarFallback>{currentUser.name?.[0] || currentUser.username?.[0] || "?"}</AvatarFallback>
        </Avatar>
        <Input
          type="text"
          placeholder="Write a thoughtful response"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className="flex-1 border-0 bg-transparent text-[color:var(--text-primary)] placeholder:text-muted"
        />
        <Button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white" onClick={handleClick}>
          Send
        </Button>
      </div>
      {isLoading ? (
        <p className="text-sm text-muted">Loading comments...</p>
      ) : (
        data.map((comment) => (
          <div className="flex items-start gap-3 rounded-2xl p-3 hover:opacity-90" key={comment.id}>
            <Avatar className="w-10 h-10 border border-white/20">
              <AvatarImage src={getMediaUrl(comment.user.profilePic)} alt={comment.user.name} />
              <AvatarFallback>{comment.user.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">{comment.user.name}</span>
                <span className="text-xs text-muted">{moment(comment.createdAt).fromNow()}</span>
              </div>
              <p className="text-sm text-muted">{comment.desc}</p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Comments;
