const express = require("express");
const router = express.Router();
const { applyJob, getApplications, getApplicationById } = require("../controllers/applicationController");

router.post("/", applyJob);
router.get("/", getApplications);
router.get("/:id", getApplicationById);

module.exports = router;