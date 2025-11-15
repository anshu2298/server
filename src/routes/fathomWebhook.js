// Example payload expected from Zapier:
// {
//   "meeting_id": "mtng_123",
//   "meeting_title": "Sales Call",
//   "transcript": "Full transcript..."
// }

const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

/**
 * GET /webhook/fathom
 * Returns information about the webhook endpoint
 */
router.get("/fathom", (req, res) => {
  res.json({
    endpoint: "/webhook/fathom",
    method: "POST",
    description:
      "Webhook endpoint for receiving Fathom meeting summaries via Zapier",
    requiredHeaders: {
      "Content-Type": "application/json",
    },
    requiredBody: {
      meeting_id: "string",
      meeting_title: "string",
      transcript: "string",
    },
  });
});

/**
 * POST /webhook/fathom
 * Receives meeting summaries from Fathom AI via Zapier and stores them in Supabase
 */
router.post("/fathom", async (req, res) => {
  try {
    const { meeting_id, meeting_title, transcript } =
      req.body;

    // Validate required fields
    const requiredFields = {
      meeting_id,
      meeting_title,
      transcript,
    };

    const missingFields = Object.entries(requiredFields)
      .filter(
        ([_, value]) =>
          value === undefined || value === null
      )
      .map(([key]) => key);

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        error: `Missing required fields: ${missingFields.join(
          ", "
        )}`,
      });
    }

    // Insert into Supabase
    const { data, error } = await supabase
      .from("meetings")
      .insert({
        meeting_id: String(meeting_id),
        meeting_title: String(meeting_title),
        transcript: String(transcript),
        created_at: new Date().toISOString(),
      })
      .select();

    if (error) {
      console.error("Supabase insertion error:", error);
      return res.status(500).json({
        success: false,
        error: "Failed to store meeting data",
        details: error.message,
      });
    }

    console.log(
      `Successfully stored meeting: ${meeting_id} - ${meeting_title}`
    );

    return res.status(200).json({
      success: true,
      data: data[0],
    });
  } catch (error) {
    console.error("Webhook processing error:", error);
    return res.status(500).json({
      success: false,
      error: "Internal server error",
      details: error.message,
    });
  }
});

module.exports = router;
