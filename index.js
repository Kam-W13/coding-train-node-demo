//const fs = require('fs');
// This below grabs every function/classes
import * as fs from 'fs';

console.log('cozy cola!');

const words = ['Dr. P', 'Sprite', 'Diet', 'Mayo']
const output = words.join('\n');
fs.writeFile('words.txt', output, fileWritten);

function fileWritten() {
    console.log('file written!');
}
