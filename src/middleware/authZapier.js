/**
 * Middleware to authenticate requests from Zapier
 * Validates the x-zapier-secret header against ZAPIER_SECRET env variable
 */
const authZapier = (req, res, next) => {
  const zapierSecret = req.headers["x-zapier-secret"];
  const expectedSecret = process.env.ZAPIER_SECRET;

  if (!expectedSecret) {
    console.error(
      "ZAPIER_SECRET not configured in environment"
    );
    return res.status(500).json({
      success: false,
      error: "Server configuration error",
    });
  }

  if (!zapierSecret || zapierSecret !== expectedSecret) {
    console.warn(
      "Unauthorized webhook attempt - invalid or missing secret"
    );
    return res.status(401).json({
      success: false,
      error: "Unauthorized",
    });
  }

  next();
};

module.exports = authZapier;
