import { db } from "../connect.js";
import jwt from "jsonwebtoken";

export const getRelationships = async (req, res) => {
  try {
    const relationships = await db.follows.findMany({
      where: { followedId: parseInt(req.query.followedUserId) },
      select: { followerId: true },
    });
    return res.status(200).json(relationships.map((relationship) => relationship.followerId));
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const addRelationship = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      await db.follows.create({
        data: {
          followerId: userInfo.id,
          followedId: req.body.userId,
        },
      });
      return res.status(200).json("Following");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

export const deleteRelationship = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      await db.follows.delete({
        where: {
          followerId_followedId: {
            followerId: userInfo.id,
            followedId: parseInt(req.query.userId),
          },
        },
      });
      return res.status(200).json("Unfollowed");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

export const getFollowings = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const followings = await db.follows.findMany({
        where: { followerId: userInfo.id },
        include: {
          followed: {
            select: {
              id: true,
              name: true,
              username: true,
              profilePic: true,
            },
          },
        },
      });

      return res
        .status(200)
        .json(followings.map((relationship) => relationship.followed));
    } catch (error) {
      return res.status(500).json(error);
    }
  });
};
