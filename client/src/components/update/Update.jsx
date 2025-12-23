import { useState } from "react";
import { makeRequest } from "../../axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { uploadFile } from "@/lib/media";

const Update = ({ setOpenUpdate, user }) => {
  const [cover, setCover] = useState(null);
  const [profile, setProfile] = useState(null);
  const [texts, setTexts] = useState({
    email: user.email,
    password: user.password,
    name: user.name,
    city: user.city,
    website: user.website,
  });

  const handleChange = (e) => {
    setTexts((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (user) => {
      return makeRequest.put("/users", user);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["user"]);
    },
  });

  const handleClick = async (e) => {
    e.preventDefault();
    let coverUrl;
    let profileUrl;

    coverUrl = cover ? await uploadFile(cover) : user.coverPic;
    profileUrl = profile ? await uploadFile(profile) : user.profilePic;

    mutation.mutate({ ...texts, coverPic: coverUrl, profilePic: profileUrl });
    setOpenUpdate(false);
    setCover(null);
    setProfile(null);
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-10 rounded-lg w-[500px] relative flex flex-col gap-5 h-[80vh] overflow-y-auto">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2"
          onClick={() => setOpenUpdate(false)}
        >
          <X className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold text-gray-500">Update Your Profile</h1>
        <form className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Label>Cover Picture</Label>
            <Input type="file" onChange={(e) => setCover(e.target.files[0])} />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Profile Picture</Label>
            <Input type="file" onChange={(e) => setProfile(e.target.files[0])} />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Email</Label>
            <Input
              type="text"
              value={texts.email}
              name="email"
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Password</Label>
            <Input
              type="text"
              value={texts.password}
              name="password"
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Name</Label>
            <Input
              type="text"
              value={texts.name}
              name="name"
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>City</Label>
            <Input
              type="text"
              name="city"
              value={texts.city}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Website</Label>
            <Input
              type="text"
              name="website"
              value={texts.website}
              onChange={handleChange}
            />
          </div>
          <Button onClick={handleClick}>Update</Button>
        </form>
      </div>
    </div>
  );
};

export default Update;
