import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { getProductListApi } from '../services/allApis';

function Products() {

  const [products, setProducts] = useState([])
  const { cat } = useParams()

  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      getproducts()
    }

  }, [])

  const getproducts = async () => {
    const response = await getProductListApi(cat)
    console.log(response)
    if (response.status === 200) {
      setProducts(response.data)
    }
  }


  return (
    <>
      <Header />
      {/* Products List Page */}
      <div className='p-3' style={{ minHeight: '70vh' }}>
        <h2>Products</h2>

        <div className='d-flex justify-content-around flex-wrap gap-3'>

          {
            products.length > 0 ?
              <>
                {
                  products.map(item => (
                    <Card style={{ width: '18rem' }}>
                      <Link to={`/detail/${item.id}`}>
                        <Card.Img variant="top" src={item.image} alt="product" height={'300px'} />
                      </Link>
                      <Card.Body>
                        <Card.Title>{item?.title}</Card.Title>
                        <Card.Text>
                          {item?.price}
                        </Card.Text>
                      </Card.Body>
                    </Card>
                  ))
                }
              </>
              :
              <h2 className="text-center text-danger">No products available!!</h2>
          }






        </div>

      </div>
      <Footer />
    </>
  )
}

export default Products