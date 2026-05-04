import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Carousel from 'react-bootstrap/Carousel';
import { Link } from 'react-router-dom';

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Home() {

    const categories = [
        { name: "SmartPhone", image: "https://png.pngtree.com/png-vector/20190429/ourmid/pngtree-smartphone-icon-png-image_1003223.jpg" },
        { name: "Tablets", image: "https://images.vexels.com/media/users/3/128110/isolated/preview/14b21512965c5bc61b4418e91c96ceda-isometric-tablet-device.png" },
        { name: "SmartWatch", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRhL5r9jp71mZUvJ9cW-4xPrr7b1nIQA6eLg&s" },
    ]

    return (
        <>
            <Header />

            {/* Home Page */}
            <div style={{ minHeight: '70vh' }} className='p-3'>
                {/* Carousel */}
                <Carousel>
                    <Carousel.Item>
                        <img src="https://static.vecteezy.com/system/resources/previews/002/257/879/non_2x/gadget-banner-vector.jpg" alt="banner1"
                            height={'40%'} width={'100%'} />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img src="https://mir-s3-cdn-cf.behance.net/project_modules/fs/d1fa2f93546277.5e67adbfa56c3.jpg" alt="banner2"
                            height={'40%'} width={'100%'} />
                    </Carousel.Item>
                    <Carousel.Item>
                        <img src="https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/019d6593546277.5e67b7f98f2d9.jpg" alt="banner3"
                            height={'40%'} width={'100%'} />
                    </Carousel.Item>
                </Carousel>
                {/* Categories - Cards */}
                <h2 className="text-center mt-5 mb-2">Categories</h2>
                <div className='d-flex justify-content-around gap-3 flex-wrap mb-5'>
                    {
                        categories.map(item => (
                            <Card style={{ width: '18rem' }}>
                                <Link to={`/products/${item.name}`}>
                                    <Card.Img variant="top" src={item?.image} />
                                </Link>
                                <Card.Body>
                                    <Card.Title className='text-center'>{item?.name}</Card.Title>
                                    {/* <Button variant="primary">Go somewhere</Button> */}
                                </Card.Body>
                            </Card>
                        ))
                    }


                </div>

            </div>

            <Footer />
        </>

    )
}

export default Home