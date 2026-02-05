// create and write file


// const fs = require('fs');

// fs.writeFileSync('example.txt', 'Hello node js' , (err) => {
//     if (err) {
//         console.error('Error writing file:', err);
//     }
//     console.log('File created and content written successfully.');
// });


//append file



// const fs = require('fs');

// fs.appendFile('example.txt', '\n This is a new line' , (err) => {
//     if (err) {
//         console.error('Error writing file:', err);
//     }
//     console.log('File appended successfully.');
// });


//Update file



// const fs = require('fs');

// fs.readFile('example.txt', 'utf8', (err, data) => {
//     if (err) throw err;
//     const updated = data.replace('CSPC', 'NABUA CAMARINES SUR');
    
//     fs.writeFile('example.txt', updated, err => {
//         if (err) throw err;
//         console.log('File updated successfully.');
//     });
// });


//new folder



// const fs = require('fs');

// fs.mkdir('uploads' , err => {
//     if (err) {
//         console.error('Error creating directory:', err);
//     }
//     console.log('Directory created successfully.');
// });
   

//delete file



// const fs = require('fs');

// fs.unlink('example.txt' , err => {
//     if (err) throw err;
//     console.log('File deleted successfully.');
// });


//OS module

const os = require('os');

console.log('Operating System Info:');
console.log(`Type: ${os.type()}`);
console.log(`Platform: ${os.platform()}`);
console.log(`Architecture: ${os.arch()}`);
console.log(`Total Memory: ${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB`);
console.log(`Free Memory: ${(os.freemem() / (1024 ** 3)).toFixed(2)} GB`);
console.log(`Uptime: ${(os.uptime() / 3600).toFixed(2)} hours`);