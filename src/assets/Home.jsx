import React, { useEffect, useState } from 'react'
import Navigation from './Navigation'
import electronics from "./images/electronics.jpg"
import Jewellery from './images/jewellery.jpg'
import menwear from "./images/menwear.jpg"
import womenwear from "./images/womenwear.jpg"
import './Home.css'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Card from 'react-bootstrap/Card';

function Home() {
  const [category,setCategory]=useState([])
    function PullData()
    {
    axios.get('https://fakestoreapi.com/products/categories').then((result)=>{setCategory(result.data)})
    }
    useEffect(()=>{PullData()},[])
    const homeimage=[{id:1,photo:electronics},
                      {id:2,photo:Jewellery},
                      {id:3,photo:menwear},
                      {id:4,photo:womenwear}]
  return (
    <div>
        <Navigation/>
        <h1>Products</h1>
        <div class='home-category-box'>
       
             {category.map((data,index)=>{return(
            
             <Link to={`/categoriesProduct/${data}`} style={{ textDecoration: 'none' }}> <Card key={index} style={{ width: '18rem' }}>
             <Card.Img variant="top"  class="home-category-image" src={homeimage[index].photo} />
              <Card.Body>
              <Card.Title class='category-title'>{data}</Card.Title>
              </Card.Body>
              </Card></Link>
             )})}
        </div>
    </div>
  )
}

export default Home