const axios = require("axios");

const MEDIA_SERVICE = "http://localhost:8080";

module.exports = async (req, res) => {
  try {
    console.log("BODY MASUK:", req.body);

    const response = await axios.post(
      `${MEDIA_SERVICE}/media`,
      req.body,
      {
        headers: {
          "Content-Type": "application/json"
        },
        timeout: 5000
      }
    );

    return res.json(response.data);

  } catch (error) {
    console.log("=== ERROR DETAIL ===");
    console.log("MESSAGE:", error.message);
    console.log("DATA:", error.response?.data);
    console.log("STATUS:", error.response?.status);

    return res.status(500).json({
      status: "error",
      message: error.response?.data?.message || error.message
    });
  }
};