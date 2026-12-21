import { Router } from "express";
import User from "../models/User.js";
import auth from "../middleware/auth.js";
import { publicUser } from "../utils/token.js";

const router = Router();

// Get students - topics are never shared here
router.get("/", auth, async (req, res, next) => {
  try {
    const search = (req.query.search || "").trim();
    const filter = { _id: { $ne: req.user._id } };

    if (search) {
      const safe = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: safe, $options: "i" } },
        { teachSkills: { $regex: safe, $options: "i" } },
        { learnSkills: { $regex: safe, $options: "i" } }
      ];
    }

    const students = await User.find(filter)
      .sort({ createdAt: -1 })
      .limit(100);

    res.json({
      success: true,
      students: students.map(publicUser)
    });

  } catch (e) {
    next(e);
  }
});

// Get your own skill topics
router.get("/topics", auth, async (req, res, next) => {
  try {
    res.json({
      success: true,
      skillTopics: req.user.skillTopics || []
    });
  } catch (e) {
    next(e);
  }
});

// Add skill
router.post("/", auth, async (req, res, next) => {
  try {
    const skill = String(req.body.skill || "").trim();

    if (!skill) {
      return res.status(400).json({
        success: false,
        message: "Skill is required"
      });
    }

    if (req.user.teachSkills.some(
      x => x.toLowerCase() === skill.toLowerCase()
    )) {
      return res.status(409).json({
        success: false,
        message: "Skill already exists"
      });
    }

    req.user.teachSkills.push(skill);
    await req.user.save();

    res.status(201).json({
      success: true,
      teachSkills: req.user.teachSkills
    });

  } catch (e) {
    next(e);
  }
});

// Update skill
router.patch("/:index", auth, async (req, res, next) => {
  try {
    const i = Number(req.params.index);
    const skill = String(req.body.skill || "").trim();

    if (!Number.isInteger(i) || i < 0 || i >= req.user.teachSkills.length) {
      return res.status(404).json({
        success: false,
        message: "Skill not found"
      });
    }

    if (!skill) {
      return res.status(400).json({
        success: false,
        message: "Skill is required"
      });
    }

    const oldSkill = req.user.teachSkills[i];

    const duplicate = req.user.teachSkills.some(
      (x, index) =>
        index !== i && x.toLowerCase() === skill.toLowerCase()
    );

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "Skill already exists"
      });
    }

    req.user.teachSkills[i] = skill;

    const topicItem = req.user.skillTopics.find(
      x => x.skill.toLowerCase() === oldSkill.toLowerCase()
    );

    if (topicItem) {
      topicItem.skill = skill;
    }

    await req.user.save();

    res.json({
      success: true,
      teachSkills: req.user.teachSkills
    });

  } catch (e) {
    next(e);
  }
});

// Delete skill and its topics
router.delete("/:index", auth, async (req, res, next) => {
  try {
    const i = Number(req.params.index);

    if (!Number.isInteger(i) || i < 0 || i >= req.user.teachSkills.length) {
      return res.status(404).json({
        success: false,
        message: "Skill not found"
      });
    }

    const deletedSkill = req.user.teachSkills[i];

    req.user.teachSkills.splice(i, 1);

    req.user.skillTopics = req.user.skillTopics.filter(
      x => x.skill.toLowerCase() !== deletedSkill.toLowerCase()
    );

    await req.user.save();

    res.json({
      success: true,
      teachSkills: req.user.teachSkills
    });

  } catch (e) {
    next(e);
  }
});

// Add or update topics for a skill
router.put("/:index/topics", auth, async (req, res, next) => {
  try {
    const i = Number(req.params.index);

    if (!Number.isInteger(i) || i < 0 || i >= req.user.teachSkills.length) {
      return res.status(404).json({
        success: false,
        message: "Skill not found"
      });
    }

    if (!Array.isArray(req.body.topics)) {
      return res.status(400).json({
        success: false,
        message: "Topics must be an array"
      });
    }

    const topics = [
      ...new Set(
        req.body.topics
          .map(x => String(x).trim())
          .filter(Boolean)
      )
    ];

    if (topics.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Maximum 100 topics allowed per skill"
      });
    }

    const skill = req.user.teachSkills[i];

    const existing = req.user.skillTopics.find(
      x => x.skill.toLowerCase() === skill.toLowerCase()
    );

    if (existing) {
      existing.topics = topics;
    } else {
      req.user.skillTopics.push({ skill, topics });
    }

    await req.user.save();

    res.json({
      success: true,
      message: "Topics saved successfully",
      skill,
      topics
    });

  } catch (e) {
    next(e);
  }
});

export default router;
