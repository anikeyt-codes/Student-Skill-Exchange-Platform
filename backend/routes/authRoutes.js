import {Router} from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import auth from "../middleware/auth.js";
import {createToken,publicUser} from "../utils/token.js";
const router=Router();
router.post("/register",async(req,res,next)=>{
 try {
  const {name,email,password,college="",course="",year=""}=req.body;
  if(!name?.trim()||!email?.trim()||!password) return res.status(400).json({success:false,message:"Name, email and password are required"});
  if(password.length<8) return res.status(400).json({success:false,message:"Password must be at least 8 characters"});
  const normalized=email.trim().toLowerCase();
  if(await User.findOne({email:normalized})) return res.status(409).json({success:false,message:"Email already registered"});
  const user=await User.create({name:name.trim(),email:normalized,password:await bcrypt.hash(password,12),college,course,year});
  res.status(201).json({success:true,message:"Registration successful",token:createToken(user._id),user:publicUser(user)});
 } catch(e){next(e);}
});
router.post("/login",async(req,res,next)=>{
 try {
  const {email,password}=req.body;
  if(!email||!password) return res.status(400).json({success:false,message:"Email and password are required"});
  const user=await User.findOne({email:email.trim().toLowerCase()}).select("+password");
  if(!user||!(await bcrypt.compare(password,user.password))) return res.status(401).json({success:false,message:"Invalid email or password"});
  res.json({success:true,message:"Login successful",token:createToken(user._id),user:publicUser(user)});
 } catch(e){next(e);}
});
router.get("/me",auth,(req,res)=>res.json({success:true,user:publicUser(req.user)}));
export default router;
