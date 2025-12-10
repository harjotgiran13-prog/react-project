import {useState,useEffect,useMemo} from "react";
export default function Hooks()
{
    //useState for search bar
    const[search,setSearch]=useState("");
    const products=['Sunscreen','Moisturiser','Facewash','Serum'];
    
    const filteredProducts = useMemo(() => {
    return products.filter((item) =>
      item.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, products]);
    return(
        <>
        <h2>Search Products</h2> 
        <input type="text"
               placeholder="Search Product"
               value={search}
               onChange={(e)=>setSearch(e.target.value)}/>
        <ul>
        {filteredProducts.map((item) => (
          <li>
            {item}
          </li>
        ))}
      </ul>
       </>
    );
}