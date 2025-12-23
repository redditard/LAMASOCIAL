import { db } from "../connect.js";
import jwt from "jsonwebtoken";

export const getPosts = async (req, res) => {
  const userId = req.query.userId;
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      let posts;
      if (userId) {
        posts = await db.post.findMany({
          where: { userId: parseInt(userId) },
          include: { user: true },
          orderBy: { createdAt: "desc" },
        });
      } else {
        const following = await db.follows.findMany({
          where: { followerId: userInfo.id },
          select: { followedId: true },
        });
        const followedUserIds = following.map((f) => f.followedId);

        const idsToFetch = Array.from(
          new Set([...followedUserIds, userInfo.id].filter((id) => typeof id === "number"))
        );

        if (!idsToFetch.length) {
          idsToFetch.push(userInfo.id);
        }

        posts = await db.post.findMany({
          where: {
            userId: { in: idsToFetch },
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                username: true,
                profilePic: true,
              },
            },
          },
          orderBy: { createdAt: "desc" },
        });
      }
      return res.status(200).json(posts);
    } catch (err) {
      console.error("Failed to load posts", err);
      return res.status(500).json("Failed to load posts");
    }
  });
};

export const addPost = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      await db.post.create({
        data: {
          desc: req.body.desc,
          img: req.body.img,
          userId: userInfo.id,
          createdAt: new Date(),
        },
      });
      return res.status(200).json("Post has been created.");
    } catch (err) {
      console.error("Failed to create post", err);
      return res.status(500).json("Failed to create post");
    }
  });
};

export const deletePost = async (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  const postId = parseInt(req.params.id, 10);
  if (Number.isNaN(postId)) {
    return res.status(400).json("Invalid post id");
  }

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const post = await db.post.findUnique({
        where: { id: postId },
        select: { userId: true },
      });

      if (!post) {
        return res.status(404).json("Post not found");
      }

      if (post.userId !== userInfo.id) {
        return res.status(403).json("You can delete only your post");
      }

      await db.post.delete({ where: { id: postId } });
      return res.status(200).json("Post has been deleted.");
    } catch (error) {
      console.error("Failed to delete post", error);
      return res.status(500).json("Failed to delete post");
    }
  });
};
