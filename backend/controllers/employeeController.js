const Employee = require('../models/Employee');

exports.addEmployee = async (req, res, next) => {
  try {
    const { name, email, department, skills, performanceScore, experience } = req.body;
    if (!name || !email || !department || !skills || performanceScore == null || experience == null) {
      return res.status(400).json({ message: 'All employee fields are required' });
    }

    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: 'Employee email must be unique' });
    }

    const employee = await Employee.create({
      name,
      email,
      department,
      skills,
      performanceScore,
      experience,
    });

    res.status(201).json(employee);
  } catch (error) {
    next(error);
  }
};

exports.getAllEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

exports.searchEmployees = async (req, res, next) => {
  try {
    const { department, skill, name, minScore, maxScore } = req.query;
    const filter = {};

    if (department) filter.department = { $regex: department, $options: 'i' };
    if (name) filter.name = { $regex: name, $options: 'i' };
    if (skill) filter.skills = { $in: [new RegExp(skill, 'i')] };
    if (minScore) filter.performanceScore = { ...filter.performanceScore, $gte: Number(minScore) };
    if (maxScore) filter.performanceScore = { ...filter.performanceScore, $lte: Number(maxScore) };

    const employees = await Employee.find(filter).sort({ performanceScore: -1 });
    res.json(employees);
  } catch (error) {
    next(error);
  }
};

exports.updateEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const updates = req.body;
    Object.assign(employee, updates);
    const updatedEmployee = await employee.save();

    res.json(updatedEmployee);
  } catch (error) {
    next(error);
  }
};

exports.deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    await employee.deleteOne();
    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    next(error);
  }
};
