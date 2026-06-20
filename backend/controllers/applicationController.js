const Application = require("../models/Application");

const applyJob = async (req, res) => {
  try {
    const {
      userEmail,
      jobId,
      jobTitle,
      company,
    } = req.body;

    const existingApplication = await Application.findOne({
      userEmail,
      jobId,
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "Already Applied",
      });
    }

    const application = await Application.create({
      userEmail,
      jobId,
      jobTitle,
      company,
    });

    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getApplications = async (req, res) => {
  try {
    const applications = await Application.find();
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findById(id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    res.status(200).json(application);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  applyJob,
  getApplications,
  getApplicationById,
};