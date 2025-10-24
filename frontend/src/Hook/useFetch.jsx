import { useEffect } from "react";
import { useState } from "react";


/// tthis hook to fetch all api endpoints from the backend ( param == api endpoint)
export function useFetch(param , category){
    const [data , setData] = useState(null);
    const [loading , setLoading] = useState(true);
    const [error , setError] = useState(null);

    const categ = category;
    const fetchData = async()=>{

        try{
            const fdata = await fetch(param , {
                method : 'POST' ,
                headers : {"content-Type"  : "application/json" } ,
                body : JSON.stringify({category : categ})
            });
            if(!fdata.ok)
                throw new Error("OUUUPS : CAN'T FETCH THE API ;(");
            const response = await fdata.json();
            setData(response);
        }
        catch(err){
            console.error(err.message);
            setError(true);
        }
        finally{
            setLoading(false);
        }
    }
    useEffect(()=>{
        fetchData();
    },[param , category]);
    return {data , loading , error };
}