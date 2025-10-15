/* eslint-disable prefer-const */
/* eslint-disable @typescript-eslint/no-unused-vars */

import { createLogger } from "vite";

let one: string = "my sting";

let a: number = 1243;

let c: number[] = [1, 2, 3, 4];
let d: string[] = ["name ", "junayed"];

type Typestring = string;

let e: Typestring = "this is my variable type";


type Tuser ={
    name : string;
    id : number ;
    age : number;
    address : string;
    role : string
}
let obj : Tuser  = {
    name : "junayed",
    id : 2 ,
    age : 23,
    address : "Dhaka" ,
    role : "ADMIN"

};
console.log(obj)

