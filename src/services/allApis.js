import base_url from "./base_url";
import commonApi from "./commonApi";

//user signup
export const userSignUpApi=async(data)=>{
    return await commonApi(`${base_url}/signup/`,"POST",data,"")
}

//user login - token creation
export const userSignInApi=async(data)=>{
    return await commonApi(`${base_url}/token`,"POST",data,"")
}

//product list - category based
export const getProductListApi=async(category)=>{

    const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    console.log(header)
    return await commonApi(`${base_url}/products/?category=${category}`,"GET",null,header)
}

//get product by id
export const getProductByIdApi=async(id)=>{
    const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/products/${id}/`,"GET",null,header)
}

//add review to product
export const addProductReviewApi=async(id,data)=>{
    const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/products/${id}/addreview/`,"POST",data,header)
}

//add product to cart
export const addtoCartApi=async(id)=>{
    const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/products/${id}/addtocart/`,"POST",{},header)
}

//get cart list
export const getcartListApi=async()=>{
    const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/cartlist/`,"GET",{},header)
}

//remove from cart
export const removeFromCartApi=async(id)=>{
    const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/cartlist/${id}/`,"DELETE",{},header)
}

//place order
export const placeOrderAPi=async(id)=>{
    const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/cartlist/${id}/placeorder/`,"POST",{},header)
}

export const orderListApi=async()=>{
    const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/orders/`,"GET",{},header)
}

export const cancelOrderApi=async(oid)=>{
    const header={
        "Authorization":`Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_url}/orders/${oid}/cancelorder/`,"PATCH",{"status":"Cancelled"},header)
}