import { useState } from "react";

const Home = ()=>{
    const [data, setData] = useState([])
    const handleGetProducts = async ()=>{
        const res = await fetch('api/products')
        console.log(res);
        const products = await res.json()

        setData(products)
        
    }
    return (
        <>
        <button onClick={handleGetProducts}>
            get products
        </button>
            <ul>
                {data.map(d=>(
                    <li key={d.title}>
                        {d.title} - {d.price}
                    </li>
                ))}
            </ul>
        </>
    )
}

export default Home;