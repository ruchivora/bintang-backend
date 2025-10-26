import express from "express";
import { addUser, fetch } from "../controller/userController.js";


const route = express.Router();

route.get("/fetch", fetch);
route.post("/addUser", addUser);

export default route;
