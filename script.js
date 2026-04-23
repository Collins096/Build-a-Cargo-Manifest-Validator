const normalizeUnits = (manifest) => {
    if (manifest.unit === "lb") {
      return {
        ...manifest,
        weight: manifest.weight * 0.45,
        unit: "kg"
      };
    } else {
      return {
        ...manifest
      };
    }
  };
  
  const validateManifest = (manifest) => {
    const errors = {};
  
    // Step 2: containerId
    if (!manifest.hasOwnProperty("containerId")) {
      errors.containerId = "Missing";
    } else if (
      typeof manifest.containerId !== "number" ||
      !Number.isInteger(manifest.containerId) ||
      manifest.containerId <= 0
    ) {
      errors.containerId = "Invalid";
    }
  
    // Step 3: destination
    if (!manifest.hasOwnProperty("destination")) {
      errors.destination = "Missing";
    } else if (
      typeof manifest.destination !== "string" ||
      manifest.destination.trim() === ""
    ) {
      errors.destination = "Invalid";
    }
  
  // weight validation
  if (!manifest.hasOwnProperty("weight")) {
    errors.weight = "Missing";
  } else if (
    typeof manifest.weight !== "number" ||
    Number.isNaN(manifest.weight) ||
    manifest.weight <= 0
  ) {
    errors.weight = "Invalid";
  }
  
    // unit
    if (!manifest.hasOwnProperty("unit")) {
      errors.unit = "Missing";
    } else if (
      manifest.unit !== "kg" &&
      manifest.unit !== "lb"
    ) {
      errors.unit = "Invalid";
    }
  
      // hazmat validation
    if (!manifest.hasOwnProperty("hazmat")) {
      errors.hazmat = "Missing";
    } else if (typeof manifest.hazmat !== "boolean") {
      errors.hazmat = "Invalid";
    }
  
    return errors;
  };
  
  const processManifest = (manifest) => {
    const errors = validateManifest(manifest);
  
    if (Object.keys(errors).length === 0) {
  
      const normalized = normalizeUnits(manifest);
  
      console.log(`Validation success: ${manifest.containerId}`);
      console.log(`Total weight: ${normalized.weight} kg`);
  
    } else {
  
      console.log(`Validation error: ${manifest.containerId}`);
      console.log(errors);
  
    }
  };