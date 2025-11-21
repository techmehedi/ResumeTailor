/**
 * Cohere API helper for improving resume bullets
 * Handles communication with Cohere Chat API using the Command model
 */

import { CohereClientV2 } from "cohere-ai";

// Type definition for the improved bullet results
export type ImproveResult = {
  bullet1: string;
  bullet2: string;
  summaryLine: string;
  raw: string;
};

// System prompt for the Cohere model
const SYSTEM_PROMPT =
  "You are an assistant that helps software engineering students tailor resume bullets to specific job descriptions. Given a current bullet and a job description, rewrite the bullet with clear, concise, metric driven language and keep it truthful. Do not invent achievements. Return two improved bullet versions and one short resume summary line.";

/**
 * Creates a Cohere client instance
 * @throws Error if COHERE_API_KEY is not set
 */
function createCohereClient(): CohereClientV2 {
  const apiKey = process.env.COHERE_API_KEY;
  if (!apiKey) {
    throw new Error("COHERE_API_KEY environment variable is not set");
  }
  return new CohereClientV2({
    token: apiKey,
  });
}

/**
 * Improves a resume bullet based on a job description using Cohere AI
 * @param bullet - The current resume bullet to improve
 * @param jobDescription - The job description to tailor the bullet to
 * @returns Promise resolving to ImproveResult with two improved bullets and a summary line
 */
export async function improveBullet(
  bullet: string,
  jobDescription: string
): Promise<ImproveResult> {
  const cohere = createCohereClient();

  const userMessage = `Job description:\n${jobDescription}\n\nCurrent bullet:\n${bullet}\n\nRespond ONLY with JSON in the format: {"bullet1": "...", "bullet2": "...", "summaryLine": "..."}`;

  const response = await cohere.chat({
    model: "command-a-03-2025",
    messages: [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: userMessage,
      },
    ],
  });

  // Extract text from response
  const rawText = response.message?.content?.[0]?.text || "";
  
  // Try to parse JSON from the response
  try {
    // Attempt to extract JSON from the response (handle cases where there might be extra text)
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    const jsonText = jsonMatch ? jsonMatch[0] : rawText;
    const parsed = JSON.parse(jsonText);

    return {
      bullet1: parsed.bullet1 || "",
      bullet2: parsed.bullet2 || "",
      summaryLine: parsed.summaryLine || "",
      raw: rawText,
    };
  } catch (error) {
    // If JSON parsing fails, return the raw text with empty structured fields
    // The API route will handle this gracefully
    return {
      bullet1: "",
      bullet2: "",
      summaryLine: "",
      raw: rawText,
    };
  }
}

