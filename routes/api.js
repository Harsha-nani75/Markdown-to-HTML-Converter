const express = require('express');
const router = express.Router();
const { convertMarkdownToHtml, validateMarkdown } = require('../utils/markdownParser');
const logger = require('../utils/logger');

/**
 * POST /api/convert
 * Convert markdown to HTML
 */
router.post('/convert', async (req, res, next) => {
  try {
    const { markdown } = req.body;
    
    // Validate input
    if (!validateMarkdown(markdown)) {
      return res.status(400).json({
        success: false,
        message: 'Markdown content is required and must be a non-empty string'
      });
    }

    logger.info('Converting markdown to HTML', { length: markdown.length });
    
    // Convert markdown to HTML
    const html = convertMarkdownToHtml(markdown);
    
    res.json({
      success: true,
      data: {
        html,
        originalMarkdown: markdown,
        convertedAt: new Date().toISOString()
      }
    });
    
  } catch (error) {
    logger.error('Markdown conversion failed:', error.message);
    next(error);
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    data: {
      status: 'OK',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      version: process.env.npm_package_version || '1.0.0'
    }
  });
});

module.exports = router;
