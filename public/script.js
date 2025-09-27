// DOM elements
const markdownEditor = document.getElementById('markdownEditor');
const htmlPreview = document.getElementById('htmlPreview');
const clearBtn = document.getElementById('clearBtn');
const sampleBtn = document.getElementById('sampleBtn');
const copyHtmlBtn = document.getElementById('copyHtmlBtn');
const downloadBtn = document.getElementById('downloadBtn');

// State
let currentHtml = '';
let isConverting = false;

// Sample markdown content
const sampleMarkdown = `# Welcome to Markdown to HTML Converter

This is a **powerful** tool that converts your Markdown text to HTML in real-time!

## Features

- **Real-time conversion** - See changes instantly
- **Syntax highlighting** - Beautiful code blocks
- **Copy to clipboard** - Easy HTML export
- **Download support** - Save as HTML file
- **Responsive design** - Works on all devices

## Text Formatting

You can use various text formatting options:

- **Bold text** using \`**bold**\`
- *Italic text* using \`*italic*\`
- \`Inline code\` using backticks
- ~~Strikethrough~~ using \`~~text~~\`

## Code Blocks

Here's a JavaScript example:

\`\`\`javascript
function convertMarkdown(markdown) {
    const html = marked(markdown);
    return html;
}

// Usage
const result = convertMarkdown('# Hello World!');
console.log(result);
\`\`\`

## Lists

### Unordered List
- First item
- Second item
  - Nested item
  - Another nested item
- Third item

### Ordered List
1. First step
2. Second step
3. Third step

## Links and Images

[Visit our GitHub repository](https://github.com)

![Sample Image](https://via.placeholder.com/400x200/667eea/ffffff?text=Sample+Image)

## Blockquotes

> This is a blockquote. It can contain multiple lines and is great for highlighting important information or quotes.

## Tables

| Feature | Description | Status |
|---------|-------------|--------|
| Real-time | Instant conversion | ✅ |
| Syntax Highlighting | Code blocks | ✅ |
| Export | Copy/Download | ✅ |

## Horizontal Rule

---

**Happy converting!** 🚀`;

// Event listeners
markdownEditor.addEventListener('input', debounce(convertMarkdown, 300));
clearBtn.addEventListener('click', clearEditor);
sampleBtn.addEventListener('click', loadSample);
copyHtmlBtn.addEventListener('click', copyHtml);
downloadBtn.addEventListener('click', downloadHtml);

// Initialize
loadSample();

// Functions
async function convertMarkdown() {
    const markdown = markdownEditor.value;
    
    if (!markdown.trim()) {
        showPlaceholder();
        return;
    }

    if (isConverting) return;
    
    isConverting = true;
    showLoading();

    try {
        const response = await fetch('/api/convert', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ markdown })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
        // Debug logging
        console.log('API Response:', data);
        
        // Handle API response structure
        if (data.success && data.data && data.data.html) {
            currentHtml = data.data.html;
            displayHtml(data.data.html);
        } else {
            console.error('Invalid response format:', data);
            throw new Error('Invalid response format from server');
        }
        
    } catch (error) {
        console.error('Conversion error:', error);
        showError(`Failed to convert markdown: ${error.message}`);
    } finally {
        isConverting = false;
    }
}

function displayHtml(html) {
    console.log('Displaying HTML:', html);
    htmlPreview.innerHTML = html;
    htmlPreview.classList.remove('placeholder');
    
    // Re-run syntax highlighting for any code blocks
    if (typeof Prism !== 'undefined') {
        Prism.highlightAll();
    }
}

function showPlaceholder() {
    htmlPreview.innerHTML = `
        <div class="placeholder">
            <i class="fas fa-code"></i>
            <p>Your converted HTML will appear here</p>
        </div>
    `;
    htmlPreview.classList.add('placeholder');
    currentHtml = '';
}

function showLoading() {
    htmlPreview.innerHTML = `
        <div class="placeholder">
            <div class="loading"></div>
            <p>Converting...</p>
        </div>
    `;
    htmlPreview.classList.remove('placeholder');
}

