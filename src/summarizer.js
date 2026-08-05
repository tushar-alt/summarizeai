/**
 * SummarAI - Core Summarization Engine
 *
 * Provides text summarization using OpenAI's API.
 * Supports multiple summarization styles: concise, detailed, bullet points.
 *
 * @module summarizer
 */

import OpenAI from 'openai';

/**
 * Available summarization styles
 */
export const STYLES = {
  CONCISE: 'concise',
  DETAILED: 'detailed',
  BULLETS: 'bullets',
};

/**
 * System prompts for each summarization style
 */
const SYSTEM_PROMPTS = {
  [STYLES.CONCISE]:
    'You are a concise summarizer. Provide a brief, clear summary in 2-3 sentences. Focus on the key points only.',
  [STYLES.DETAILED]:
    'You are a detailed summarizer. Provide a comprehensive summary covering all important points, context, and implications. Use clear paragraphs.',
  [STYLES.BULLETS]:
    'You are a structured summarizer. Provide the summary as a bullet-point list. Each bullet should be a key point or takeaway. Use markdown formatting.',
};

/**
 * Creates a SummarAI instance with the given configuration.
 *
 * @param {Object} config - Configuration object
 * @param {string} config.apiKey - OpenAI API key
 * @param {string} [config.model='gpt-3.5-turbo'] - Model to use for summarization
 * @param {string} [config.baseUrl] - Custom API base URL (for compatible endpoints)
 * @returns {Object} Summarizer instance with summarize method
 */
export function createSummarizer(config) {
  const { apiKey, model = 'gpt-3.5-turbo', baseUrl } = config;

  if (!apiKey) {
    throw new Error('API key is required. Set OPENAI_API_KEY environment variable or pass --api-key flag.');
  }

  // Initialize OpenAI client (works with any compatible endpoint)
  const client = new OpenAI({
    apiKey,
    ...(baseUrl && { baseURL: baseUrl }),
  });

  /**
   * Summarizes the given text using the specified style.
   *
   * @param {string} text - The text to summarize
   * @param {Object} options - Summarization options
   * @param {string} [options.style='concise'] - Summarization style (concise, detailed, bullets)
   * @param {string} [options.language='English'] - Output language
   * @returns {Promise<string>} The summarized text
   */
  async function summarize(text, options = {}) {
    const { style = STYLES.CONCISE, language = 'English' } = options;

    // Validate input
    if (!text || text.trim().length === 0) {
      throw new Error('No text provided for summarization.');
    }

    // Get the appropriate system prompt
    const systemPrompt = SYSTEM_PROMPTS[style] || SYSTEM_PROMPTS[STYLES.CONCISE];

    // Build the user message with language instruction
    const userMessage = `Summarize the following text in ${language}:\n\n${text}`;

    try {
      const response = await client.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage },
        ],
        temperature: 0.3,
        max_tokens: 1024,
      });

      return response.choices[0].message.content.trim();
    } catch (error) {
      if (error.status === 401) {
        throw new Error('Invalid API key. Please check your API key and try again.');
      }
      if (error.status === 429) {
        throw new Error('Rate limit exceeded. Please wait a moment and try again.');
      }
      throw new Error(`Summarization failed: ${error.message}`);
    }
  }

  return { summarize };
}
