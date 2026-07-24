
function modifiedCipher(text, key, isEncrypt) {
  if (!key) return "Error: Please enter a Secret Key.";
  if (!text) return "";

  const START = 32; 
  const END = 126;   
  const RANGE = END - START + 1; 

  let result = "";

  for (let i = 0; i < text.length; i++) {
    let charCode = text.charCodeAt(i);

    if (charCode >= START && charCode <= END) {
      let keyChar = key[i % key.length];
      let keyShift = keyChar.charCodeAt(0);
      
      let totalShift = (keyShift + i) % RANGE;

      let normalizedCode = charCode - START;
      let newNormalizedCode;

      if (isEncrypt) {
        newNormalizedCode = (normalizedCode + totalShift) % RANGE;
      } else {
        newNormalizedCode = (normalizedCode - totalShift + RANGE) % RANGE;
      }

      result += String.fromCharCode(newNormalizedCode + START);
    } else {
      result += text[i];
    }
  }

  return result;
}

function processText(action) {
  const input = document.getElementById("inputText").value;
  const key = document.getElementById("secretKey").value;
  const outputElement = document.getElementById("outputText");

  const isEncrypt = action === 'encrypt';
  const result = modifiedCipher(input, key, isEncrypt);

  outputElement.textContent = result;
}

 document.addEventListener("DOMContentLoaded", () => {
  const encryptBtn = document.getElementById("encryptBtn");
  const decryptBtn = document.getElementById("decryptBtn");

  encryptBtn.addEventListener("click", () => processText('encrypt'));
  decryptBtn.addEventListener("click", () => processText('decrypt'));
});