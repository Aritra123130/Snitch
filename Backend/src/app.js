import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import router from './router/auth.routes.js';
import cors from 'cors';
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20"
import productRouter from '../src/router/product.routes.js';
import cartRouter from '../src/router/Cart.routes.js';
dotenv.config();

const app = express();
app.use(cookieParser());
// app.use(cors({
//     origin: 'http://localhost:5173', 
//     method:["GET","POST","PUT","DELETE"],// Update this to your frontend URL
//     credentials: true, // Allow cookies to be sent with requests
// }));

app.use(passport.initialize());
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL:'/api/auth/google/callback'
},(accessToken,refreshToken,profile,done)=>{
    return done(null,profile);
}))
app.use(morgan('dev'));
app.use(express.json());

app.use('/api/auth', router);
app.use('/api/product',productRouter);
app.use('/api/cart',cartRouter);

export default app;
