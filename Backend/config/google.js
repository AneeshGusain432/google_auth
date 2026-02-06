import dotenv from 'dotenv'
dotenv.config()
import { google } from "googleapis";

const client_id = process.env.client_id;
const client_secret = process.env.client_secret;

export const oAuth2client = new google.auth.OAuth2(
  client_id,
  client_secret,
  "postmessage"
);
