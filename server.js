const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");

const porta = 3000;

const server = http.createServer((req, res) => {
    const parseUrl = url.parse(req.url);
    let pathname = parseUrl.pathname;

    if(pathname.endsWith(".css")){
        const pathCss = path.join(__dirname,pathname);
        fs.readFile(pathCss, (err,data) => {
            if(err){
                res.writeHead(404, {"content-type":"text/plain"});
                res.end("File css mancante");
            }
            res.writeHead(200, {"content-type":"text/css"});
            res.end(data);
        });
        return;
    }

    if(pathname == "/"){
        fs.readFile("index.html", (err,data) => {
            res.writeHead(200, {"Content-Type":"text/html"});
            res.end(data);
        });
    } else if(pathname == "/contatti"){
        fs.readFile("contatti.html", (err,data) => {
            res.writeHead(200, {"Content-Type":"text/html"});
            res.end(data);
        });      
    } else if(pathname == "/contatto"){
        let body = "";
        req.on("data", chunk => {
            body += chunk.toString();
        });
    


        req.on("end", () => {
            const param = new URLSearchParams(body);
            const nome = param.get("nome");
            const cognome = param.get("cognome");
            const matricola = param.get("matricola");
            const regione = param.get("regione");
            const email = param.get("email");
            const telefono = param.get("telefono");
            const richieste = param.get("richieste");

            if(!nome || !cognome || !matricola || !email || !telefono || !regione || !richieste){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Tutti i campi devono essere compilati");
            }

            if(!/^[A-Za-z]{2,}/.test(nome)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Nome non valido");
            }

            if(!/^[A-Za-z]{2,}/.test(cognome)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Cognome non valido");
            }

            if(!/^[0-9]{2,}/.test(matricola)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Matricola non valida");    
            }

            if(!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("E-Mail non valida");   
            }

            if(!/^[0-9]{2,}/.test(telefono)){
                res.writeHead(400, {"Content-Type":"text/plain"});
                return res.end("Telefono non valido");                
            }

            res.writeHead(200, {"Content-Type":"text/plain"});
            return res.end("form correttamente compilato");
        });
    } else {
        res.writeHead(404, {"Content-Type":"text/plain"})
        res.end("Pagina non trovata");
    }

});

server.listen(porta, () => console.log("Server attivo su http://127.0.0.1:3000"));