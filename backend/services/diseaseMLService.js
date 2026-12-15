const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const ML_ROOT = path.resolve(
  __dirname,
  "../../ml/disease_detection"
);

const winVenvPython = path.join(
  ML_ROOT,
  ".venv",
  "Scripts",
  "python.exe"
);

const linuxVenvPython = path.join(
  ML_ROOT,
  ".venv",
  "bin",
  "python"
);

const PYTHON_PATH = fs.existsSync(winVenvPython)
  ? winVenvPython
  : fs.existsSync(linuxVenvPython)
  ? linuxVenvPython
  : "python3";

const PREDICT_SCRIPT = path.join(
  ML_ROOT,
  "scripts",
  "predict_api.py"
);

const predictDisease = (imagePath) => {
  return new Promise((resolve, reject) => {
    const python = spawn(
      PYTHON_PATH,
      [
        PREDICT_SCRIPT,
        imagePath,
      ],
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
          `Failed to start Python ML process: ${error.message}`
        )
      );
    });

    python.on("close", (code) => {
      if (code !== 0) {
        reject(
          new Error(
            errorOutput ||
              `ML process exited with code ${code}`
          )
        );
        return;
      }

      try {
        const result = JSON.parse(
          output.trim()
        );
        resolve(result);
      } catch (error) {
        reject(
          new Error(
            `Invalid ML response: ${output}`
          )
        );
      }
    });
  });
};

module.exports = {
  predictDisease,
};