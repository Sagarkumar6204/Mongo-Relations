const mongoose = require('mongoose');
const { Schema } = mongoose;
main().then(()=>{
    console.log('Database Connected Successfully');
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://localhost:27017/relationDema');
  console.log('Connected to MongoDB');
}

const userSchema = new Schema({
    username:String, 
    adresses: [
        {
            _id: false,
            location: String,
            city: String,
        }
    ],

});
const User=mongoose.model('User', userSchema);
const addUser= async()=>{
   let user1=new User({
    username:'john_doe',
    adresses:[
        {
         
            location:'123 Main St',
             city:'New York',

         }],
 
   })
   user1.adresses.push({location:'456 Elm St', city:'Los Angeles'});
let res=await user1.save();
console.log(res);
}
addUser();