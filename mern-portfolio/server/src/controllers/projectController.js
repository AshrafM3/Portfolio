import Project from '../models/Project.js';

const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    next(error);
  }
};

const createProject = async (req, res, next) => {
  try {
    const { title, description, githubLink, liveLink, techStack, image } = req.body;

    if (!title || !description || !githubLink || !liveLink) {
      return res.status(400).json({ message: 'Please provide all required fields.' });
    }

    const project = await Project.create({
      title,
      description,
      githubLink,
      liveLink,
      techStack: Array.isArray(techStack) ? techStack : [],
      image,
    });

    return res.status(201).json(project);
  } catch (error) {
    return next(error);
  }
};

const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    const updates = req.body;
    Object.assign(project, updates);
    const updated = await project.save();

    return res.status(200).json(updated);
  } catch (error) {
    return next(error);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }

    await project.deleteOne();
    return res.status(200).json({ message: 'Project deleted successfully.' });
  } catch (error) {
    return next(error);
  }
};

export { getProjects, createProject, updateProject, deleteProject };