function showError(message) {
    htmlPreview.innerHTML = `
        <div class="placeholder">
            <i class="fas fa-exclamation-triangle" style="color: #e53e3e;"></i>
            <p>${message}</p>
        </div>
    `;
    htmlPreview.classList.remove('placeholder');
}

function clearEditor() {
    markdownEditor.value = '';
    showPlaceholder();
    markdownEditor.focus();
}

function loadSample() {
    markdownEditor.value = sampleMarkdown;
    convertMarkdown();
}

async function copyHtml() {
    if (!currentHtml) {
        showMessage('No HTML to copy!', 'error');
        return;
    }

    try {
        await navigator.clipboard.writeText(currentHtml);
        showMessage('HTML copied to clipboard!', 'success');
        
        // Update button temporarily
        const originalText = copyHtmlBtn.innerHTML;
        copyHtmlBtn.innerHTML = '<i class="fas fa-check"></i> Copied!';
        copyHtmlBtn.style.background = '#48bb78';
        
        setTimeout(() => {
            copyHtmlBtn.innerHTML = originalText;
            copyHtmlBtn.style.background = '';
        }, 2000);
        
    } catch (error) {
        console.error('Copy failed:', error);
        showMessage('Failed to copy HTML. Please try again.', 'error');
    }
}

function downloadHtml() {
    if (!currentHtml) {
        showMessage('No HTML to download!', 'error');
        return;
    }

    try {
        // Create a complete HTML document
        const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Converted Markdown</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            color: #333;
        }
        h1, h2, h3, h4, h5, h6 {
            color: #2d3748;
            margin-top: 1.5em;
            margin-bottom: 0.5em;
        }
        h1 { font-size: 2rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.3em; }
        h2 { font-size: 1.5rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.3em; }
        code { background: #e2e8f0; padding: 2px 6px; border-radius: 4px; font-family: 'Monaco', monospace; color: #e53e3e; }
        pre { background: #2d3748; color: #e2e8f0; padding: 1em; border-radius: 6px; overflow-x: auto; }
        pre code { background: none; padding: 0; color: inherit; }
        blockquote { border-left: 4px solid #667eea; padding-left: 1em; margin: 1em 0; color: #4a5568; font-style: italic; }
        table { border-collapse: collapse; width: 100%; margin: 1em 0; }
        th, td { border: 1px solid #e2e8f0; padding: 0.5em; text-align: left; }
        th { background: #f7fafc; font-weight: 600; }
        hr { border: none; border-top: 2px solid #e2e8f0; margin: 2em 0; }
        a { color: #667eea; text-decoration: none; }
        a:hover { text-decoration: underline; }
    </style>
</head>
<body>
${currentHtml}
</body>
</html>`;

        const blob = new Blob([fullHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'converted-markdown.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        showMessage('HTML file downloaded!', 'success');
        
        // Update button temporarily
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = '<i class="fas fa-check"></i> Downloaded!';
        downloadBtn.style.background = '#48bb78';
        
        setTimeout(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.style.background = '';
        }, 2000);
        
    } catch (error) {
        console.error('Download failed:', error);
        showMessage('Failed to download HTML. Please try again.', 'error');
    }
}

function showMessage(message, type) {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    
    // Insert after header
    const header = document.querySelector('header');
    header.insertAdjacentElement('afterend', messageDiv);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 3000);
}

// Utility function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + Enter to convert
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        convertMarkdown();
    }
    
    // Ctrl/Cmd + K to clear
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        clearEditor();
    }
    
    // Ctrl/Cmd + L to load sample
    if ((e.ctrlKey || e.metaKey) && e.key === 'l') {
        e.preventDefault();
        loadSample();
    }
});

// Auto-save to localStorage
markdownEditor.addEventListener('input', () => {
    localStorage.setItem('markdown-content', markdownEditor.value);
});

// Load from localStorage on page load
window.addEventListener('load', () => {
    const saved = localStorage.getItem('markdown-content');
    if (saved && !markdownEditor.value) {
        markdownEditor.value = saved;
        if (saved.trim()) {
            convertMarkdown();
        }
    }
});
