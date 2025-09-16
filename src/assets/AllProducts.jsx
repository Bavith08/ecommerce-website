import React,{useState,useEffect} from 'react'
import Navigation from './Navigation'
import axios from 'axios'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import "./ProductsPage.css"
import { Link } from 'react-router-dom';

function AllProducts() {
    const [data,setData]=useState([])
    function PullData()
    {
    axios.get('https://fakestoreapi.com/products').then((result)=>{setData(result.data)})
    }
    useEffect(()=>{PullData()},[])
  return (
    <div>
        <Navigation/>
        <div class='products-info-box' >
            {data.map((data,index)=>{
                console.log(data.image);
                return(
            <Card calss='card-all-products' key={index} style={{ width: '18rem' }}>
            <Card.Img class='card-image'variant="top" src={data.image} />
            <Card.Body>
                <Card.Title>${data.price} USD</Card.Title>
                <Card.Text>
                    {data.title}
                </Card.Text>
                <Link to={`/shopNow/${data.id}`}><Button variant="primary">Buy now</Button></Link>
            </Card.Body>
            </Card>)})}
        </div>
    </div>
  )
}

export default AllProducts