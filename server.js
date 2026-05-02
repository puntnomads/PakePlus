import express from "express";
import cors from "cors";
import { writeFile, copyFile } from "node:fs/promises";
import { Buffer } from "node:buffer";
import { fileURLToPath } from "url";
import path from "path";
import { exec } from 'node:child_process';
import { promisify } from 'node:util';

const execPromise = promisify(exec);

const app = express();

const corsOptions = {
  origin: "http://localhost:1420",
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "50mb" }));

async function saveBase64Image(base64Data, outputPath) {
  const buffer = Buffer.from(base64Data, "base64");
  try {
    await writeFile(outputPath, buffer);
    console.log(`File saved to ${outputPath}`);
  } catch (error) {
    console.error("Error saving file:", error);
  }
}

const getParentPath = () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);
  return path.resolve(dirname, "..");
};

app.put("/icon", async (req, res) => {
  const parentPath = getParentPath();
  try {
    saveBase64Image(
      req.body.icon,
      `${parentPath}/${req.body.repo}/${req.body.path}`,
    );
  } catch (error) {
    console.log("error: ", error);
  }
  res.json({ message: "Success" });
});

app.put("/contents", async (req, res) => {
  const parentPath = getParentPath();
  try {
    await saveBase64Image(
      req.body.content,
      `${parentPath}/${req.body.repo}/${req.body.path}`,
    );
  } catch (error) {
    console.log("error: ", error);
  }
  res.json({ message: "Success" });
});

app.put("/apk", async (req, res) => {
  const parentPath = getParentPath();
  const projectPath = `${parentPath}/${req.body.repo}`;
  const command = "pnpm pp:worker && ./gradlew assembleDebug --no-daemon";
  try {
    const { stdout, stderr } = await execPromise(command, { cwd: projectPath, encoding: "utf-8" });
    console.log(stdout);
  } catch (error) {
    console.log('error: ', error);
  }
  try {
    const apkPath = `${parentPath}/${req.body.repo}/${req.body.path}`;
    await copyFile(apkPath, `${parentPath}/app.debug`);
    console.log('File copied successfully!');
  } catch (error) {
    console.error('Error copying file:', error);
  }
  res.json({ message: "Success" });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
