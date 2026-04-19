const fs = require('fs/promises');

// 1-masala
// const {add, subtract} = require('./math')
// console.log(add(2, 3));
// console.log(subtract(5, 2));

// 2-masala
// fs.writeFileSync("text.txt", "Salom Dunyo!")
// fs.readFile("text.txt", ((err, data) => {
//  console.log(data);
// }))

//3-masala
const arr = Array.from({ length: 10 }, () =>
  Math.floor(Math.random() * 100)
);
const str = arr.join(" ");
const buffer = Buffer.from(str);
fs.writeFile("data.txt", buffer, (err) => {
  if (err) throw err;
  console.log("Yozildi:", arr);
  readFile();
});

// fs.mkdirSync("src")

