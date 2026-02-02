const express = require('express');
const axios = require('axios');
const { protect } = require('../middleware/auth');
const Plan = require('../models/Plan');

const router = express.Router();

// Middleware to protect plans routes
router.use(protect);

// Generate study plan using Gemini
router.post('/generate', async (req, res) => {
  try {
    const { subject, duration, level, goals } = req.body;

    // Validation
    if (!subject || !duration || !level || !goals) {
      return res.status(400).json({
        success: false,
        message: 'Please provide subject, duration, level, and goals',
      });
    }

    // Build prompt for Gemini
    const prompt = `You are an expert educational curriculum designer. Generate a ${duration}-day study plan for learning ${subject} at ${level} level.

Learning goals:
${goals}

IMPORTANT: You MUST respond ONLY with a valid JSON object, nothing else. No markdown, no explanations, no extra text.

The JSON must have this exact structure:
{
  "title": "string - descriptive title for the study plan",
  "overview": "string - brief overview of the plan",
  "schedule": [
    {
      "day": number,
      "topic": "string - topic to learn",
      "task": "string - specific task/exercise",
      "resource": "string - recommended resource or book"
    }
  ]
}

Create a schedule for ${duration} days with clear progression from basics to advanced concepts.`;

    // Call Gemini API using REST
    const geminiResponse = await axios.post(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${process.env.GOOGLE_AI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 4000,
        },
      }
    );

    // Extract text from Gemini response
    const generatedText =
      geminiResponse.data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!generatedText) {
      return res.status(500).json({
        success: false,
        message: 'Failed to generate plan from Gemini API',
      });
    }

    // Parse JSON from the response
    let planData;
    try {
      // Try to extract JSON from the response (in case there's extra text)
      const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      planData = JSON.parse(jsonMatch[0]);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError.message);
      return res.status(500).json({
        success: false,
        message: 'Failed to parse Gemini response as JSON',
        error: parseError.message,
      });
    }

    // Validate required fields
    if (!planData.title || !planData.overview || !Array.isArray(planData.schedule)) {
      return res.status(500).json({
        success: false,
        message: 'Invalid plan structure from Gemini API',
      });
    }

    // Create and save plan to MongoDB
    const plan = await Plan.create({
      userId: req.userId,
      title: planData.title,
      overview: planData.overview,
      schedule: planData.schedule,
    });

    res.status(201).json({
      success: true,
      message: 'Study plan generated successfully',
      plan: {
        id: plan._id,
        title: plan.title,
        overview: plan.overview,
        schedule: plan.schedule,
        createdAt: plan.createdAt,
      },
    });
  } catch (error) {
    console.error('Plan Generation Error:', error.message);

    // Handle Gemini API errors
    if (error.response?.status === 401) {
      return res.status(401).json({
        success: false,
        message: 'Invalid Google AI API key',
      });
    }

    if (error.response?.status === 429) {
      return res.status(429).json({
        success: false,
        message: 'Too many requests to Gemini API. Please try again later.',
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error generating study plan',
      error: error.message,
    });
  }
});

// Get all plans for current user
router.get('/', async (req, res) => {
  try {
    const plans = await Plan.find({ userId: req.userId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      plans,
    });
  } catch (error) {
    console.error('Fetch Plans Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching plans',
      error: error.message,
    });
  }
});

// Get a single plan by ID
router.get('/:planId', async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.planId);

    if (!plan) {
      return res.status(404).json({
        success: false,
        message: 'Plan not found',
      });
    }

    // Check if user owns this plan
    if (plan.userId.toString() !== req.userId) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this plan',
      });
    }

    res.status(200).json({
      success: true,
      plan,
    });
  } catch (error) {
    console.error('Fetch Plan Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Error fetching plan',
      error: error.message,
    });
  }
});

module.exports = router;
