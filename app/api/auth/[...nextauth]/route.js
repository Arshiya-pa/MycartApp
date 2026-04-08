import NextAuth from "next-auth";
import { connectionDb } from "@/dbConfig/dbConfig";
import User from "@/models/dbModel";
import bcryptjs from "bcryptjs";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";


connectionDb(); //make sure to connect DB at the top.
const handler = NextAuth({

    session: {
            strategy:"jwt"
        },
    providers:[
        GithubProvider({
            clientId : process.env.GITHUB_CLIENT_ID,
            clientSecret: process.env.GITHUB_CLIENT_SECRET 
        }),
        GoogleProvider({
            clientId : process.env.GOOGLE_CLIENT_ID,
            clientSecret:process.env.GOOGLE_CLIENT_SECRET
        }),
      
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email:{} ,
                password:{}
            },
            async authorize(credentials) {
                try{
                    await connectionDb();
                    const user = await User.findOne({ Email : credentials?.email })
                    // console.log(user)
                    if(!user){
                        throw new Error("Invalid Email")
                    }
                    const isValidPassword = await bcryptjs.compare(credentials?.password , user.Password );
                    console.log(isValidPassword)
                    if(!isValidPassword) {
                        throw new Error("Incorrect Password")
                    }
                    return user;

                } catch(error) {
                    console.log("Error in Login Authorization")
                    return null
                }
            }
        })],
        
        callbacks: {
            async signIn({user,account}) {
                await connectionDb()
                if(account?.provider === 'google'|| account?.provider === 'github'){
                    const Dbuser = await User.findOne({ Email: user.email});

                    if(!Dbuser){
                        const parts = user.name?.split(" ") || []
                        const Dbuser = new User({
                            Firstname:  parts[0] || "",
                            Lastname: parts.slice(1).join(" ") || "",
                            Email:user.email,
                            Password:"",
                        });
                        await Dbuser.save()
                    }
                }
                return true;

            },
             async jwt({ token, user}){
                if(user){
                    token.id = user.id || user._id;
                    token.email = user.email;
                    token.name = user.name;
                }
                return token
             },

             async session({ session , token}){
                if(token){
                    session.user = {
                        id:token.id,
                        email:token.email,
                        name:token.name,
                    }
                }
                return session;
             }
        },
        pages: {
            signIn: '/signin'
        },
        secret:process.env.NEXTAUTH_SECRET
     })

     export {handler as GET , handler as POST}