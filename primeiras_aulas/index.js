const express = require("express");
const app = express();

app.get("/", function (req, res) {
    res.send("Inicio")
})

app.get("/files", function (req, res) {
    res.sendFile(__dirname + "/html/index.html")
})

app.get("/welcome", function (req, res) {
    res.send("Seja Bem-vindo as primeiras aulas de nodejs")
})

app.get("/sobre", function (req, res) {
    res.send("About us")
})

app.get("/redesociais", function (req, res) {
    res.send("Siga-nos em nossas redes-sociais")
})

app.get("/usuario/:name/:profissao/:setor/:idade/:sexo", function (req, res) {
    res.send(" OLA : " + req.params.name)
    res.send("Sua profissao atual e :" + req.params.profissao)
    res.send("Voce atua no setor de :" + req.params.setor)
    res.send("Sua idade atual e :" + req.params.idade)
    res.send("Orientacao sexual :" + req.params.sexo)
})





































app.listen(8081, function () {
    console.log("Conexao estabelecida na porta 8081");
});