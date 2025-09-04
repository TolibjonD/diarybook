import { Op } from "sequelize";
import db from "../models/index.js";

const { Diary, Comment, User } = db;
export const getMydiaries = async (req, res) => {
  try {
    const isAuthenticated = req.session.isLoggedIn ?? false;
    const userId = req.session.user?.id;
    const delete_id = req.query.delete_id;

    // Handle delete
    if (delete_id) {
      await Diary.destroy({
        where: { id: delete_id, userId },
      });
      return res.redirect("/diary/my");
    }

    const diariesData = await Diary.findAll({
      where: { userId },
      order: [["id", "DESC"]],
      include: [
        {
          model: User,
          as: "user", // 👈 alias required
          attributes: ["id", "fullName", "email"],
        },
      ],
    });
    // Make plain objects for Handlebars
    const diaries = diariesData.map((d) => d.get({ plain: true }));
    res.render("diary/my-diaries", {
      title: "My diaries",
      diaries,
      isAuthenticated,
      csrfToken: req.csrfToken(),
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong.");
  }
};
export const getAlldiaries = async (req, res) => {
  try {
    const isAuthenticated = req.session.isLoggedIn ?? false;
    const userId = req.session.user?.id;
    const delete_id = req.query.delete_id;

    // Handle delete
    if (delete_id) {
      await Diary.destroy({
        where: { id: delete_id, userId },
      });
      return res.redirect("/diary/all");
    }

    const diariesData = await Diary.findAll({
      order: [["id", "DESC"]],
      where: { userId: { [Op.ne]: userId } },
      include: [
        {
          model: User,
          as: "user", // 👈 alias required
          attributes: ["id", "fullName", "email"],
        },
      ],
    });
    // Make plain objects for Handlebars
    const diaries = diariesData.map((d) => d.get({ plain: true }));
    res.render("diary/all-diaries", {
      title: "All diaries",
      diaries,
      isAuthenticated,
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Something went wrong.");
  }
};

export const createDiary = async (req, res) => {
  try {
    const { message, imageUrl } = req.body;

    // Validate message
    if (!message || message.trim().length <= 5) {
      return res.status(400).send("Message must be at least 6 characters long");
    }

    // Validate imageUrl only if provided
    let finalImageUrl = null;
    if (imageUrl && imageUrl.trim() !== "") {
      const urlPattern = /^(https?:\/\/[^\s]+)$/;
      if (!urlPattern.test(imageUrl.trim())) {
        return res.status(400).send("Invalid image URL format");
      }
      finalImageUrl = imageUrl.trim();
    }

    // Create diary
    await Diary.create({
      message: message.trim(),
      imageUrl: finalImageUrl,
      userId: req.session.user.id,
    });

    res.redirect("/diary/my");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
};

export const getDiary = async (req, res) => {
  try {
    // Handle deletion if requested
    if (req.query.delete_id) {
      await Diary.destroy({ where: { id: req.query.delete_id } });
      return res.redirect("/diary/my");
    }

    // Fetch diary with comments, ordered newest first
    const diaryInstance = await Diary.findByPk(req.params.id, {
      include: [
        {
          model: Comment,
          as: "comments",
          attributes: ["id", "comment", "name", "createdAt"],
        },
        {
          model: User,
          as: "user",
          attributes: ["id", "fullName", "email"],
        },
      ],
      order: [[{ model: db.Comment, as: "comments" }, "createdAt", "DESC"]],
    });

    if (!diaryInstance) {
      return res.status(404).send("Diary not found");
    }

    // Convert for Handlebars
    const diary = diaryInstance.get({ plain: true });

    res.render("diary/diary", {
      title: "Diary details",
      diary,
      isAuthenticated: req.session.isLoggedIn ?? false,
      csrfToken: req.csrfToken(),
    });
  } catch (error) {
    console.error("Error fetching diary:", error);
    res.status(500).send("Server error");
  }
};

export const updateForm = async (req, res) => {
  const diary = await Diary.findByPk(req.params.id, {
    raw: true,
  });
  res.render("diary/update", {
    title: "Update diary",
    diary,
    isAuthenticated: req.session.isLoggedIn ?? false,
    csrfToken: req.csrfToken(),
  });
};

export const update = async (req, res) => {
  try {
    const { message } = req.body;
    const id = req.params.id;
    await Diary.update({ message }, { where: { id } });
    res.redirect(`/diary/${id}`);
  } catch (error) {}
};

export const leaveComment = async (req, res) => {
  try {
    const diaryId = req.params.id;
    const { name, comment } = req.body;

    if (!comment || !comment.trim()) {
      return res.status(400).send("Comment is required");
    }

    const diary = await Diary.findByPk(diaryId);
    if (!diary) {
      return res.status(404).send("Diary not found");
    }

    await Comment.create({
      name: req.session.user.fullName ?? "Anonymous",
      comment: comment.trim(), // ✅ matches model
      diaryId: diaryId, // ✅ foreign key
    });

    res.redirect(`/diary/${diaryId}`);
  } catch (error) {
    console.error("Error creating comment:", error);
    res.status(500).send("Server error");
  }
};
