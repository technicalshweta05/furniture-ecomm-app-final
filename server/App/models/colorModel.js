let mongoose=require("mongoose");

let colorSchema=mongoose.Schema(
    {
        name:{
            type:String,
            required:[true,"color name is required"],
            minLength:[3,"color name should be minimum 3 characters"],
            maxLength:[100,"color name should be maximum 100 characters"]
        },
        code:{
            type:String,
            required:[true,"color code is required"],
            minLength:[3,"color code should be minimum 3 characters"],
            maxLength:[100,"color code should be maximum 100 characters"]
        },
        order:{
            type:Number,
            required:[true,"color order is required"],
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

let colorModel=mongoose.model("color",colorSchema);

module.exports=colorModel;