# 🚢 Cargo Manifest Validator (JavaScript)

This project demonstrates how to validate, normalize, and process cargo manifest objects using JavaScript. It focuses on real-world data handling including validation, transformation, and structured logging.

Each cargo manifest is an object with the following properties: containerId (positive integer), destination (non-empty string), weight (positive number that must also handle NaN cases), unit ("kg" or "lb"), and hazmat (boolean).

The system contains three main functions: normalizeUnits, validateManifest, and processManifest.

const normalizeUnits = (manifest) => {
  if (manifest.unit === "lb") {
    return {
      ...manifest,
      weight: manifest.weight * 0.45,
      unit: "kg"
    };
  } else {
    return { ...manifest };
  }
};

The normalizeUnits function converts weight from pounds to kilograms when needed and always returns a new object without mutating the original manifest.

const validateManifest = (manifest) => {
  const errors = {};

  if (!manifest.hasOwnProperty("containerId")) {
    errors.containerId = "Missing";
  } else if (
    typeof manifest.containerId !== "number" ||
    !Number.isInteger(manifest.containerId) ||
    manifest.containerId <= 0
  ) {
    errors.containerId = "Invalid";
  }

  if (!manifest.hasOwnProperty("destination")) {
    errors.destination = "Missing";
  } else if (
    typeof manifest.destination !== "string" ||
    manifest.destination.trim() === ""
  ) {
    errors.destination = "Invalid";
  }

  if (!manifest.hasOwnProperty("weight")) {
    errors.weight = "Missing";
  } else if (
    typeof manifest.weight !== "number" ||
    Number.isNaN(manifest.weight) ||
    manifest.weight <= 0
  ) {
    errors.weight = "Invalid";
  }

  if (!manifest.hasOwnProperty("unit")) {
    errors.unit = "Missing";
  } else if (
    manifest.unit !== "kg" &&
    manifest.unit !== "lb"
  ) {
    errors.unit = "Invalid";
  }

  if (!manifest.hasOwnProperty("hazmat")) {
    errors.hazmat = "Missing";
  } else if (typeof manifest.hazmat !== "boolean") {
    errors.hazmat = "Invalid";
  }

  return errors;
};

The validateManifest function checks for missing and invalid fields. It returns an empty object if the manifest is valid, otherwise it returns an object containing error messages where missing fields are marked as "Missing" and invalid fields are marked as "Invalid".

const processManifest = (manifest) => {
  const errors = validateManifest(manifest);

  if (Object.keys(errors).length === 0) {

    const normalized = normalizeUnits(manifest);

    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalized.weight} kg`);

  } else {

    console.log(`Validation error: ${manifest.containerId}`);
    console.log(validateManifest(manifest));

  }
};

The processManifest function coordinates the entire workflow. It first validates the manifest. If valid, it normalizes the weight and logs a success message followed by the total weight in kilograms. If invalid, it logs an error message with the containerId and then logs the full validation error object. Each case uses exactly two console.log statements.

Example usage:

processManifest({
  containerId: 1,
  destination: "Nairobi",
  weight: 100,
  unit: "lb",
  hazmat: false
});

This outputs:
Validation success: 1
Total weight: 45 kg

processManifest({
  containerId: -88,
  destination: "Soledad",
  weight: NaN
});

This outputs:
Validation error: -88
{ containerId: "Invalid", weight: "Invalid", unit: "Missing", hazmat: "Missing" }

Key concepts covered include object validation, handling missing versus invalid data, NaN checking using Number.isNaN(), object immutability using spread syntax, and building a simple data processing pipeline in JavaScript.