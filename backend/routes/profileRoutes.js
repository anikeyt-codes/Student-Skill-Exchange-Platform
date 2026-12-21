import {Router} from "express";
import auth from "../middleware/auth.js";
import {publicUser} from "../utils/token.js";
const router=Router(); router.use(auth);
router.get("/",(req,res)=>res.json({success:true,user:publicUser(req.user)}));
router.patch("/",async(req,res,next)=>{
 try {
  for(const key of ["name","college","course","year","teachSkills","learnSkills"]) if(req.body[key]!==undefined) {
   if(["teachSkills","learnSkills"].includes(key)) {
    if(!Array.isArray(req.body[key])||req.body[key].some(x=>typeof x!=="string")) return res.status(400).json({success:false,message:`${key} must be an array of strings`});
    req.user[key]=req.body[key].map(x=>x.trim()).filter(Boolean);
   } else req.user[key]=String(req.body[key]).trim();
  }
  await req.user.save(); res.json({success:true,message:"Profile updated",user:publicUser(req.user)});
 } catch(e){next(e);}
});
export default router;
