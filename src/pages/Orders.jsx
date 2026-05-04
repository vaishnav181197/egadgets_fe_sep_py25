import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { orderListApi,cancelOrderApi } from '../services/allApis'

function Orders() {

  const [orderList, setOrderList] = useState([])

  useEffect(() => {
    getOrderList()
  }, [])

  const getOrderList = async () => {
    const response = await orderListApi()
    console.log(response)
    if (response.status === 200) {
      setOrderList(response.data)
    }
  }

  const handleOrderCancel=async(oid)=>{
    const response=await cancelOrderApi(oid)
    console.log(response)
    if(response.status===200){
      getOrderList()
    }
  }


  return (
    <>
      <Header />
      {/* Orders Page */}
      <div style={{ minHeight: '70vh' }} className='p-2'>
        <h2>My Orders</h2>
        {/* Order List */}
        <div className='w-full p-5'>
          {
            orderList.length > 0 ?
              <>
                {
                  orderList.map(item => (
                    <div className='border shadow bg-light mb-2'>
                      <div className="row">
                        <div className="col-2">
                          <img src={item.product.image}
                            alt="orderitem" width={'100%'} />
                        </div>
                        <div className="col-10 py-2">
                          <h4>{item.product.title}</h4>
                          <p>Price : Rs.{item.product.price}</p>
                          <p>Order Date : <span>{item.created_at}</span> </p>
                          {
                            item.status == "Pending" ?
                              <>
                                <p>Status : <span className='text-warning'>{item.status}</span></p>
                                <button onClick={()=>{handleOrderCancel(item.id)}} className="btn btn-outline-danger my-2">Cancel Order</button>
                              </>
                              :
                              <p>Status : <span className='text-info'>{item.status}</span></p>
                          }

                        </div>
                      </div>
                    </div>
                  ))
                }

              </>
              :
              <div className='d-flex justify-content-center'>
                <img src="https://cdni.iconscout.com/illustration/premium/thumb/no-order-illustration-svg-download-png-14686844.png" alt="no-orders"
                  width={'50%'} />
              </div>
          }


        </div>
      </div>
      <Footer />
    </>
  )
}

export default Orders