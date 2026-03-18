const fs = require('fs');
const data = JSON.parse(fs.readFileSync('E:\\mine\\gemini\\contextEng_NOTEW\\video_info.json', 'utf16le'));
if (data.chapters) {
    data.chapters.forEach(c => {
        console.log(`[${c.start_time}] ${c.title}`);
    });
} else {
    console.log("No chapters found.");
}
