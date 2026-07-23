const Course = require("../Models/course");

// Create course service
exports.createCourseService = async (courseData) => {
  try {
    const {
      title,
      description,
      category,
      instructor,
      price,
      duration,
      level,
      language,
    } = courseData;

    // Validate required fields
    if (
      !title ||
      !description ||
      !category ||
      !instructor
    ) {
      throw new Error(
        "Please provide all required fields"
      );
    }

    // Check existing course
    const existingCourse = await Course.findOne({
      title,
    });

    if (existingCourse) {
      throw new Error(
        "Course already exists"
      );
    }

    // Create new course
    const course = await Course.create({
      title,
      description,
      category,
      instructor,
      price,
      duration,
      level,
      language,
    });

    return {
      success: true,
      message: "Course created successfully",
      data: course,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

// Get all courses service
exports.getCoursesService = async () => {
  try {
    const courses = await Course.find()
      .populate("instructor", "name email")
      .sort({ createdAt: -1 });

    return {
      success: true,
      totalCourses: courses.length,
      data: courses,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

// Get course by ID
exports.getCourseByIdService = async (courseId) => {
  try {
    const course = await Course.findById(courseId)
      .populate("instructor", "name email");

    if (!course) {
      throw new Error("Course not found");
    }

    return {
      success: true,
      data: course,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

// Update course
exports.updateCourseService = async (
  courseId,
  updatedData
) => {
  try {
    const course = await Course.findByIdAndUpdate(
      courseId,
      updatedData,
      { new: true }
    );

    if (!course) {
      throw new Error("Course not found");
    }

    return {
      success: true,
      message: "Course updated successfully",
      data: course,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};

// Delete course
exports.deleteCourseService = async (courseId) => {
  try {
    const course = await Course.findByIdAndDelete(
      courseId
    );

    if (!course) {
      throw new Error("Course not found");
    }

    return {
      success: true,
      message: "Course deleted successfully",
    };
  } catch (error) {
    throw new Error(error.message);
  }
};