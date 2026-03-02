//Request -> wait -> Response -> Blocking Method

//Request -> Event Loop -> callback Queue -> Response -> Non-Blocking Method

//Node.js is core modules
const fs = require('fs');

fs.writeFileSync('test.txt', 'Hello World!'); //Blocking Method
console.log('File written successfully!');

fs.appendFile('test.txt', '\nNew Line added', () => {}); //Non-Blocking Method
console.log('Append File called'); // this will execute before appendFile is completed]

fs.unlink9('test.txt', () => {}); //Non-Blocking Method
console.log('Unlink File called'); // this will execute before unlink is completed]

fs.mkdir('uploads', () => {}); //Non-Blocking Method
console.log('Mkdir called to create uploads folder'); // this will execute before mkdir is completed]

// path

const path = require('path');
console.log(path.basename(__filename)); //app.js

// os
const os = require('os');

console.log(os.platform()); //win32
console.log(os.totalmem()); 

