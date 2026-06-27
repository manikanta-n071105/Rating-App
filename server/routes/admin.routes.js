import express from "express";
import Team from "../models/Team.js";
import Rating from "../models/Rating.js";
import { adminMiddleware } from "../middleware/admin.js";

const router = express.Router();

router.use(adminMiddleware);

// Show / Hide team
router.put("/team/:id/visibility", async (req, res) => {
  await Team.findByIdAndUpdate(req.params.id, {
    isVisible: req.body.isVisible
  });
  res.json({ msg: "Updated" });
});

// Stop rating
router.put("/team/:id/stop", async (req, res) => {
  await Team.findByIdAndUpdate(req.params.id, {
    ratingOpen: false
  });
  res.json({ msg: "Rating stopped" });
});

// View rating analytics
router.get("/ratings", async (req, res) => {
  const ratings = await Rating.aggregate([
    {
      $group: {
        _id: "$teamId",
        avgRating: { $avg: "$rating" }
      }
    },
    {
      $lookup: {
        from: "teams",
        localField: "_id",
        foreignField: "_id",
        as: "team"
      }
    },
    { $unwind: "$team" },
    {
      $project: {
        _id: 0,
        teamId: "$team._id",
        teamName: "$team.name",
        avgRating: { $round: ["$avgRating", 2] }
      }
    }
  ]);

  res.json(ratings);
});


router.get("/teams", async (req, res) => {
  const teams = await Team.find({});
  res.json(teams);
});

export default router;
