# 🧠 SummarAI

[![GitHub](https://img.shields.io/badge/GitHub-tushar--alt-blue?logo=github)](https://github.com/tushar-alt)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-≥18-brightgreen?logo=node.js)](https://nodejs.org)

> **AI-powered text summarization** — Summarize any text, article, or document instantly using AI.

## ✨ Features

- 🤖 **AI-Powered** — Uses OpenAI GPT models for intelligent summarization
- 📝 **Multiple Styles** — Concise, detailed, or bullet-point summaries
- 🌍 **Multi-Language** — Summarize in any language
- 🔧 **Flexible Input** — CLI arguments, files, or stdin pipe
- 🔌 **Compatible** — Works with OpenAI, Ollama, and any compatible API
- ⚡ **Fast** — Get summaries in seconds
- 🔒 **Private** — Uses your own API key, no data stored

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/tushar-alt/summarizeai.git
cd summarizeai

# Install dependencies
npm install

# Link globally (optional)
npm link
```

### Setup

Set your OpenAI API key:

```bash
export OPENAI_API_KEY="your-api-key-here"
```

Or pass it directly with the `--api-key` flag.

### Usage

```bash
# Summarize text directly
summarizeai "Artificial intelligence is transforming industries worldwide..."

# Summarize a file
summarizeai --file article.txt

# Use bullet points style
summarizeai --style bullets "Your long text here..."

# Pipe input from another command
cat essay.txt | summarizeai --style detailed

# Summarize in Spanish
summarizeai --language Spanish "Your text here..."

# Use with local Ollama
summarizeai --endpoint http://localhost:11434/v1 --model llama2 "Your text..."
```

## 📋 Options

| Flag | Short | Description | Default |
|------|-------|-------------|---------|
| `--file <path>` | `-f` | Read text from a file | — |
| `--style <style>` | `-s` | Summary style | `concise` |
| `--language <lang>` | `-l` | Output language | `English` |
| `--api-key <key>` | `-k` | OpenAI API key | `$OPENAI_API_KEY` |
| `--model <model>` | `-m` | Model to use | `gpt-3.5-turbo` |
| `--endpoint <url>` | `-e` | Custom API endpoint | — |
| `--quiet` | `-q` | Suppress status messages | `false` |
| `--help` | `-h` | Show help | — |
| `--version` | `-v` | Show version | — |

## 🎨 Summary Styles

### Concise (default)
```bash
summarizeai --style concise "Your text..."
```
Brief 2-3 sentence summary focusing on key points.

### Detailed
```bash
summarizeai --style detailed "Your text..."
```
Comprehensive summary covering all important points and context.

### Bullets
```bash
summarizeai --style bullets "Your text..."
```
Structured bullet-point list of key takeaways.

## 🔧 Programmatic Usage

```javascript
import { createSummarizer, STYLES } from 'summarizeai';

const summarizer = createSummarizer({
  apiKey: process.env.OPENAI_API_KEY,
  model: 'gpt-3.5-turbo',
});

const summary = await summarizer.summarize(
  'Your long text here...',
  { style: STYLES.BULLETS, language: 'English' }
);

console.log(summary);
```

## 🔌 Using with Local AI (Ollama)

```bash
# Start Ollama
ollama serve

# Summarize using local model
summarizeai --endpoint http://localhost:11434/v1 --model llama2 "Your text..."
```

## 📁 Project Structure

```
summarizeai/
├── 📄 package.json          # Project configuration
├── 📖 README.md             # This file
├── 📜 LICENSE               # MIT License
├── 🚫 .gitignore            # Git ignore rules
├── 📂 src/
│   ├── 📄 index.js          # Main entry point (exports)
│   ├── 📄 cli.js            # CLI interface
│   └── 📄 summarizer.js     # Core summarization engine
└── 📂 test/
    └── 📄 test.js           # Basic tests
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Author

**Tushar** — [@tushar-alt](https://github.com/tushar-alt)

---

<p align="center">
  Made with ❤️ and AI
</p>
