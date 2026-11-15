let mongoose=require("mongoose")
let orderSchema=mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },
    orderItems:[ ],
    shippingAddress:{
        type:Object,
        required:true
    },
    paymentMethod:{
        type:String,
        required:true,
        enum:["online","cod"]
    },
    orderStatus:{
        type:String,
        default:"pending",
        enum:["pending","success", "processing","failed","delivered","cancelled"]
    },
    paymentStatus:{
        type:String,
        default:"pending",
        enum:["pending","success", "failed"]
    },
    razorpayPaymentId:{
        type:String,
        default:null
    },
    razorpayOrderId:{
        type:String,
        default:null
    },
    totalAmount:{
        type:Number,
        required:true
    }
},
    {
        timestamps:true
    }
)
let orderModel=mongoose.model("order",orderSchema)
module.exports=orderModel