import { NextResponse } from "next/server";
import { connectionDb } from "@/dbConfig/dbConfig";
import User from "@/models/dbModel";

connectionDb()

export async function POST(request){
    try {
        
        const reqbody = await request.json()
        const { user , productId } = reqbody;
        const userId = user.userId

        const mongoUser = await User.findOne({ _id: userId})    
        if(!mongoUser){
            return NextResponse.json(
                {message:"User not found"}
            )
        }
        console.log("Hello")
        await User.updateOne(
        {_id: userId},
        {$addToSet: { WishList: productId}}
       )
         console.log("Wishlist updated on MongoDb")
        return NextResponse.json(
            {message:"Add To Wishlist completed"}
        )
    } catch (error) {
        return NextResponse.json(
            {error: error.message},{status:500}
        )
    }
}