// required server components(may be expanded)
var express = require('express');
var net = require('net');
const port = 8888;

// Create the TCP server/connection
const tcpServer = net.createServer((socket) => {
    console.log('-TCP Connection established.');
});
socket.write("Good hit on the TCP connection!\n");

socket.on('data', (data) => {
    console.log('Reception:', data.toString());
    socket.write(`Echo: ${data}`);
});

socket.on('end', () => {
        console.log('Client disconnected');
    });

    tcpServer.listen(port, () => {
    console.log(`TCP server running on port ${port}`);
});