const Employee = require('../models/Employee');
const aiService = require('../services/aiService');

exports.generateRecommendation = async (req, res, next) => {
  try {
    const { type, employeeId, prompt } = req.body;
    const employees = await Employee.find().sort({ performanceScore: -1 });
    const targetEmployee = employeeId ? await Employee.findById(employeeId) : null;

    const analysis = await aiService.getRecommendation({
      employees,
      targetEmployee,
      type: type || 'performance',
      prompt,
    });

    res.json({ analysis });
  } catch (error) {
    next(error);
  }
};
