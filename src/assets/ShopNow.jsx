import React,{useState,useEffect} from 'react'
import Navigation from './Navigation'
import axios from 'axios'
import Button from 'react-bootstrap/Button';
import './ShopNow.css'
import { useParams } from 'react-router-dom';

function ShopNow() {
  const [data,setData]=useState({})
    const {id}=useParams()
    function PullData()
    {
    axios.get(`https://fakestoreapi.com/products/${id}`).then((result)=>{setData(result.data)})
    }
    useEffect(()=>{PullData()},[])
    console.log(data)
  return (
   
    <div>
      <Navigation/>
        <div  >
              <div class='image-box'><img class='product-details-image' src={data.image}></img></div>
              <div class='products-info-box-shop-now'><h3>{data.title}</h3>
              <h3>Price : $ {data.price}</h3>
              <h5>Category : {data.category}</h5>
              <p style={{textIndent:'1cm'}} >{data.description}</p>
              <Button variant="outline-primary" size='lg'>Buy now</Button>
              </div>
              
        </div>
    </div>
  )
}

export default ShopNow