import express from 'express';
import cors from 'cors';

const app=express();
app.use(cors());
app.use(express.json());

//Ruta básica para operaciones

app.post("/calculate",(req,res)=>{
    const {num1,num2,operation}=req.body;
    let result;

    switch(operation){
        case "add":
            result=num1+num2;
            break;
        case "subtract":
            result=num1-num2;
            break;
        case "multiply":
            result=num1*num2;
            break;
        case "divide":
            result= num2 !== 0 ? num1/num2 : "Error: Division entre cero";
            break;
        default:
            result="Operación no valida";
    }
    res.json({result});

});

app.listen(3001, ()=> console.log("Backend en http://localhost:3001"));