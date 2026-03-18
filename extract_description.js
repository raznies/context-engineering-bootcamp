const fs = require('fs');
const data = JSON.parse(fs.readFileSync('E:\\mine\\gemini\\contextEng_NOTEW\\video_info.json', 'utf16le'));
console.log(data.description);
