/**
 * Client-side chat application
 * Handles Socket.IO communication and DOM updates
 */



// Type definitions for Qs library
interface QsParseOptions {
   ignoreQueryPrefix?: boolean;
}



declare const Qs: {
   parse: (str: string, options?: QsParseOptions) => Record<string, string>;
};



interface Message {
   username: string;
   text: string;
   time: string;
}



interface RoomUsersData {
   room: string;
   users: Array<{ username: string }>;
}



// DOM elements
const chatForm = document.getElementById("chat-form") as HTMLFormElement;
const chatMessages = document.querySelector(".chat-messages") as HTMLDivElement;
const roomName = document.getElementById("room-name") as HTMLElement;
const userList = document.getElementById("users") as HTMLUListElement;



// Get username and room from URL query parameters
const queryParams = Qs.parse(location.search, {
   ignoreQueryPrefix: true,
});
const username: string = queryParams.username as string;
const room: string = queryParams.room as string;

// Initialize Socket.IO connection
const socket = io();



/**
 * Handle username error (duplicate username)
 */
socket.on("usernameError", (msg: string) => {
   alert(msg);
   window.location.href = "/";
});



/**
 * Emit join room event with username and room data
 */
socket.emit("joinRoom", { username, room });



/**
 * Handle room users update
 */
socket.on("roomUsers", (data: RoomUsersData) => {
   outputRoomName(data.room);
   outputUsers(data.users);
});



/**
 * Handle incoming messages from server
 */
socket.on("message", (message: Message) => {
   outputMessage(message);



   // Auto-scroll to latest message
   chatMessages.scrollTop = chatMessages.scrollHeight;
});



/**
 * Handle chat form submission
 */
chatForm.addEventListener("submit", (e: SubmitEvent) => {
   e.preventDefault();