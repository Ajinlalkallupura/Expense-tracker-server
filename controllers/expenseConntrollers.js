import expenseSchema from "../models/expenseSchema.js";
export const addExpense=async(req,res)=>{
    try {
        const{title,amount,category}=req.body;
        const newExpense=await expenseSchema.create({
            title:title,
            amount:amount,
            category:category,
        });
        res.json({
            success:true,message:"new entry added"
        }
        
        )
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"some internal errors"});
    }
};
export const getExpense=async(req,res)=>{
    try {
        const allExpense=await expenseSchema.find();
        res.json({success:true,expenses:allExpense});
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"some internal errors"});
    }
};
export const deleteExpense=async(req,res)=>{
    try {
        const expense=await expenseSchema.findById(req.params.id);
        if (!expense) {
            res.json({success:false,message:"Entry not fround"});
        }
        else {
            await expenseSchema.findByIdAndDelete(req.params.id);
            res.json({success:true,message:"Entry deleted"});
        }
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"some internal errors"});
    }
};
export const updateExpense=async(req,res)=>{
    try {
        const expense=await expenseSchema.findById(req.params.id);
        if (!expense) {
            res.json({success:false,message:"Entry not fround"});
        }
        else {
            const modifiedExpenses={};
            const {title,amount,category}=req.body;
            if(title)modifiedExpenses.title=title;
            if(amount)modifiedExpenses.amount=amount;
            if(category)modifiedExpenses.category=category;
            await expenseSchema.findByIdAndUpdate(req.params.id,modifiedExpenses);
            res.json({success:true,message:"Entry updated"});
        }
        
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"some internal errors"});
    }
};
export const getSingleExpense=async(req,res)=>{
    try {
        const expense=await expenseSchema.findById(req.params.id);
        res.json({success:true,expenseDetails:expense})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"some internal errors"});
    }
};