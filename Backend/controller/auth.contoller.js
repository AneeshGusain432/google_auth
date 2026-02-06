import { oAuth2client } from "../config/google.js";
import axios from "axios";
import { UserModel } from "../models/User.model.js";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../utils/generateToken.js";

export const googleLogin = async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ message: "code is required" });
    }

    const token = await oAuth2client.getToken(code);

    await oAuth2client.setCredentials(token);

    const getAuthData = await axios.get(
      `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${token.tokens.access_token}`
    );

    const { email, name, picture } = getAuthData.data;

    const isUserAlreadyExist = await UserModel.findOne({ email });

    if (!isUserAlreadyExist) {
      await UserModel.create({
        email,
        name,
        image: picture,
      });
    }

    const user = await UserModel.findOne({ email });

    const accessToken = await generateAccessToken(user._id);
    const refreshToken = await generateRefreshToken(user._id);

    user.refresh_token = refreshToken;
    await user.save();

    const safeResponse = user.toObject();
    delete safeResponse.refresh_token;

    const options = {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    };

    return res
      .status(200)
      .cookie("accessToken", accessToken, options)
      .json({
        message: "signin successfully",
        user: safeResponse,
        accessToken,
      });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
