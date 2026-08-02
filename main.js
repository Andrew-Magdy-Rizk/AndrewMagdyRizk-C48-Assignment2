//! A Part1

// ? A.1
// const path = require("node:path");
// function getPaths() {
//   return { File: __filename, Dir: __dirname };
// }
// console.log(getPaths());

// ? A.2
// const path = require("node:path");
// function getFileName(filePath) {
//   const fileName = path.basename(filePath);

//   return fileName;
// }

// console.log(getFileName("/user/files/report.pdf"));

// ? A.3
// const path = require("node:path");
// function getFormatPath(obj) {
//   const formatting = path.format(obj);
//   console.log(formatting);
//   return formatting;
// }
// getFormatPath({ dir: "/folder", name: "app", ext: ".js" });

// ? A.4
// const path = require("node:path");
// function getExt(filePath) {
//   const extFile = path.extname(filePath);
//   return extFile;
// }
// console.log(getExt("/docs/readme.md"));

// ? A.5
// const path = require("node:path");
// function getExt(filePath) {
//   const { ext, name } = path.parse(filePath);

//   return { name, ext };
// }
// console.log(getExt("/home/app/main.js"));

// ? A.6
// const path = require("node:path");
// function isAbsolute(filePath) {
//   const result = path.isAbsolute(filePath);
//   return result;
// }

// console.log(isAbsolute("/home/user/file.txt"));

// ? A.7
// const path = require("node:path");
// function concatPath(...seg) {
//   const concat = path.join(...seg);
//   console.log(concat);
//   return concat;
// }

// concatPath("src", "components", "App.js");

// ? A.8
// const path = require("node:path");
// function resolvePath(relativePath) {
//   const result = path.resolve(relativePath);

//   return result;
// }

// console.log(resolvePath("./main.js"));

// ? A.9
// const path = require("node:path");
// function joinPath(seg1, seg2) {
//   const result = path.join(seg1, seg2);
//   return result;
// }
// console.log(joinPath("/folder1", "folder2/file.txt"));

// ? A.10
// const fs = require("node:fs");
// const path = require("node:path");
// function deleteFile(filePath) {
//   fs.rm(filePath, (err) => {
//     if (err) {
//       return console.log("No Such As File in This Path");
//     }
//     return console.log(`The ${path.basename(filePath)} is deleted.`);
//   });
// }

// deleteFile("./file.txt");

// ? A.11
// const path = require("node:path");
// const fs = require("node:fs");
// function createFolder() {
//   const folderPath = path.join(__dirname, "test");
//   fs.mkdirSync(folderPath, { recursive: true });
//   console.log("Success");
// }
// createFolder();

// ? A.12
// const { EventEmitter } = require("node:events");
// const event = new EventEmitter();

// event.on("start", () => console.log("Welcome event triggered!"));
// event.emit("start");

// ? A.13
// const { EventEmitter } = require("node:events");
// const event = new EventEmitter();
// event.on("login", (userName) => {
//   console.log(`User logged in: ${userName}`);
// });
// event.emit("login", "@andrew12");

// ? A.14
// const path = require("node:path");
// const fs = require("node:fs");
// function readFile(filePath) {
//   try {
//     const data = fs.readFileSync(filePath, { encoding: "utf-8" });
//     console.log("the file content =>", data);
//   } catch (error) {
//     console.log("No Such As File in This Path");
//   }
// }

// readFile("./file.txt");

// ? A.15
// const path = require("node:path");
// const fs = require("node:fs");
// function writeFile(filePath) {
//   fs.writeFile(filePath, "Async save", (err) => {
//     if (err) {
//       console.log("Error writing file:", err);
//     } else {
//       console.log("File written successfully.");
//     }
//   });
// }
// writeFile("./async.txt");

// ? A.16
// const path = require("node:path");
// const fs = require("node:fs");
// function isFileExist(filePath) {
//   const result = fs.existsSync(filePath);
//   console.log(result);
//   return result;
// }

// isFileExist("./notes.txt");

// ? A.17
// const os = require("node:os");
// function getInfoOS() {
//   const info = { platform: os.platform(), Arch: os.arch() };

//   console.log(info);

//   return info;
// }
// getInfoOS();

// ? A.18
// const fs = require("node:fs");
// const path = require("node:path");

// const streaming = fs.createReadStream(path.join(__dirname, "big.txt"));

// streaming.on("data", (chunk) => {
//   console.log(chunk);
//   console.log("====================================");
// });

// streaming.on("error", (err) => {
//   console.log(err.message);
// });

// ? A.19
// const fs = require("node:fs");
// const path = require("node:path");

// const pathSourceFile = path.join(__dirname, "source.txt");
// const pathDestFile = path.join(__dirname, "dest.txt");

