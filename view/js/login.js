const login = async (e)=>{
  try{
     e.preventDefault()
     const form = e.target
     const data = {
        email: form.elements[0].value.trim(),
        password: form.elements[1].value.trim()
     }
     const res = await axios.post('http://localhost:8080/api/login',data)
     new swal({
        icon: 'success',
        title: res.data.message,
     }).then(()=>{
        window.location = '../app/dashboard.html'
     })
  }
  catch(err){
    new swal({
        icon: 'error',
        title: err.response.data.message,
    })
  }
}