import {readFile,writeFile,readdir,stat,mkdir} from "node:fs/promises";
// const { readFileSync, writeFileSync } = require("fs");

// console.log("Current directory:", process.cwd());

// const firstFile = readFileSync("../xyz/content/text.txt", "utf-8");
// const secondFile = readFileSync("../xyz/abc/second.txt", "utf-8");

// console.log("fistFile =>",firstFile);
// console.log("secondFile =>",secondFile);

// const result = writeFileSync(
//   "./result.txt",
//   `Here is the result ${firstFile}\n, ${secondFile}`,
//   {flag:'a'}
// );

// readFile("../xyz/content/text.txt", "utf-8", (err, res) => {
//   if (err) {
//     return console.log("Something Went Wrong");
//   }
//   console.log(res);
// });

// writeFile(
//   "./result.txt",
//   `Here is the result => ${firstFile},${secondFile}`,
//   { flag: "a" },
//   (err, res) => {
//     if (err) {
//       return console.log(err);
//     }
//     console.log(res);
//   },
// );

await mkdir("./tmp", { recursive: true });
await writeFile("./tmp/a.json", JSON.stringify({ hi: 1 }));
console.log(JSON.parse(await readFile("./tmp/a.json", "utf8")));

for (const f of await readdir("./tmp"))
  console.log(f, (await stat(`./tmp/${f}`)).size);
