import * as fs from 'fs';
import * as cowsay from 'cowsay'

console.log('cozy cola!');

const output = cowsay.say({text: 'mooooo' });
console.log(output);

// const words = ['Dr. P', 'Sprite', 'Diet', 'Mayo']
// const output = words.join('\n');
// fs.writeFile('words.txt', output, fileWritten);

// function fileWritten() {
//     console.log('file written!');
// }
