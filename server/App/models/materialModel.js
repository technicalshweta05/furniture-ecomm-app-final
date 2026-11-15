let mongoose=require("mongoose");

let materialSchema=mongoose.Schema(
    {
        name:{
            type:String,
            required:[true,"material name is required"],
            minLength:[3,"material name should be minimum 3 characters"],
            maxLength:[100,"material name should be maximum 100 characters"]
        },
        order:{
            type:Number,
            required:[true,"material order is required"],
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

let materialModel=mongoose.model("material",materialSchema);

module.exports=materialModel;