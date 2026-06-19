const { module } = require('modules');

//Node server which will handel socket io connections
const io = require('socket.io')(8000, {
    cors: {
        origin: "http://127.0.0.1:5500",
        methods: ["GET", "POST"]
    }
})

const user = {};

io.on('connection', socket =>{
    // If any new user joins, let other users connected toh the server node
    socket.on('new-user-joined', name=>{
        user[socket.id] = name;
        socket.broadcast.emit('user-joined', name);
    });
    
    //If someone sends a message, broadcast it to other people
    socket.on('send', message =>{
        socket.broadcast.emit('receive', {message:message, name:user[socket.id]})
    })
  //If someone leaves the chat, let others know
    socket.on('disconnect', message =>{
        socket.broadcast.emit('left', user[socket.id]);
        delete user[socket.id]
    })
})
module.export = app