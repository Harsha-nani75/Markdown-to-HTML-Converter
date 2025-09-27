# Markdown to HTML Converter

A beautiful, real-time Markdown to HTML converter built with Node.js and Express. Convert your Markdown text to HTML with a modern, responsive web interface.

## Features

- 🚀 **Real-time conversion** - See changes instantly as you type
- 🎨 **Beautiful UI** - Modern, responsive design with gradient backgrounds
- 📝 **Syntax highlighting** - Code blocks with proper syntax highlighting
- 📋 **Copy to clipboard** - Easy HTML export with one click
- 💾 **Download support** - Save converted HTML as a file
- 📱 **Responsive design** - Works perfectly on desktop, tablet, and mobile
- ⌨️ **Keyboard shortcuts** - Quick actions for power users
- 💾 **Auto-save** - Your content is automatically saved to localStorage
- 🎯 **Sample content** - Load example Markdown to get started quickly

## Supported Markdown Features

- **Headers** - H1 through H6 (# ## ### #### ##### ######)
- **Text formatting** - Bold, italic, strikethrough, inline code
- **Lists** - Ordered and unordered lists with nesting
- **Links** - `[text](url)` format
- **Images** - `![alt](url)` format
- **Code blocks** - Fenced code blocks with syntax highlighting
- **Blockquotes** - `>` quoted text
- **Tables** - Full table support
- **Horizontal rules** - `---` dividers
- **Line breaks** - Automatic line break conversion

## Installation

1. **Clone or download the project**
   ```bash
   git clone https://github.com/Harsha-nani75/Markdown-to-HTML-Converter
   cd Markdown-to-HTML-Converter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3001`

## Development

For development with auto-restart:

```bash
npm run dev
```

## Usage

1. **Type or paste** your Markdown text in the left editor
2. **See the preview** update in real-time on the right
3. **Copy HTML** using the copy button or keyboard shortcut
4. **Download** as an HTML file for offline use
5. **Load sample** content to see examples

## Keyboard Shortcuts

- `Ctrl/Cmd + Enter` - Convert markdown
- `Ctrl/Cmd + K` - Clear editor
- `Ctrl/Cmd + L` - Load sample content

## API Endpoints

### POST `/api/convert`
Convert Markdown to HTML

**Request:**
```json
{
  "markdown": "# Hello World!"
}
```

**Response:**
```json
{
  "html": "<h1>Hello World!</h1>",
  "originalMarkdown": "# Hello World!"
}
```

### GET `/api/health`
Health check endpoint

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Project Structure

```
├── src/                   # Source code
│   ├── app.js            # Express app configuration
│   └── server.js         # Server startup
├── routes/               # Route handlers
│   ├── index.js          # Main routes
│   └── api.js            # API routes
├── middleware/           # Custom middleware
│   ├── cors.js           # CORS configuration
│   └── errorHandler.js   # Error handling
├── utils/                # Utility functions
│   ├── markdownParser.js # Markdown conversion
│   └── logger.js         # Logging utility
├── config/               # Configuration
│   └── index.js          # App configuration
├── public/               # Frontend files
│   ├── index.html        # Main HTML page
│   ├── styles.css        # CSS styling
│   └── script.js         # Frontend JavaScript
├── package.json          # Dependencies and scripts
├── env.example           # Environment variables example
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Technologies Used

- **Backend:**
  - Node.js
  - Express.js
  - Marked (Markdown parser)
  - CORS middleware

- **Frontend:**
  - Vanilla JavaScript
  - CSS3 with Grid and Flexbox
  - Font Awesome icons
  - Prism.js for syntax highlighting

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Screenshots

The application features a beautiful gradient background with a clean, modern interface that includes:
- Split-pane layout with editor and preview
- Toolbar with action buttons
- Responsive design that works on all devices
- Syntax highlighting for code blocks
- Real-time conversion with smooth animations

---

**Happy converting!** 🚀
