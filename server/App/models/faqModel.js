let mongoose=require("mongoose");

let faqSchema=mongoose.Schema(
    {
        question:{
            type:String,
            required:[true,"faq question is required"],
        },
        answer:{
            type:String,
            required:[true,"faq answer is required"],
        },
        order:{
            type:Number,
            required:[true,"faq order is required"],
        },
        status:{
            type:Boolean,
            default:true
        },
        date:{
            type:Date,
            default:Date.now
        }
        
    }
)

let faqModel=mongoose.model("faq",faqSchema);

module.exports=faqModel;