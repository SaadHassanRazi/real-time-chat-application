// dependencies
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
const formatMessage = require('./utils/messages');
const {
   userJoin,
   getCurrentUser,
   userLeave,
   getRoomUsers,
} = require('./utils/users');



const app = express();
const server = http.createServer(app);
const io = socketIo(server);



// set static file
app.use(express.static(path.join(__dirname, 'public')));



const botName = 'XeroxChat Bot';



// run when client connects
io.on('connection', (socket) => {
   socket.on('joinRoom', ({ username, room }) => {
      const { error, user } = userJoin(socket.id, username, room);



      if (error) {
         socket.emit('usernameError', error);
         return;
      }



      socket.join(user.room);



      // welcome current user
      socket.emit('message', formatMessage(botName, 'Welcome to XeroxChat!'));