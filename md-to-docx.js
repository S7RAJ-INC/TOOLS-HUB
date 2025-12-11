const { exec } = require('child_process');

const inputPath = 'README.md';
const outputPath = 'README.docx';

exec(`pandoc "${inputPath}" -o "${outputPath}"`, (error, stdout, stderr) => {
  if (error) {
    console.error(`Error: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`stderr: ${stderr}`);
    return;
  }
  console.log(`Conversion complete: ${outputPath}`);
});