// const readStream = fs.createReadStream(pathSourceFile);
// const writeStream = fs.createWriteStream(pathDestFile);

// readStream.pipe(writeStream);

// ? A.20
// const fs = require("node:fs");
// const path = require("node:path");
// const { createGzip } = require("node:zlib");

// const zip = createGzip();

// const pathSourceFile = path.join(__dirname, "data.txt");
// const pathDestFile = path.join(__dirname, "data.txt.gz");

// const readStream = fs.createReadStream(pathSourceFile);
// const writeStream = fs.createWriteStream(pathDestFile);

// readStream.pipe(zip).pipe(writeStream);

// ! B Part2

// * Global
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { log } = require("node:console");

function readFile(res, err, fileData) {
  if (err) {
    console.log("No such as File");
    res.writeHead(404, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: "No such as File" }));
    res.end();
    return;
  }

  return (fileData = JSON.parse(fileData));
}
function writeFile(res, err) {
  if (err) {
    console.log("Error writing file:", err);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: "Error writing file" }));
    res.end();
    return;
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  res.write(JSON.stringify({ message: "Success" }));
  res.end();
}
const filePath = path.join(__dirname, "data.json");

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // * Global
  // ? B.1
  if (url === "/user" && method === "POST") {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });
    req.on("end", () => {
      data = JSON.parse(data);

      fs.readFile(filePath, "utf-8", (err, fileData) => {
        // Handle the error and parse the file data
        fileData = readFile(res, err, fileData);

        // Add The Login To Add User
        const matchedUser = fileData.some(
          (user) => user?.email === data?.email,
        );
        if (matchedUser) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.write(JSON.stringify({ message: "User already exist" }));
          res.end();
          return;
        }
        console.log(fileData[fileData.length - 1]?.id);

        fileData.push({
          id: fileData[fileData.length - 1]?.id + 1 || 1,
          ...data,
        });

        fs.writeFile(filePath, JSON.stringify(fileData), (err) => {
          // Handle Write Response
          writeFile(res, err);
        });
      });
    });
  } else if (url.startsWith("/user") && method === "PATCH") {
    // ? B.2
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
    });
    req.on("end", () => {
      data = JSON.parse(data);

      const id = parseInt(url.split("/").pop());

      fs.readFile(filePath, "utf-8", (err, fileData) => {
        // Handle the error and parse the file data
        fileData = readFile(res, err, fileData);

        // Find User And Update It
        let user = fileData.find((user) => user.id === id);

        if (!user) {
          res.writeHead(404, { "content-type": "application/json" });
          res.write(JSON.stringify("User ID not found."));
          res.end();
          return;
        }
        const emailIsExist = fileData.find(
          (user) => user.email === data.email && user.id !== id,
        );
        if (emailIsExist) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.write(JSON.stringify({ message: "Email already exist" }));
          res.end();
          return;
        }
        Object.assign(user, data);

        fs.writeFile(filePath, JSON.stringify(fileData), (err) => {
          // Handle Write Response
          writeFile(res, err);
        });
      });
    });
  } else if (url.startsWith("/user") && method === "DELETE") {
    // ? B.3
    const id = parseInt(url.split("/").pop());

    fs.readFile(filePath, "utf-8", (err, fileData) => {
      // Handle the error and parse the file data
      fileData = readFile(res, err, fileData);

      // Find User And Update It
      let newUsers = fileData.filter((user) => user.id !== id);

      if (newUsers.length === fileData.length) {
        res.writeHead(404, { "content-type": "application/json" });
        res.write(JSON.stringify("User ID not found."));
        res.end();
        return;
      }
      console.log(newUsers);

      fs.writeFile(filePath, JSON.stringify(newUsers), (err) => {
        // Handle Write Response
        writeFile(res, err);
      });
    });
  } else if (url === "/user" && method === "GET") {
    // ? B.4
    fs.readFile(filePath, "utf-8", (err, fileData) => {
      // Handle the error and parse the file data
      fileData = readFile(res, err, fileData);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.write(JSON.stringify(fileData));
      res.end();
    });
  } else if (url.startsWith("/user") && method === "GET") {
    // ? B.5
    const id = parseInt(url.split("/").pop());

    fs.readFile(filePath, "utf-8", (err, fileData) => {
      // Handle the error and parse the file data
      fileData = readFile(res, err, fileData);

      // Find User And Update It
      let user = fileData.find((user) => user.id === id);

      if (!user) {
        res.writeHead(404, { "content-type": "application/json" });
        res.write(JSON.stringify("User ID not found."));
        res.end();
        return;
      }

      res.writeHead(200, { "Content-Type": "application/json" });
      res.write(JSON.stringify(user));
      res.end();
    });
  }
});

server.listen(3000, () => {
  console.log("Server Is Ready in port 3000");
});
