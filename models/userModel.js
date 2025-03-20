const mongoose=require("mongoose");

const userSchema=mongoose.Schema({
    username:{
        type:String,
        required:[true,"Please add a valid username"],
    },
    email:{
        type:String,
        required:[true,"Please add the user email address"],
        unique:[true,"This email address is already in use"],
    },
    password:{
        type:String,
        required:[true,"Please add a user password"],
    },
},{
    timestamps:true,
});

module.exports=mongoose.model("User",userSchema);