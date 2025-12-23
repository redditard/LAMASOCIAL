import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "../../axios";
import { useLocation } from "react-router-dom";
import { useState, useContext } from "react";
import { AuthContext } from "../../context/auth-context";
import Posts from "../../components/posts/Posts";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, Linkedin, MapPin, Globe } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Update from "../../components/update/Update";
import { getMediaUrl } from "@/lib/media";

const Profile = () => {
  const [openUpdate, setOpenUpdate] = useState(false);
  const userId = parseInt(useLocation().pathname.split("/")[2]);
  const { currentUser } = useContext(AuthContext);

  const { isLoading, data } = useQuery({
    queryKey: ["user", userId],
    queryFn: () =>
      makeRequest.get("/users/find/" + userId).then((res) => {
        return res.data;
      }),
  });

  const { isLoading: rIsLoading, data: relationshipData } = useQuery({
    queryKey: ["relationship", userId],
    queryFn: () =>
      makeRequest.get("/relationships?followedUserId=" + userId).then((res) => {
        return res.data;
      }),
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (following) => {
      if (following)
        return makeRequest.delete("/relationships?userId=" + userId);
      return makeRequest.post("/relationships", { userId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["relationship", userId]);
    },
  });

  const handleFollow = () => {
    mutation.mutate(relationshipData.includes(currentUser.id));
  };

  const coverImage = getMediaUrl(data?.coverPic);
  const profileImage = getMediaUrl(data?.profilePic);

  return (
    <div className="bg-gray-100 min-h-screen">
      {isLoading ? (
        "Loading"
      ) : (
        <>
          <div className="w-full h-[300px] relative">
            <img
              src={
                coverImage ||
                "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1400&q=80"
              }
              alt=""
              className="w-full h-full object-cover"
            />
            <Avatar className="w-32 h-32 absolute left-0 right-0 m-auto -bottom-16 border-4 border-white">
              <AvatarImage src={profileImage} alt={data.name} />
              <AvatarFallback>{data.name[0]}</AvatarFallback>
            </Avatar>
          </div>
          <div className="px-5 py-10 md:px-20 md:py-14">
            <div className="bg-white rounded-xl shadow-md p-10 flex flex-col items-center gap-5 mb-5">
              <h1 className="text-3xl font-bold">{data.name}</h1>
              <div className="flex gap-10 text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{data.city}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span>{data.website}</span>
                </div>
              </div>
              {rIsLoading ? (
                "Loading"
              ) : userId === currentUser.id ? (
                <Button onClick={() => setOpenUpdate(true)}>Update</Button>
              ) : (
                <Button onClick={handleFollow}>
                  {relationshipData.includes(currentUser.id)
                    ? "Following"
                    : "Follow"}
                </Button>
              )}
              <div className="flex gap-5 text-gray-500">
                <a href="http://facebook.com">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="http://instagram.com">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="http://twitter.com">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="http://linkedin.com">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
            <Posts userId={userId} />
          </div>
          {openUpdate && <Update setOpenUpdate={setOpenUpdate} user={data} />}
        </>
      )}
    </div>
  );
};

export default Profile;
