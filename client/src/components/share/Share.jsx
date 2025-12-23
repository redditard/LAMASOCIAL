import { useContext, useState } from "react";
import { AuthContext } from "../../context/auth-context";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Image, MapPin, UserPlus } from "lucide-react";
import { getMediaUrl, uploadFile } from "@/lib/media";

const Share = () => {
  const [file, setFile] = useState(null);
  const [desc, setDesc] = useState("");
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { currentUser } = useContext(AuthContext);
  const firstName = currentUser.name?.split(" ")[0] || currentUser.username;

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (newPost) => {
      return makeRequest.post("/posts", newPost);
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries(["posts"]);
      setError(null);
    },
    onError: (err) => {
      setError(err?.response?.data || "Failed to share update");
    },
  });

  const handleClick = async (e) => {
    e.preventDefault();
    if (!desc.trim() && !file) {
      setError("Add a thought or media before sharing");
      return;
    }
    setIsSubmitting(true);
    let imgUrl = "";
    try {
      if (file) imgUrl = await uploadFile(file);
      await mutation.mutateAsync({ desc: desc.trim(), img: imgUrl });
      setDesc("");
      setFile(null);
    } catch {
      // handled in mutation onError
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="panel mb-6 rounded-3xl">
      <CardContent className="p-5">
        <div className="flex flex-col gap-4">
          <div className="flex gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={getMediaUrl(currentUser.profilePic)} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name?.[0] || currentUser.username?.[0] || "?"}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Input
                type="text"
                placeholder={`Share something inspiring, ${firstName}...`}
                onChange={(e) => setDesc(e.target.value)}
                value={desc}
                className="border border-dashed bg-transparent text-[color:var(--text-primary)] placeholder:text-muted"
                style={{ borderColor: "var(--panel-border)" }}
              />
              <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                <span className="rounded-full border border-white/10 px-3 py-1">Public</span>
                <span className="rounded-full border border-white/10 px-3 py-1">#productivity</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
              <input
                type="file"
                id="file"
                className="hidden"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <label htmlFor="file" className="flex items-center gap-2 cursor-pointer">
                <Image className="h-5 w-5 text-blue-400" />
                Add Media
              </label>
              <button className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-emerald-400" />
                Check-in
              </button>
              <button className="flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-pink-400" />
                Collaborator
              </button>
            </div>
            <div className="flex items-center gap-3">
              {file && (
                <img className="h-12 w-12 rounded-lg border border-white/10 object-cover" alt="" src={URL.createObjectURL(file)} />
              )}
              <Button
                size="sm"
                className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white"
                  onClick={handleClick}
                  disabled={isSubmitting}
              >
                  {isSubmitting ? "Sharing..." : "Share Update"}
              </Button>
            </div>
          </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
        </div>
      </CardContent>
    </Card>
  );
};

export default Share;
