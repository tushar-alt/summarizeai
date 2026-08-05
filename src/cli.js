#!/usr/bin/env node
/**
 * SummarAI - Command Line Interface
 *
 * CLI tool for summarizing text from stdin, files, or direct input.
 *
 * Usage:
 *   summarizeai "your text here"
 *   cat article.txt | summarizeai
 *   summarizeai --file article.txt --style bullets
 *
 * @module cli
 */

import { readFileSync, existsSync } from 'fs';
import { createSummarizer, STYLES } from './summarizer.js';

// ── ANSI Colors ──────────────────────────────────────────────────────────────
const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

// ── Helper Functions ─────────────────────────────────────────────────────────

/**
 * Prints the SummarAI banner to the console.
 */
function printBanner() {
  console.log(`
${colors.cyan}${colors.bold}╔═══════════════════════════════════════╗
║           🧠 SummarAI                 ║
║    AI-Powered Text Summarization      ║
╚═══════════════════════════════════════╝${colors.reset}
`);
}

/**
 * Prints usage instructions.
 */
function printUsage() {
  console.log(`${colors.bold}Usage:${colors.reset}
  summarizeai [options] "text to summarize"
  echo "your text" | summarizeai [options]

${colors.bold}Options:${colors.reset}
  -f, --file <path>      Read text from a file
  -s, --style <style>    Summary style: concise, detailed, bullets (default: concise)
  -l, --language <lang>  Output language (default: English)
  -k, --api-key <key>    OpenAI API key (or set OPENAI_API_KEY env var)
  -m, --model <model>    Model to use (default: gpt-3.5-turbo)
  -e, --endpoint <url>   Custom API endpoint URL
  -q, --quiet            Suppress banner and status messages
  -h, --help             Show this help message
  -v, --version          Show version number

${colors.bold}Examples:${colors.reset}
  summarizeai "Artificial intelligence is transforming..."
  summarizeai --file article.txt --style bullets
  cat essay.txt | summarizeai --style detailed --language Spanish
  summarizeai --endpoint http://localhost:11434/v1 "Local AI summary"
`);
}

/**
 * Parses command-line arguments into an options object.
 *
 * @param {string[]} args - Raw process arguments
 * @returns {Object} Parsed options
 */
function parseArgs(args) {
  const options = {
    text: '',
    file: null,
    style: STYLES.CONCISE,
    language: 'English',
    apiKey: null,
    model: 'gpt-3.5-turbo',
    endpoint: null,
    quiet: false,
    help: false,
    version: false,
  };

  let i = 0;
  while (i < args.length) {
    const arg = args[i];

    switch (arg) {
      case '-h':
      case '--help':
        options.help = true;
        break;
      case '-v':
      case '--version':
        options.version = true;
        break;
      case '-q':
      case '--quiet':
        options.quiet = true;
        break;
      case '-f':
      case '--file':
        options.file = args[++i];
        break;
      case '-s':
      case '--style':
        options.style = args[++i];
        break;
      case '-l':
      case '--language':
        options.language = args[++i];
        break;
      case '-k':
      case '--api-key':
        options.apiKey = args[++i];
        break;
      case '-m':
      case '--model':
        options.model = args[++i];
        break;
      case '-e':
      case '--endpoint':
        options.endpoint = args[++i];
        break;
      default:
        // Collect remaining args as text
        if (!arg.startsWith('-')) {
          options.text += (options.text ? ' ' : '') + arg;
        }
        break;
    }
    i++;
  }

  return options;
}

/**
 * Reads input from stdin (piped input).
 *
 * @returns {Promise<string>} The stdin content
 */
async function readStdin() {
  return new Promise((resolve, reject) => {
    let data = '';
    process.stdin.setEncoding('utf8');

    // Check if stdin has data (is piped)
    if (process.stdin.isTTY) {
      resolve('');
      return;
    }

    process.stdin.on('data', (chunk) => {
      data += chunk;
    });

    process.stdin.on('end', () => {
      resolve(data.trim());
    });

    process.stdin.on('error', reject);

    // Timeout after 5 seconds
    setTimeout(() => resolve(data.trim()), 5000);
  });
}

/**
 * Main CLI entry point.
 */
async function main() {
  const args = process.argv.slice(2);
  const options = parseArgs(args);

  // Handle help flag
  if (options.help) {
    printBanner();
    printUsage();
    process.exit(0);
  }

  // Handle version flag
  if (options.version) {
    console.log('1.0.0');
    process.exit(0);
  }

  // Show banner unless quiet
  if (!options.quiet) {
    printBanner();
  }

  // Get text from file, stdin, or direct argument
  let text = options.text;

  if (options.file) {
    // Read from file
    if (!existsSync(options.file)) {
      console.error(`${colors.red}Error: File not found: ${options.file}${colors.reset}`);
      process.exit(1);
    }
    text = readFileSync(options.file, 'utf8');
  } else if (!text) {
    // Try reading from stdin
    text = await readStdin();
  }

  // Validate we have text to summarize
  if (!text || text.trim().length === 0) {
    console.error(`${colors.red}Error: No text provided.${colors.reset}`);
    console.error(`${colors.dim}Provide text as an argument, from a file, or via stdin pipe.${colors.reset}`);
    console.error(`${colors.dim}Run 'summarizeai --help' for usage.${colors.reset}`);
    process.exit(1);
  }

  // Get API key from options or environment
  const apiKey = options.apiKey || process.env.OPENAI_API_KEY;

  try {
    // Show status unless quiet
    if (!options.quiet) {
      console.log(`${colors.dim}Summarizing with ${options.style} style using ${options.model}...${colors.reset}\n`);
    }

    // Create summarizer and process
    const summarizer = createSummarizer({
      apiKey,
      model: options.model,
      baseUrl: options.endpoint,
    });

    const summary = await summarizer.summarize(text, {
      style: options.style,
      language: options.language,
    });

    // Output the summary
    console.log(`${colors.green}${colors.bold}Summary:${colors.reset}\n`);
    console.log(summary);
    console.log('');
  } catch (error) {
    console.error(`${colors.red}Error: ${error.message}${colors.reset}`);
    process.exit(1);
  }
}

// Run the CLI
main();
