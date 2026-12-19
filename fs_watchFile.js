import fs from 'fs';

// fs.watchFile method is used to watch for changes in a file. It takes two arguments: the path of the file to be watched and a callback function that is called whenever a change occurs. The callback function receives two arguments: the current stats object and the previous stats object, which contain information about the file before and after the change.

fs.watchFile("info.txt", (curr, prev) => {
    console.log("Current Modified Time: ", curr);
    console.log("Previous Modified Time: ", prev);
});

//Try these methods: fs.createReadStream() and fs.createWriteStream() to read and write files in a more efficient way. These methods allow you to read and write large files without loading the entire file into memory, which can be useful for handling large files or streaming data.
// Also read about Events related to them.