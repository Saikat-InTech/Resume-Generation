import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// 1. Interview report schema
const interviewReportSchema = z.object({
  matchScore: z.number().min(0).max(100),
  technicalQuestions: z
    .array(
      z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string(),
      }),
    )
    .min(1),

  behavioralQuestions: z
    .array(
      z.object({
        question: z.string(),
        intention: z.string(),
        answer: z.string(),
      }),
    )
    .min(1),

  skillGaps: z.array(
    z.object({
      skill: z.string(),
      severity: z.enum(["low", "medium", "high"]),
    }),
  ),

  preparationPlan: z
    .array(
      z.object({
        day: z.number().int().min(1).max(7),
        focus: z.string(),
        tasks: z.array(z.string()).min(1),
      }),
    )
    .length(7),
});

// 2. Generate interview report
async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  try {
    // Validate input
    if (
      !resume?.trim() ||
      !selfDescription?.trim() ||
      !jobDescription?.trim()
    ) {
      throw new Error(
        "Resume, self-description and job description are required.",
      );
    }

    // Create prompt
    const prompt = `
You are an expert technical interviewer and career coach.

Analyze the candidate's information and generate a personalized interview preparation report.

RESUME:
${resume}

SELF DESCRIPTION:
${selfDescription}

JOB DESCRIPTION:
${jobDescription}

REQUIREMENTS:

1. TECHNICAL QUESTIONS:
- Generate exactly 10 relevant technical questions.
- Include beginner, intermediate and advanced questions.
- Consider the candidate's actual skills and projects.
- Each question must include:
  question, intention, answer.

2. BEHAVIORAL QUESTIONS:
- Generate exactly 5 relevant behavioral questions.
- Use the STAR method where appropriate.
- Each question must include:
  question, intention, answer.
- Answers should sound natural and realistic.

3. SKILL GAPS:
- Identify missing or weak skills based on the job description.
- Do not invent candidate experience.
- Each item must include:
  skill, severity (low, medium, high).

4. PREPARATION PLAN:
- Generate exactly 7 days.
- Prioritize important skill gaps.
- Each day must include:
  day, focus, tasks.
- Tasks must be practical and achievable.

IMPORTANT:
- Every technical and behavioral question must be an object.
- Never return questions as simple strings.
- Never omit intention or answer.
- Use the candidate's actual background.
- Return only valid JSON matching the provided schema.
`;

    // Call Gemini API
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: z.toJSONSchema(interviewReportSchema),
      },
    });

    // Check empty response
    if (!response.text) {
      throw new Error("Gemini returned an empty response.");
    }

    // Log raw response for debugging
    // console.log("RAW GEMINI RESPONSE:");
    // console.log(response.text);

    // Parse JSON
    const result = JSON.parse(response.text);

    // Validate response using Zod
    const validatedResult = interviewReportSchema.safeParse(result);

    if (!validatedResult.success) {
      console.error("ZOD VALIDATION ERRORS:", validatedResult.error.issues);

      throw new Error("Gemini response does not match the expected schema.");
    }

    // Return validated data
    return validatedResult.data;
  } catch (error) {
    console.error("Interview Report Generation Error:", error);
    throw error;
  }
}

export default generateInterviewReport;
