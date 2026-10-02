const { spawn } = require("child_process");
const path = require("path");

const ML_ROOT = path.resolve(
  __dirname,
  "../../ml/pest_detection"
);

// Use the project's Python environment equipped with PyTorch, Torchvision, and Pillow
const PYTHON_PATH = path.resolve(
  __dirname,
  "../../ml/disease_detection/.venv/Scripts/python.exe"
);

const PREDICT_SCRIPT = path.join(
  ML_ROOT,
  "scripts",
  "predict_api.py"
);

/**
 * Predicts pest from an image file using the SqueezeNet PyTorch ML vision model
 * @param {string} imagePath - Path to the uploaded image file
 * @returns {Promise<Object>} - Predicted pest class, confidence, safety guidelines, and top-3 candidates
 */
const predictPest = (imagePath) => {
  return new Promise((resolve, reject) => {
    const python = spawn(
      PYTHON_PATH,
      ["-u", PREDICT_SCRIPT, imagePath],
      {
        cwd: ML_ROOT,
      }
    );

    let output = "";
    let errorOutput = "";

    python.stdout.on("data", (data) => {
      output += data.toString();
    });

    python.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    python.on("error", (error) => {
      reject(
        new Error(
          `Failed to start Python Pest ML process: ${error.message}`
        )
      );
    });

    python.on("close", (code) => {
      if (code !== 0) {
        reject(
          new Error(
            errorOutput || `Pest ML process exited with code ${code}`
          )
        );
        return;
      }

      try {
        const result = JSON.parse(output.trim());
        resolve(result);
      } catch (error) {
        reject(
          new Error(`Invalid Pest ML JSON response: ${output}`)
        );
      }
    });
  });
};

module.exports = {
  predictPest,
};
