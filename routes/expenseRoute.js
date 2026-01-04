import express, { Router } from "express";
import { addExpense, deleteExpense, getExpense, getSingleExpense, updateExpense } from "../controllers/expenseConntrollers.js";
const router=express.Router();

router.post("/insert",addExpense);
router.get("/view-all",getExpense);
router.get("/view/:id",getSingleExpense);
router.put("/edit/:id",updateExpense);
router.delete("/delete/:id",deleteExpense);
export default router;