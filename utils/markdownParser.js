const { marked } = require('marked');
const config = require('../config');

// Configure marked options
marked.setOptions(config.marked);

/**
 * Convert markdown text to HTML
 * @param {string} markdown - The markdown text to convert
 * @returns {string} - The converted HTML
 */
const convertMarkdownToHtml = (markdown) => {
  try {
    if (!markdown || typeof markdown !== 'string') {
      throw new Error('Invalid markdown input');
    }
    
    return marked(markdown);
  } catch (error) {
    console.error('Markdown conversion error:', error);
    throw new Error('Failed to convert markdown to HTML');
  }
};

/**
 * Validate markdown input
 * @param {string} markdown - The markdown text to validate
 * @returns {boolean} - Whether the markdown is valid
 */
const validateMarkdown = (markdown) => {
  return markdown && typeof markdown === 'string' && markdown.trim().length > 0;
};

module.exports = {
  convertMarkdownToHtml,
  validateMarkdown
};
