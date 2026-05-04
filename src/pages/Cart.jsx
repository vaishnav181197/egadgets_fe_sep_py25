import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { FaRegTrashAlt } from "react-icons/fa";
import { getcartListApi,removeFromCartApi,placeOrderAPi } from '../services/allApis';
import { toast } from 'react-toastify';

function Cart() {

  const [cartList, setCartList] = useState([])

  useEffect(() => {
    getData()
  }, [])

  const getData = async () => {
    const response = await getcartListApi()
    console.log(response)
    if (response.status === 200) {
      setCartList(response.data)
    }

  }

  const handlePlaceOrder=async(id)=>{
    const response=await placeOrderAPi(id)
    console.log(response)
    if(response.status===200){
      toast.success("Order Successfully placed!!")
      getData()
    }
    else{
      toast.error("Something Went Wrong!!")
    }
  }

  const removeFromCart=async(id)=>{
    const response=await removeFromCartApi(id)
    if(response.status===204){
      toast.success("Item Removed!")
      getData()
    }
    else{
      toast.error("Something went wrong!!")
      console.log(response)
    }
  }


  return (
    <>
      <Header />
      {/* Cart Page */}
      <div className='container-fluid p-3' style={{ minHeight: '70vh' }}>
        <h2>Cart Summery</h2>

        <div className='row'>

          <div className="col-sm-12 col-md-9">
            {
              cartList.length > 0 ?
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>SL</th>
                      <th>Item</th>
                      <th>Image</th>
                      <th>Price</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      cartList.map(cart => (
                        <tr>
                          <td>{cart.id}</td>
                          <td>{cart.product.title}</td>
                          <td>
                            <img src={cart.product.image}
                              alt="cartitem" height={'250px'} />
                          </td>
                          <td>Rs.{cart.product.price}</td>
                          <td>
                            <button className="btn btn-danger" onClick={()=>{removeFromCart(cart.id)}}>
                              <FaRegTrashAlt />
                            </button>
                            <br />
                            <button className="btn btn-success mt-3" onClick={()=>{handlePlaceOrder(cart.id)}}>Place Order</button>
                          </td>
                        </tr>
                      ))
                    }

                  </tbody>
                </table>
                :
                <h2 className="text-center text-danger">No Items Added Yet!!</h2>
            }


          </div>
          <div className="col-sm-12 col-md-3">
            <div className='border border-2 p-2'>
              <h2>Total Items : <span className='text-danger'>{cartList.length}</span></h2>
              <h4>Total Price : <span className='text-danger'>Rs.{cartList.reduce((prev,item)=>prev+item.product.price,0)}</span></h4>
            </div>
          </div>

        </div>


      </div>
      <Footer />
    </>
  )
}

export default Cart