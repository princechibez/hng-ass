const express = require("express");
const router = express.Router();
const axios = require("axios");
const {
  Genderize_URL,
  Agify_URL,
  Nationalize_URL,
} = require("../constants/urls");

router.post("/profile", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({
        status: "error",
        message:
          "Bad Request: name query parameter is required and cannot be empty",
      });
    }

    if (typeof name !== "string") {
      return res.status(422).json({
        status: "error",
        message: "Unprocessable entity: name must be a string",
      });
    }

    Promise.all([
      axios.get(`${Genderize_URL}?name=${encodeURIComponent(name)}`),
      axios.get(`${Agify_URL}?name=${encodeURIComponent(name)}`),
      axios.get(`${Nationalize_URL}?name=${encodeURIComponent(name)}`),
    ])
      .then(([genderResponse, ageResponse, nationalityResponse]) => {
        console.log("Data fetched successfully from all APIs");
        console.log("Genderize API Response:", genderResponse.data);
        console.log("Agify API Response:", ageResponse.data);
        console.log("Nationalize API Response:", nationalityResponse.data);
      })
      .catch((error) => {
        console.log("Error fetching data from APIs:", error.message);
        return res.status(500).json({
          status: "error",
          message: "Error fetching data from external APIs",
        });
      });

    // const { gender, probability, count } = genderizeApi.data;

    // if (gender == null || count == 0) {
    //   return res.status(200).json({
    //     status: "error",
    //     message: "No Prediction available for the name provided",
    //   });
    // }

    // const sample_size = count;

    // const is_Confident = probability >= 0.7 && sample_size >= 100;

    // const processed_at = new Date().toISOString();

    // return res.status(200).json({
    //   status: "success",
    //   data: {
    //     name: name,
    //     gender: gender,
    //     probability: probability,
    //     sample_size: sample_size,
    //     is_confident: is_Confident,
    //     processed_at: processed_at,
    //   },
    // });
  } catch (error) {
    console.log("Error:", error.message);

    return res.status(500).json({
      status: "error",
      message: "internal server error",
    });
  }
});

module.exports = router;
