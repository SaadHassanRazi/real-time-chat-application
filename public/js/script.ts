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