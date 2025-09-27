const app = require('./app');
const config = require('../config');
const logger = require('../utils/logger');

// Start server
const server = app.listen(config.server.port, config.server.host, () => {
  logger.info(`🚀 Markdown to HTML Converter server running on http://${config.server.host}:${config.server.port}`);
  logger.info(`📝 Open your browser and navigate to http://${config.server.host}:${config.server.port} to use the converter`);
  logger.info(`🌍 Environment: ${config.server.env}`);
});

// Handle server errors
server.on('error', (error) => {
  if (error.syscall !== 'listen') {
    throw error;
  }

  const bind = typeof config.server.port === 'string' 
    ? 'Pipe ' + config.server.port 
    : 'Port ' + config.server.port;

  switch (error.code) {
    case 'EACCES':
      logger.error(`${bind} requires elevated privileges`);
      process.exit(1);
      break;
    case 'EADDRINUSE':
      logger.error(`${bind} is already in use`);
      process.exit(1);
      break;
    default:
      throw error;
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down server gracefully');
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down server gracefully');
  server.close(() => {
    logger.info('Server closed');
    process.exit(0);
  });
});

module.exports = server;
