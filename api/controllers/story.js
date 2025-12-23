import { db } from "../connect.js";
import jwt from "jsonwebtoken";
import moment from "moment";

export const getStories = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const stories = await db.story.findMany({
        where: {
          OR: [
            {
              user: {
                followedBy: {
                  some: {
                    followerId: userInfo.id,
                  },
                },
              },
            },
            { userId: userInfo.id },
          ],
        },
        include: {
          user: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });
      return res.status(200).json(stories);
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

export const addStory = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      const newStory = await db.story.create({
        data: {
          img: req.body.img,
          userId: userInfo.id,
        },
      });
      return res.status(200).json("Story has been created.");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};

export const deleteStory = (req, res) => {
  const token = req.cookies.accessToken;
  if (!token) return res.status(401).json("Not logged in!");

  jwt.verify(token, "secretkey", async (err, userInfo) => {
    if (err) return res.status(403).json("Token is not valid!");

    try {
      await db.story.delete({
        where: {
          id: parseInt(req.params.id),
          userId: userInfo.id,
        },
      });
      return res.status(200).json("Story has been deleted.");
    } catch (err) {
      return res.status(500).json(err);
    }
  });
};
