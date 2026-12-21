import mongoose from "mongoose";
const schema = new mongoose.Schema({
  sender:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  receiver:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  learnSkill:{type:String,required:true,trim:true},
  offerSkill:{type:String,required:true,trim:true},
  status:{type:String,enum:["Pending","Accepted","Rejected","Cancelled"],default:"Pending"}
},{timestamps:true});
schema.index({sender:1,receiver:1,status:1});
export default mongoose.model("SkillRequest",schema);
