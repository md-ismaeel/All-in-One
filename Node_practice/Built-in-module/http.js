import http from "http";

const server = http.createServer((req, res) => {
  res.write("ser is running");
});


server.listen(7000)