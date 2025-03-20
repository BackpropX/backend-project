const asynchandler=require("express-async-handler");
const Contact=require("../models/contactModel");

const getContacts=asynchandler(async (req,res)=>{
    const contact=await Contact.find({user_id:req.user.id});
    res.status(200).json(contact);
});

const createContact=asynchandler(async (req,res)=>{
    console.log("The request body is:",req.body);
    const {name,email,phone}=req.body;
    if(!name || !email || !phone){
        res.status(400);
        throw new Error("All fields are necessary");
    }
    const contact=await Contact.create({
        name,
        email,
        phone,
        user_id:req.user.id,
    });
    res.status(201).json(contact);
});

const getContact=asynchandler(async(req,res)=>{
    const contact=await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
});

const updateContact=asynchandler(async(req,res)=>{
    const contact=await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    if(contact.user_id.toString() !== req.params.id){
        res.status(403);
        throw new Error("User dont have permission to update the contact");
    }
    const updatedcontact=await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true},
    )
    res.status(200).json(updatedcontact);
});

const deleteContact=asynchandler(async(req,res)=>{
    const contact=await Contact.findById(req.params.id);
    if(!contact){
        res.status(404);
        throw new Error("Contact not found");
    }
    if(contact.user_id.toString() !== req.params.id){
        res.status(403);
        throw new Error("User dont have permission to update the contact");
    }
    await contact.deleteOne();
    res.status(200).json(contact);
});
module.exports={getContacts,createContact,getContact,updateContact,deleteContact};