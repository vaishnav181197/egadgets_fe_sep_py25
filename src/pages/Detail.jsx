import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FaCartPlus } from "react-icons/fa6";
import { useParams } from 'react-router-dom';
import { getProductByIdApi, addProductReviewApi, addtoCartApi } from '../services/allApis';
import { toast } from 'react-toastify';

function Detail() {
  const [product, setProduct] = useState({})
  const [review, setReview] = useState({ review: "" })
  const { id } = useParams()
  console.log(id)

  useEffect(() => {
    getProduct()
  }, [])

  const getProduct = async () => {
    const response = await getProductByIdApi(id)
    console.log(response)
    if (response.status === 200) {
      setProduct(response.data)
    }
  }

  const addReview = async () => {
    const response = await addProductReviewApi(id, review)
    console.log(response)
    if (response.status === 200) {
      toast.success("Review Added!")
      getProduct()
    }
    else {
      toast.error("Review Adding Failed!!!")
    }
  }

  const handleAddToCart = async () => {
    const response=await addtoCartApi(id)
    console.log(response)
    if(response.status===200){
      toast.success("Product Added to Cart")
    }
    else{
      toast.error("Something Went Wrong!!")
    }
  }

  return (
    <>
      <Header />
      {/* Details Page */}
      <div style={{ minHeight: '70vh' }}>
        {/* product Details */}
        <div className='container-fluid row'>
          <div className="col-sm-12 col-md-6">
            <img src={product?.image} alt="product"
              width={'100%'} />
          </div>
          <div className="col-sm-12 col-md-6 d-flex flex-column justify-content-center">
            <h1>{product?.title}</h1>
            <div className='d-flex justify-content-between my-2'>
              <h4>RS.{product?.price}</h4>
              <h4><em>{product?.category}</em></h4>
            </div>
            <p style={{ textAlign: 'justify' }}>
              {product?.description}
            </p>
            <div className='my-5'>
              <button className="btn btn-outline-success" onClick={handleAddToCart}>
                <FaCartPlus />
                Add to cart
              </button>
            </div>
          </div>
        </div>
        {/* Reviews */}
        <div className='container-fluid row p-5 bg-light border border-t-1'>
          <div className="col-sm-12 col-md-4">
            {/* Review Add */}
            <h6>Add your Review*</h6>
            <textarea name="" id="" onChange={(e) => { setReview({ review: e.target.value }) }} className="form-control"></textarea>
            <button className="btn btn-primary my-2" onClick={addReview}>Submit</button>
          </div>
          <div className="col-sm-12 col-md-8">
            {/* Review List */}
            {
              product?.reviews?.length > 0 ?
                <>
                  {
                    product?.reviews?.map(review => (
                      <div className='border border-1 border-dark rounded p-2 mb-2'>
                        <h6 style={{ textAlign: 'justify' }}>
                          {review.review}
                        </h6>
                        <div className='d-flex justify-content-between'>
                          <p>{review.created_at.split('T')[0]}</p>
                          <p className='text-end'><em>- {review?.user?.first_name} {review?.user?.last_name}</em></p>
                        </div>

                      </div>
                    ))
                  }
                </>
                :
                <div className="text-center">
                  <h6>No Reviews</h6>
                </div>
            }




          </div>
        </div>


      </div>
      <Footer />
    </>
  )
}

export default Detail