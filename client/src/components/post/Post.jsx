import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Heart, MessageSquare, Share2, Trash2, Flag } from "lucide-react";
import moment from "moment";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/auth-context";
import Comments from "../comments/Comments";
import { getMediaUrl } from "@/lib/media";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const Post = ({ post }) => {
  const [commentOpen, setCommentOpen] = useState(false);
  const { currentUser } = useContext(AuthContext);
  const author = post.user || {
    name: post.name,
    profilePic: post.profilePic,
    userId: post.userId,
  };
  const authorId = author?.id ?? author?.userId ?? post.userId;

  const { isLoading: likesLoading, data } = useQuery({
    queryKey: ["likes", post.id],
    queryFn: () =>
      makeRequest.get("/likes?postId=" + post.id).then((res) => {
        return res.data;
      }),
  });

  const queryClient = useQueryClient();

  const likeMutation = useMutation({
    mutationFn: (liked) => {
      if (liked) return makeRequest.delete("/likes?postId=" + post.id);
      return makeRequest.post("/likes", { postId: post.id });
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries(["likes", post.id]);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => makeRequest.delete(`/posts/${post.id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const likes = data ?? [];
  const handleLike = () => {
    likeMutation.mutate(likes.includes(currentUser.id));
  };

  const handleDelete = () => {
    if (!window.confirm("Delete this post?")) return;
    deleteMutation.mutate();
  };

  const isAuthor = currentUser?.id === authorId;

  return (
    <Card className="panel rounded-3xl">
      <CardHeader className="flex flex-row items-start justify-between gap-4 border-b p-5" style={{ borderColor: "var(--panel-border)" }}>
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12 border border-white/20">
            <AvatarImage src={getMediaUrl(author?.profilePic)} alt={author?.name} />
            <AvatarFallback>{author?.name?.[0] || "?"}</AvatarFallback>
          </Avatar>
          <div>
            <Link to={`/profile/${authorId}`} className="text-base font-semibold">
              {author?.name}
            </Link>
            <p className="text-xs uppercase tracking-[0.3em] text-muted">
              {moment(post.createdAt).fromNow()}
            </p>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted hover:text-[color:var(--text-primary)]">
              <MoreHorizontal className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {isAuthor ? (
              <DropdownMenuItem
                className="cursor-pointer text-red-500 focus:text-red-500"
                disabled={deleteMutation.isPending}
                onClick={handleDelete}
              >
                <Trash2 className="h-4 w-4" />
                {deleteMutation.isPending ? "Deleting..." : "Delete post"}
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem className="cursor-pointer">
                <Flag className="h-4 w-4" />
                Report post
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem disabled>Share link</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="space-y-4 p-5">
        {post.desc && <p className="text-muted">{post.desc}</p>}
        {post.img && (
          <div className="relative overflow-hidden rounded-3xl border border-white/10">
            <img
              src={getMediaUrl(post.img)}
              alt=""
              className="w-full h-auto object-cover"
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex items-center justify-between border-t p-5 text-sm" style={{ borderColor: "var(--panel-border)" }}>
        <Button
          variant="ghost"
          className="flex flex-1 items-center gap-2 text-left hover:bg-white/5"
          onClick={handleLike}
        >
          {likesLoading ? (
            "Loading"
          ) : likes.includes(currentUser.id) ? (
            <Heart className="h-5 w-5 fill-pink-500 text-pink-500" />
          ) : (
            <Heart className="h-5 w-5" />
          )}
          <span>{likes.length} cheers</span>
        </Button>
        <Button
          variant="ghost"
          className="flex flex-1 items-center gap-2 text-left hover:bg-white/5"
          onClick={() => setCommentOpen(!commentOpen)}
        >
          <MessageSquare className="h-5 w-5" />
          <span>Discuss</span>
        </Button>
        <Button variant="ghost" className="flex flex-1 items-center gap-2 text-left hover:bg-white/5">
          <Share2 className="h-5 w-5" />
          <span>Boost</span>
        </Button>
      </CardFooter>
      {commentOpen && <Comments postId={post.id} />}
    </Card>
  );
};

export default Post;
