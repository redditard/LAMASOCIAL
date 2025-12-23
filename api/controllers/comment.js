import { db } from "../connect.js";
import jwt from "jsonwebtoken";
import moment from "moment";

export const getComments = async (req, res) => {
  try {
    const comments = await db.comment.findMany({
      where: { postId: parseInt(req.query.postId) },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            profilePic: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return res.status(200).json(comments);
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const addComment = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const newComment = await db.comment.create({
        data: {
          desc: req.body.desc,
          postId: req.body.postId,
          userId: userInfo.id,
        },
      });
      return res.status(200).json("Comment has been created.");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};
