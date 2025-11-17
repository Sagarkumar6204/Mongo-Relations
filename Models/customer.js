const mongoose = require('mongoose');
const { Schema } = mongoose;
main().then(() => {
  console.log('Database Connected Successfully');
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://localhost:27017/Order');
  console.log('Connected to MongoDB');
}

const orderSChema = new Schema({
  item: String,
  price: Number,
});

const customerSchema = new Schema({
  name: String,
  orders: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  }],
});

// customerSchema.pre("findOneAndDelete", async()=>{
// console.log("Pre hook called for findOneAndDelete");

// });

//important to learn
customerSchema.post("findOneAndDelete", async (customer) => {
  if (customer.orders.length) {
    let res = await Order.deleteMany({ _id: { $in: customer.orders } });
    console.log(res);
  }
});


const Order = mongoose.model('Order', orderSChema);
const Customer = mongoose.model('Customer', customerSchema);

const findCustomer = async () => {
  let result = await Customer.find({}).populate('orders');
  console.log(result[0]);
}
const addCUst = async () => {
  let newCust = new Customer({
    name: "niraj sagar  verma",
  });
  let newOrder = new Order({
    item: "burger with sandwitch",
    price: 250,

  });
  newCust.orders.push(newOrder._id);
  await newOrder.save();
  await newCust.save();
  console.log("Customer and Order added");
}
const delCust = async () => {
  let data = await Customer.findByIdAndDelete('691b1b78412954d8a81ef0e5');
  console.log(data);
}
//addCUst();
//delCust();
findCustomer();


const addCustomer = async () => {
  let cust1 = new Customer({
    name: "John Doe karan",


  });
  let order1 = await Order.findOne({ item: "Laptop" });

  let order2 = await Order.findOne({ item: "Mobile" });
  cust1.orders.push(order1._id);
  cust1.orders.push(order2._id);
  try {
    let res = await cust1.save();
    console.log("Customer saved:", res);
  } catch (err) {
    console.error("Error saving customer:", err);
  }

};
// addCustomer();
// findCustomer();

