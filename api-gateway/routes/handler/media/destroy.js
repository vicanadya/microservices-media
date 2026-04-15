const axios = require("axios");

const MEDIA_SERVICE = "http://localhost:8080";

module.exports = async (req, res) => {
  try {
    const response = await axios.delete(
      `${MEDIA_SERVICE}/media/${req.params.id}`
    );

    return res.json(response.data);

  } catch (error) {
    console.log("ERROR DELETE MEDIA:", error.message);

    return res.status(500).json({
      status: "error",
      message: "service media unavailable"
    });
  }
};