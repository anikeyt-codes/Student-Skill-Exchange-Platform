import { Router } from "express";
import mongoose from "mongoose";
import auth from "../middleware/auth.js";
import User from "../models/User.js";
import SkillRequest from "../models/SkillRequest.js";

const router = Router();
router.use(auth);

const populate = (query) =>
  query
    .populate("sender", "name email college teachSkills learnSkills skillTopics")
    .populate("receiver", "name email college teachSkills learnSkills skillTopics");

const getTopics = (user, skill) => {
  const item = user?.skillTopics?.find(
    x => x.skill?.toLowerCase() === skill?.toLowerCase()
  );
  return item?.topics || [];
};

const cleanStudent = (student) => {
  if (!student) return null;
  const obj = student.toObject ? student.toObject() : { ...student };
  delete obj.skillTopics;
  return obj;
};

// Send request
router.post("/", async (req, res, next) => {
  try {
    const { receiverId, learnSkill, offerSkill } = req.body;

    if (!mongoose.isValidObjectId(receiverId)) {
      return res.status(400).json({
        success: false,
        message: "Valid receiverId is required"
      });
    }

    if (String(receiverId) === String(req.user._id)) {
      return res.status(400).json({
        success: false,
        message: "You cannot send a request to yourself"
      });
    }

    if (
      typeof learnSkill !== "string" ||
      typeof offerSkill !== "string" ||
      !learnSkill.trim() ||
      !offerSkill.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Both skills are required"
      });
    }

    const receiver = await User.findById(receiverId);

    if (!receiver) {
      return res.status(404).json({
        success: false,
        message: "Student not found"
      });
    }

    const validLearnSkill = receiver.teachSkills.some(
      x => x.toLowerCase() === learnSkill.trim().toLowerCase()
    );

    const validOfferSkill = req.user.teachSkills.some(
      x => x.toLowerCase() === offerSkill.trim().toLowerCase()
    );

    if (!validLearnSkill || !validOfferSkill) {
      return res.status(400).json({
        success: false,
        message: "Selected skills are not valid"
      });
    }

    const pairFilter = {
      $or: [
        { sender: req.user._id, receiver: receiverId },
        { sender: receiverId, receiver: req.user._id }
      ]
    };

    // Accepted connection: never allow another request
    const acceptedConnection = await SkillRequest.findOne({
      ...pairFilter,
      status: "Accepted"
    });

    if (acceptedConnection) {
      return res.status(409).json({
        success: false,
        message: "You are already connected as friends"
      });
    }

    // Prevent duplicate pending requests in either direction
    const pendingRequest = await SkillRequest.findOne({
      ...pairFilter,
      status: "Pending"
    });

    if (pendingRequest) {
      return res.status(409).json({
        success: false,
        message: "A request between you and this student is already pending"
      });
    }

    const request = await SkillRequest.create({
      sender: req.user._id,
      receiver: receiverId,
      learnSkill: learnSkill.trim(),
      offerSkill: offerSkill.trim()
    });

    await request.populate(
      "sender receiver",
      "name email college teachSkills learnSkills"
    );

    res.status(201).json({
      success: true,
      message: "Request sent",
      request
    });

  } catch (e) {
    next(e);
  }
});

// Get requests
router.get("/", async (req, res, next) => {
  try {
    const type = req.query.type || "sent";

    if (!["sent", "received", "all"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request type"
      });
    }

    const filter =
      type === "sent"
        ? { sender: req.user._id }
        : type === "received"
        ? { receiver: req.user._id }
        : {
            $or: [
              { sender: req.user._id },
              { receiver: req.user._id }
            ]
          };

    const requests = await populate(
      SkillRequest.find(filter).sort({ createdAt: -1 })
    );

    const safeRequests = requests.map(request => {
      const result = request.toObject();

      if (request.status === "Accepted") {
        result.unlockedTopics = {
          learnSkillTopics: getTopics(
            request.receiver,
            request.learnSkill
          ),
          offerSkillTopics: getTopics(
            request.sender,
            request.offerSkill
          )
        };
      }

      result.sender = cleanStudent(request.sender);
      result.receiver = cleanStudent(request.receiver);

      return result;
    });

    res.json({
      success: true,
      requests: safeRequests
    });

  } catch (e) {
    next(e);
  }
});

// Accept, reject or cancel
router.patch("/:id/status", async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!["Accepted", "Rejected", "Cancelled"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }

    const request = await SkillRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found"
      });
    }

    const sender = String(request.sender) === String(req.user._id);
    const receiver = String(request.receiver) === String(req.user._id);

    if (!sender && !receiver) {
      return res.status(403).json({
        success: false,
        message: "Not allowed"
      });
    }

    if (request.status !== "Pending") {
      return res.status(409).json({
        success: false,
        message: "Only pending requests can be updated"
      });
    }

    if (status === "Cancelled" && !sender) {
      return res.status(403).json({
        success: false,
        message: "Only sender can cancel"
      });
    }

    if (
      ["Accepted", "Rejected"].includes(status) &&
      !receiver
    ) {
      return res.status(403).json({
        success: false,
        message: "Only receiver can accept or reject"
      });
    }

    // Prevent accepting a second request for an existing connection
    if (status === "Accepted") {
      const alreadyAccepted = await SkillRequest.findOne({
        _id: { $ne: request._id },
        status: "Accepted",
        $or: [
          { sender: request.sender, receiver: request.receiver },
          { sender: request.receiver, receiver: request.sender }
        ]
      });

      if (alreadyAccepted) {
        return res.status(409).json({
          success: false,
          message: "You are already connected with this student"
        });
      }
    }

    request.status = status;
    await request.save();

    res.json({
      success: true,
      message: `Request ${status.toLowerCase()}`,
      request
    });

  } catch (e) {
    next(e);
  }
});

export default router;
