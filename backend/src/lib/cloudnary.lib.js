import {v2 as cloud} from "cloudinary"
import dotenv from "dotenv"
dotenv.config()
cloud.config({
    cloud_name:process.env.CLOUD_NAME,
    api_key:process.env.API_KEY,
    api_secret:process.env.SECRET
});
export default cloud;