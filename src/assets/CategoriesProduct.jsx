import React,{useState,useEffect} from 'react'
import Navigation from './Navigation'
import axios from 'axios'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import "./ProductsPage.css"
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom'

function CategoriesProduct() 
{
    const [data,setData]=useState([])
    const {category}=useParams()
    function PullData()
    {
    axios.get(`https://fakestoreapi.com/products/category/${category}`).then((result)=>{setData(result.data)})
    }
    useEffect(()=>{PullData()},[])
    return (
    <div>
        <Navigation/>
        <div class='products-info-box' >
            {data.map((item,index)=>{
                console.log(item.image);
                return(
            <Card key={index} style={{ width: '18rem' }}>
            <Card.Img className='product-image'variant="top" src={item.image} />
            <Card.Body>
                <Card.Title>${item.price} USD</Card.Title>
                <Card.Text>
                    {item.title}
                </Card.Text>
                <Link to={`/shopNow/${item.id}`}><Button variant="primary">Buy now</Button></Link>
            </Card.Body>
            </Card>)})}
        </div>
    </div>
  )
}
export default CategoriesProduct