const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.end('¡Hola! Este es mi ambiente efímero de prueba funcionando en Heroku.\n');
});

server.listen(port, () => {
  console.log(`El servidor está corriendo en el puerto ${port}`);
});