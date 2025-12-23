import { db } from "../connect.js";
import jwt from "jsonwebtoken";

export const getUser = async (req, res) => {
  const userId = req.params.userId;
  try {
    const user = await db.user.findUnique({
      where: { id: parseInt(userId) },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        profilePic: true,
        coverPic: true,
        city: true,
        website: true,
      },
    });
    return res.status(200).json(user);
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const updateUser = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not authenticated!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const updatedUser = await db.user.update({
        where: { id: userInfo.id },
        data: {
          name: req.body.name,
          city: req.body.city,
          website: req.body.website,
          profilePic: req.body.profilePic,
          coverPic: req.body.coverPic,
        },
      });
      return res.json(updatedUser);
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

export const getSuggestions = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not authenticated!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const limit = parseInt(req.query.limit, 10) || 5;
      const suggestions = await db.user.findMany({
        where: {
          id: { not: userInfo.id },
          NOT: {
            followedBy: {
              some: {
                followerId: userInfo.id,
              },
            },
          },
        },
        select: {
          id: true,
          name: true,
          username: true,
          city: true,
          profilePic: true,
        },
        orderBy: {
          id: "desc",
        },
        take: limit,
      });

      return res.status(200).json(suggestions);
    } catch (error) {
      return res.status(500).json(error);
    }
  });
};
