import { User, UserJoinResult } from "../types/index";



// In-memory user store
const users: User[] = [];



/**
 * Adds a user to the chat when they join a room
 * Prevents duplicate usernames (case-insensitive)
 * @param id - Socket ID of the user
 * @param username - Username of the user
 * @param room - Room name to join
 * @returns Object containing error or the created user
 */
function userJoin(id: string, username: string, room: string): UserJoinResult {
   // Disallow duplicate usernames (case-insensitive)
   const existingUser = users.find(
      (u) => u.username.toLowerCase() === username.toLowerCase()
   );



   if (existingUser) {
      return { error: "Username is already taken" };
   }



   const user: User = { id, username, room };
   users.push(user);