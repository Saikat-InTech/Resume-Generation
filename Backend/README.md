# Interview report generation

Run `npm ci` from `Backend` and set `GEMINI_API_KEY` before importing the report service. Call its default export, `generateInterviewReport`, with an object containing three nonempty strings named `resume`, `selfDescription`, and `jobDescription`.

To change the report format, edit `interviewReportSchema` in `src/services/ai.service.js`. The service uses Zod 4’s `z.toJSONSchema()` to send the field names and nested types to Gemini, then validates the reply against the same schema.
