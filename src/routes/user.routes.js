import { Router } from "express";
import { resgisterUser } from "../controllers/user.controller.js";

const router = Router()
router.route('/register').get(resgisterUser)

export default router