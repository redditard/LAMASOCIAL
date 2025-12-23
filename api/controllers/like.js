import { db } from "../connect.js";
import jwt from "jsonwebtoken";

export const getLikes = async (req, res) => {
  try {
    const likes = await db.like.findMany({
      where: { postId: parseInt(req.query.postId) },
      select: { userId: true },
    });
    return res.status(200).json(likes.map((like) => like.userId));
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const addLike = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      await db.like.create({
        data: {
          userId: userInfo.id,
          postId: req.body.postId,
        },
      });
      return res.status(200).json("Post has been liked.");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

export const deleteLike = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      await db.like.deleteMany({
        where: {
          userId: userInfo.id,
          postId: parseInt(req.query.postId),
        },
      });
      return res.status(200).json("Post has been disliked.");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};
