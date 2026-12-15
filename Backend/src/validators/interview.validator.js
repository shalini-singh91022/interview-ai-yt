const { z } = require("zod")

const generateReportSchema = z.object({
    jobDescription: z
        .string()
        .trim()
        .min(1, "Job description is required")
        .max(5000, "Job description must be under 5000 characters"),
    selfDescription: z.string().trim().optional()
})

module.exports = { generateReportSchema }