import { useContext, useRef, useState } from "react";
import { AuthContext } from "../../context/auth-context";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus } from "lucide-react";
import { getMediaUrl, uploadFile } from "@/lib/media";

const Stories = () => {
  const { currentUser } = useContext(AuthContext);
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const { isLoading, data: stories = [] } = useQuery({
    queryKey: ["stories"],
    queryFn: () =>
      makeRequest.get("/stories").then((res) => {
        return res.data;
      }),
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (story) => {
      return makeRequest.post("/stories", story);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["stories"]);
    },
  });

  const handleAddStory = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const imgUrl = await uploadFile(file);
      mutation.mutate({ img: imgUrl });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const openFilePicker = () => {
    if (uploading) return;
    fileInputRef.current?.click();
  };

  return (
    <section className="relative mb-8">
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-muted">Stories</p>
          <p className="text-base font-semibold">Realtime moments from your circle</p>
        </div>
        <button
          type="button"
          onClick={openFilePicker}
          className="panel-soft flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
          disabled={uploading}
        >
          <Plus className="h-4 w-4" />
          {uploading ? "Uploading..." : "Add Story"}
        </button>
        <input ref={fileInputRef} type="file" className="hidden" onChange={handleAddStory} />
      </div>
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        <button
          type="button"
          onClick={openFilePicker}
          className="group relative h-64 w-40 shrink-0 overflow-hidden rounded-3xl panel-soft"
        >
          <img
            src={
              getMediaUrl(currentUser.profilePic) ||
              "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=400&q=80"
            }
            alt=""
            className="h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-3 left-3 text-left">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-lg">
              <Plus className="h-5 w-5" />
            </div>
            <p className="mt-2 text-sm font-semibold text-[color:var(--text-primary)]">
              {uploading ? "Uploading..." : "Create Story"}
            </p>
          </div>
        </button>
        {isLoading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-64 w-40 shrink-0 animate-pulse overflow-hidden rounded-3xl border border-white/5 bg-white/5"
              />
            ))
          : stories.length
          ? stories.map((story) => (
              <div
                className="group relative h-64 w-40 shrink-0 overflow-hidden rounded-3xl panel-soft"
                key={story.id}
              >
                <img src={getMediaUrl(story.img)} alt="" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-95" />
                <div className="absolute top-3 left-3">
                  <Avatar className="h-9 w-9 border-2 border-white">
                    <AvatarImage src={getMediaUrl(story.user.profilePic)} />
                    <AvatarFallback>{story.user.name[0]}</AvatarFallback>
                  </Avatar>
                </div>
                <p className="absolute bottom-3 left-3 text-sm font-semibold text-[color:var(--text-primary)]">
                  {story.user.name}
                </p>
              </div>
            ))
          : (
              <div
                className="flex h-64 w-full items-center justify-center rounded-3xl border border-dashed text-sm text-muted"
                style={{ borderColor: "var(--panel-border)" }}
              >
                No stories yet. Be the first to share something today!
              </div>
            )}
      </div>
    </section>
  );
};

export default Stories;
