var http = require("http");

http.createServer(function (req, res) {
    res.end("Hello World! - Primeiras e introdutórias aulas de nodeJs")
}).listen(8081);

console.log("Conexao estabelecida")