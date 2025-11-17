const mongoose = require('mongoose');
const { Schema } = mongoose;
main().then(()=>{
    console.log('Database Connected Successfully');
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://localhost:27017/Order');
  console.log('Connected to MongoDB');
}
const userSchema=new Schema({
    username:String,
    email:String,
});
const postSchema = new Schema({
    content: String,
    likes: Number,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'},
});
const User = mongoose.model('User', userSchema);
const Post = mongoose.model('Post', postSchema);

const addData=async()=>{
    // let user1=new  User({
    //     username:"rahul kumar",
    //     email:"alice@gmail.com",
    // })
    let user=await User.findOne({username:"rahul kumar"});
    let post2=new Post({
        content:"bye bye world ",
        likes:170,
       
    })
    post2.user=user;
    // let userrr=await user1.save();
    let pos=await post2.save();
    // console.log(userrr);
    console.log(pos);


};
// addData();

const getData=async()=>{
   let result= await Post.findOne({}).populate("user");
   console.log(result);
}
getData();