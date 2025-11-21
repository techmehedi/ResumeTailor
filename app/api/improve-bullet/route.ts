/**
 * API route for improving resume bullets using Cohere AI
 * Accepts POST requests with bullet and jobDescription, returns improved versions
 */

import { NextRequest, NextResponse } from "next/server";
import { improveBullet } from "@/lib/cohere";

// Type for the request body
type RequestBody = {
  bullet: string;
  jobDescription: string;
};

/**
 * POST handler for /api/improve-bullet
 * Validates input, calls Cohere API, and returns improved bullets
 */
export async function POST(request: NextRequest) {
  try {
    // Validate API key exists
    if (!process.env.COHERE_API_KEY) {
      console.error("COHERE_API_KEY is not set");
      return NextResponse.json(
        { error: "Server configuration error. Please contact support." },
        { status: 500 }
      );
    }

    // Parse and validate request body
    const body: RequestBody = await request.json();
    const { bullet, jobDescription } = body;

    if (!bullet || !bullet.trim()) {
      return NextResponse.json(
        { error: "bullet is required and cannot be empty" },
        { status: 400 }
      );
    }

    if (!jobDescription || !jobDescription.trim()) {
      return NextResponse.json(
        { error: "jobDescription is required and cannot be empty" },
        { status: 400 }
      );
    }

    // Call Cohere API
    const result = await improveBullet(bullet.trim(), jobDescription.trim());

    // Check if we got valid results (JSON parsing might have failed)
    if (!result.bullet1 && !result.bullet2 && !result.summaryLine) {
      // If all fields are empty, the JSON parsing likely failed
      return NextResponse.json(
        {
          error: "Failed to parse response from AI. Please try again.",
          raw: result.raw,
        },
        { status: 500 }
      );
    }

    // Return successful response
    return NextResponse.json({
      bullet1: result.bullet1,
      bullet2: result.bullet2,
      summaryLine: result.summaryLine,
      raw: result.raw,
    });
  } catch (error) {
    // Log error for debugging
    console.error("Error in improve-bullet API route:", error);

    // Return generic error message to client
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

