import jwt from "jsonwebtoken";

export function createToken(id) {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in backend/.env");
  }

  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

export function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    college: user.college,
    course: user.course,
    year: user.year,
    teachSkills: user.teachSkills,
    learnSkills: user.learnSkills
  };
}