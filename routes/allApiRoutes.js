import { Router } from "express";

const allApis = Router();

// List of all ChatterBox APIs
const apis = [
  {
    name: "auth",
    description: "Authentication related APIs",
    endpoints: [
      "POST http://localhost:3000/api/auth/register",
      "POST http://localhost:3000/api/auth/login",
      "POST http://localhost:3000/api/auth/logout",
    ],
  },
  {
    name: "user",
    description: "User related APIs",
    endpoints: [
      "GET http://localhost:3000/api/users/:id   // get a single user profile",
      "PUT http://localhost:3000/api/users/update   // update user info (name, email, password)",
      "PUT http://localhost:3000/api/users/update-bio   // update bio or profile picture",
      "DELETE http://localhost:3000/api/users/delete   // delete user account",
      "GET http://localhost:3000/api/users   // admin only: get all users"
    ],
  },
  {
    name: "post",
    description: "Post related APIs",
    endpoints: [
      "GET http://localhost:3000/api/posts   // get all posts",
      "GET http://localhost:3000/api/posts/:id   // get single post",
      "POST http://localhost:3000/api/posts   // create post",
      "PUT http://localhost:3000/api/posts/:id   // update post",
      "DELETE http://localhost:3000/api/posts/:id   // delete post"
    ],
  },
  {
    name: "comment",
    description: "Comment related APIs",
    endpoints: [
      "GET http://localhost:3000/api/comments/post/:postId   // list comments for a post",
      "POST http://localhost:3000/api/comments   // add comment",
      "PUT http://localhost:3000/api/comments/:id/hide   // hide comment",
      "DELETE http://localhost:3000/api/comments/:id   // delete comment"
    ],
  },
  {
    name: "password",
    description: "Password reset APIs",
    endpoints: [
      "POST http://localhost:3000/api/password/request   // request reset link/OTP",
      "POST http://localhost:3000/api/password/reset/:token   // reset password with token"
    ],
  },
  {
    name: "otp",
    description: "OTP related APIs (optional, if enabled)",
    endpoints: [
      "POST http://localhost:3000/api/otp/verify",
      "POST http://localhost:3000/api/otp/resend"
    ],
  },
];

// Return the list of APIs
allApis.get("/", (req, res) => {
  res.status(200).json({ apis });
});

export default allApis;
