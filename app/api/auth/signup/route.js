import { NextResponse } from "next/server";
import { connectionDb } from "@/dbConfig/dbConfig";
import User from '@/models/dbModel';
import bycryptjs from 'bcryptjs';

connectionDb()
export async function POST(request){
    try{
        const reqbody = await request.json()
        const {Firstname, Lastname, Email, Password} = reqbody;
        const user = await User.findOne({ Email })
        if(user){
            return NextResponse.json(
                {message:"User Email Already Exists"}
            )
        }

        const salt = await bycryptjs.genSalt(10)
        const hashedPassword = await bycryptjs.hash(Password,salt)
        const newUser = new User({
            Firstname,
            Lastname,
            Email,
            Password:hashedPassword

        })
        await newUser.save()
        return NextResponse.json(
            {message:"SignUp completed", success:true},{status:200}
        )
    } catch(error){
         return NextResponse.json(
            {error:error.message},
            {status:500}
         )
    }

}