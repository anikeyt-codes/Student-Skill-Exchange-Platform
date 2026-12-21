import jwt from "jsonwebtoken";
import User from "../models/User.js";
export default async function auth(req,res,next) {
  try {
    const [scheme,token]=(req.headers.authorization||"").split(" ");
    if(scheme!=="Bearer"||!token) return res.status(401).json({success:false,message:"Please login first"});
    const decoded=jwt.verify(token,process.env.JWT_SECRET);
    const user=await User.findById(decoded.id);
    if(!user) return res.status(401).json({success:false,message:"Account not found"});
    req.user=user; next();
  } catch { return res.status(401).json({success:false,message:"Invalid or expired token. Please login again."}); }
}
