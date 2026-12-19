/* File Watcher */
// Jaise hum code me kuch changes krte hia or fir live server use krte hia to vo apne aap reload hokr new output deta hai to uss process ko redundancy bolte hai to ye hum ek or tarah se kr skte hai 
// vo hai (file watching)
//fs.watch()
//fs.watchfile()

import fs from 'fs';

// fs.watch method is used to watch for changes in a file or directory. It takes two arguments: the path of the file/directory to be watched and a callback function that is called whenever a change occurs. The callback function receives two arguments: the event type (e.g., 'rename', 'change') and the filename of the changed file/directory.
// Jab file m koi change krenge to Event Type: Change ayaga aur jab file delete ya rename krenge to Event Type: Rename ayaga

fs.watch("info.txt", (eventType, filename) => {
    console.log("Event Type: ", eventType);
    console.log("Filename: ", filename);    
});