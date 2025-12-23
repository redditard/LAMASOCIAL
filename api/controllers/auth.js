import { db } from "../connect.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    // CHECK USER IF EXISTS (USERNAME OR EMAIL)
    const existingUser = await db.user.findFirst({
      where: {
        OR: [
          { username: req.body.username },
          { email: req.body.email },
        ],
      },
    });

    if (existingUser) {
      const duplicateField =
        existingUser.username === req.body.username ? "Username" : "Email";
      return res.status(409).json(`${duplicateField} already exists!`);
    }

    // HASH THE PASSWORD
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync(req.body.password, salt);

    // CREATE A NEW USER
    await db.user.create({
      data: {
        username: req.body.username,
        email: req.body.email,
        password: hashedPassword,
        name: req.body.name,
      },
    });

    return res.status(200).json("User has been created.");
  } catch (err) {
    if (err?.code === "P2002") {
      // Prisma unique constraint violation fallback
      const target = err?.meta?.target?.[0] ?? "field";
      return res.status(409).json(`${target} already exists!`);
    }
    console.error("Register error", err);
    return res
      .status(500)
      .json(err?.message || "Something went wrong while registering user.");
  }
};

export const login = async (req, res) => {
  try {
    const user = await db.user.findUnique({
      where: {
        username: req.body.username,
      },
    });

    if (!user) return res.status(404).json("User not found!");

    const checkPassword = bcrypt.compareSync(req.body.password, user.password);

    if (!checkPassword)
      return res.status(400).json("Wrong password or username!");

    const token = jwt.sign({ id: user.id }, "secretkey");

    const { password, ...others } = user;

    res
      .cookie("accessToken", token, {
        httpOnly: true,
      })
      .status(200)
      .json(others);
  } catch (err) {
    return res.status(500).json(err);
  }
};

export const logout = (req, res) => {
  res
    .clearCookie("accessToken", {
      secure: true,
      sameSite: "none",
    })
    .status(200)
    .json("User has been logged out.");
};
