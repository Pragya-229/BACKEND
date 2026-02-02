const catMe = require('cat-me');
console.log(catMe());
// this will print a random cat ascii art in the console.
// to run this file we need to use node index.js in the terminal. 

// steps to use this package:
// npm i cat-me
// require the package in your file
// const catMe = require('cat-me');
// console.log(catMe());


//---------------------packages-----------------------//
// pacakage.json 
//node_modules
//package-lock.json

//package.json : javacript ka joo code hai wo kis module pe depend krta hai uska pura detail package.json me hota hai.

//node_modules: ye folder hota hai jisme humare sare installed packages hote hai. jab bhi hum npm install <package-name> krte hai to wo package node_modules me chala jata hai.

//package-lock.json : ye file automatically generate hoti hai jab hum npm install krte hai. isme humare sare packages ki exact version hoti hai jisse ki agar hum apna project kisi aur machine pe leke jaye to waha pe bhi same version ka package install ho jaye.