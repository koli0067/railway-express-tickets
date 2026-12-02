import { ObjectId } from "mongoose";
import { db } from "../../config/db";

export interface Train {
    _id: string;
    name: string;
    number: string;
    destination: string;
    departureTime: string;
    arrivalTime: string;
    timezone: "Asia/Dhaka";
    fare:{
        amountMinor: number;
        currency: "BDT";
    };
    capacity: 100;
    confirmedCount : number;
    creatmedAt: string;
    updatedAt: string;
}

export const trainCollection = db.collection<Train>('trains')