import fs from "node:fs/promises";
const filePath = "userData.txt";
async function createFile(content) {
    await fs.writeFile(filePath, content, "utf8");
    console.log("File created successfuly")
}
function readFile() {
    const content = fs.readFile(filePath, utf8)
}
createFile("helli world");
