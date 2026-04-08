import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set worker for pdf.js (uses local bundled worker)
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export const parseFileContent = async (file) => {
  if (!file) throw new Error("No file provided");

  const ext = file.name.split('.').pop().toLowerCase();

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    if (ext === 'txt' || ext === 'csv' || ext === 'json' || ext === 'md' || ext === 'html') {
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject("Error reading text file");
      reader.readAsText(file);
    } 
    else if (ext === 'pdf') {
      reader.onload = async (e) => {
        try {
          const typedarray = new Uint8Array(e.target.result);
          const pdf = await pdfjsLib.getDocument(typedarray).promise;
          let text = '';
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const strings = content.items.map(item => item.str);
            text += strings.join(' ') + '\n\n';
          }
          resolve(text.trim());
        } catch (err) {
          reject("Could not parse PDF: " + err.message);
        }
      };
      reader.onerror = () => reject("Error loading PDF");
      reader.readAsArrayBuffer(file);
    } 
    else if (ext === 'docx') {
      reader.onload = async (e) => {
        try {
          const arrayBuffer = e.target.result;
          const result = await mammoth.extractRawText({ arrayBuffer });
          resolve(result.value);
        } catch (err) {
          reject("Could not parse DOCX: " + err.message);
        }
      };
      reader.onerror = () => reject("Error loading DOCX");
      reader.readAsArrayBuffer(file);
    } 
    else {
      reject(`Unsupported file type: .${ext}`);
    }
  });
};
