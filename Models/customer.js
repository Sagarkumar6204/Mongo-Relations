const mongoose = require('mongoose');
const { Schema } = mongoose;
main().then(()=>{
    console.log('Database Connected Successfully');
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://localhost:27017/Order');
  console.log('Connected to MongoDB');
}

const orderSChema = new Schema({
item:String,
price:Number,
});

const customerSchema = new Schema({
    name: String,
    orders: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order'
    }],
});
const Order = mongoose.model('Order', orderSChema);
const Customer = mongoose.model('Customer', customerSchema);
const addCustomer=async()=>{
    let cust1=new Customer({
        name:"John Doe",
       
});
let order1=await Order.findOne({item:"Laptop"});

let order2=await Order.findOne({item:"Mobile"});
cust1.orders.push(order1._id);
cust1.orders.push(order2._id);
 try {
  let res = await cust1.save();
  console.log("Customer saved:", res);
} catch (err) {
  console.error("Error saving customer:", err);
}

};
addCustomer();

// const addOrders=async()=>{
//     let res=await Order.insertMany([
//         {item:"Laptop",price:45000},
//         {item:"Mobile",price:15000},
//         {item:"Tablet",price:25000},
//         {item:"Monitor",price:10000},
//     ]);
//     console.log(res);
// }
// addOrders();