import Post from "../post/Post";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { Button } from "@/components/ui/button";

const Posts = ({ userId }) => {
  const queryClient = useQueryClient();
  const { isLoading, error, data } = useQuery({
    queryKey: ["posts", userId],
    queryFn: () => {
      const endpoint = userId ? `/posts?userId=${userId}` : "/posts";
      return makeRequest.get(endpoint).then((res) => res.data);
    },
  });

  if (error) {
    return (
      <div className="panel rounded-3xl border border-red-500/20 bg-red-500/10 p-6 text-sm text-red-100">
        <p>{error?.response?.data || "Something went wrong while loading posts."}</p>
        <Button
          size="sm"
          className="mt-3"
          variant="outline"
          onClick={() => queryClient.invalidateQueries(["posts", userId])}
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {isLoading
        ? Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-48 animate-pulse rounded-3xl border border-white/5 bg-white/5"
            />
          ))
        : data.map((post) => <Post post={post} key={post.id} />)}
    </div>
  );
};

export default Posts;
