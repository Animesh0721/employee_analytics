const axios = require('axios');

const buildPrompt = ({ employees, targetEmployee, type, prompt }) => {
  const employeeSummary = employees
    .slice(0, 8)
    .map((emp) => `- ${emp.name}, ${emp.department}, score ${emp.performanceScore}, ${emp.experience} years, skills: ${emp.skills.join(', ')}`)
    .join('\n');

  const intro = `You are an HR analytics assistant. Provide actionable guidance for employee performance, promotion, training, and ranking.`;
  const targetText = targetEmployee
    ? `Focus on ${targetEmployee.name} from ${targetEmployee.department} with score ${targetEmployee.performanceScore} and skills ${targetEmployee.skills.join(', ')}.`
    : 'Provide insights for the whole employee group.';
  const typeText = `Goal: ${type === 'promotion' ? 'recommend promotion candidates' : type === 'training' ? 'suggest training and improvement areas' : type === 'feedback' ? 'generate performance feedback' : 'rank employees and improve skills' }.`;
  const customPrompt = prompt ? `Custom request: ${prompt}` : '';

  return `${intro}
${typeText}
${targetText}
Employee summary:
${employeeSummary}
${customPrompt}
Please return the response in clear bullet points and highlight top employees, training suggestions, promotion candidates, and skill development needs.`;
};

exports.getRecommendation = async ({ employees, targetEmployee, type, prompt }) => {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error('OpenRouter API key is not configured');
  }

  const userPrompt = buildPrompt({ employees, targetEmployee, type, prompt });

  const response = await axios.post(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      model: 'openai/gpt-5.2',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful AI assistant for HR performance analytics.',
        },
        {
          role: 'user',
          content: userPrompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 700,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  );

  const aiMessage = response.data?.choices?.[0]?.message?.content || 'No recommendation available.';
  return aiMessage;
};
