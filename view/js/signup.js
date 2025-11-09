const signup = async (e)=>{
  try{
    e.preventDefault()
    const form = e.target
    const data = {
        fullname: form.elements[0].value,
        email: form.elements[1].value,
        password: form.elements[2].value,
    }
    const res = await axios.post('http://localhost:8080/api/signup', data)
    new swal({
        icon: 'success',
        title: res.data.message,
        text: 'Click OK to go Login Page'
    }).then(()=>{
        window.location = 'index.html'
    })
    
  }
  catch(err){
   new swal({
    icon: 'Error',
    title: err.response.data.message
   })
    
  }
}