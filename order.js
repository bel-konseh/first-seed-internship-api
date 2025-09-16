import express from "express";
const app = express();
const port = 5000;

app.use(express.json());
class Order{
    static  id = 0
    constructor( id,item){
        this.id= id
        this.item = item

    }
}

let orders = []

app.get("/api/get/orders",(req,res)=>{


    res.status(200).json({
        success: true,
        order: orders
    })
})

app.post("/api/post/order", (req, res) => {
    const order = req.body;
    const id = Order.id ++
    console.log(req.body)
    const newOrder = new Order(id,order.item)
    
    orders.push(newOrder)

    res.status(201).json(newOrder);
});

app.put("/api/put/order", (req, res) => {
    const order = req.body;
    const {id, item} = order

    orders = orders.map((order) => (order.id==id? new Order( id, order.item = item): order))
    
    
    res.status(201).json({
        orders: orders
    });
});

app.listen(port, () => {
    console.log("post app running");
});