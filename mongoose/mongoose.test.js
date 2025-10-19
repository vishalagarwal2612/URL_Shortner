import mongoose from "mongoose";

 //Connecting MongoDB

try {
    await mongoose.connect("mongodb://127.0.0.1/Mongoose_test");
    mongoose.set("debug",true);
} catch (error) {
    console.error(error);
    process.exit();
}

//Defining Schema

const UserSchema = mongoose.Schema(
    {
        name : {type : String , required : true},
        email : {type : String , required : true , unique : true},
        age : {type : Number , required : true , min : 5},
    },
    {
        timestamps : true
    }
);

const User = mongoose.model("User",UserSchema);

await User.create({name : "Vishal" , email : "vishalagarwal2612@gmail.com" , age : 19});

await mongoose.connection.close();