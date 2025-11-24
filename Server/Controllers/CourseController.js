import { uploadToS3 } from "../S3.js";

let courses = [];

export const createCourse = async (req, res) => {
  try {
    let mediaUrl = "";

    if (req.body.uploadType === "pc" && req.file) {
      mediaUrl = await uploadToS3(req.file);
    }

    if (req.body.uploadType === "youtube") {
      mediaUrl = req.body.youtubeUrl;
    }

    const course = {
      id: Date.now(),
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      gstPercent: req.body.gstPercent,
      hsn: req.body.hsn,
      duration: req.body.duration,
      resellerCommission: req.body.resellerCommission,
      resellable: req.body.resellable === "true" || req.body.resellable === true,
      mediaUrl,
      createdAt: new Date(),
    };

    courses.push(course);
    res.json({ success: true, course });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal error" });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const course = courses.find((c) => c.id == req.params.id);
    if (!course) return res.status(404).json({ error: "Not found" });

    let mediaUrl = course.mediaUrl;

    if (req.body.uploadType === "pc" && req.file) {
      mediaUrl = await uploadToS3(req.file);
    }

    if (req.body.uploadType === "youtube") mediaUrl = req.body.youtubeUrl;

    Object.assign(course, {
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      gstPercent: req.body.gstPercent,
      hsn: req.body.hsn,
      duration: req.body.duration,
      resellerCommission: req.body.resellerCommission,
      resellable: req.body.resellable === "true",
      mediaUrl,
    });

    res.json({ success: true, course });
  } catch (e) {
    console.log(e);
    res.status(500).json({ error: "Internal error" });
  }
};

export const getCourses = (req, res) => res.json(courses);

export const getCourse = (req, res) => {
  const course = courses.find((c) => c.id == req.params.id);
  if (!course) return res.status(404).json({ error: "Not found" });
  res.json({ course });
};

export const deleteCourse = (req, res) => {
  courses = courses.filter((c) => c.id != req.params.id);
  res.json({ success: true });
};
