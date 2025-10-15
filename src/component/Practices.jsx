import React from 'react'
 import { useFormik } from 'formik';

const practices = () => {

const formik = useFormik({
  initialValues: {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  },
  
onSubmit: async (values, { resetForm }) => {
  try {
    const res = await fetch(" https://script.google.com/macros/s/AKfycbyfaESh-2PLjbADZYcpAcKY-YJtMKmKrbJZIorCVx6KrfQsNpOOeOSmPBXZ5UkJihbRBQ/exec", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(values).toString(),
    });

    

    if(res.ok){
      alert("Signup SuccessFull!");

      setTimeout(() => {
        resetForm();
      }, 2000);
    }else{
      alert("Something went wrong on server!")
    }
    
  } catch (err) {
    alert("SuccessFull!");
    
      setTimeout(() => {
        resetForm();
      }, 2000);
    console.error("❌ Error:", err);
    
    }}
  
});
  return (
    <div>
      <h2 className='text-5xl font-semibold'>User Signup</h2>
      <form className='bg-gray-700  h-auto py-4 my-8 w-150 mx-auto rounded-2xl'onSubmit={formik.handleSubmit} >
         <label htmlFor='firstName' className='text-2xl'>FirstName:</label>
         <input type='text' name='firstName' id='firstName' className='bg-white h-12 my-2 mx-4 w-90 rounded-xl outline-none text-black px-3 text-lg'onChange={formik.handleChange} value={formik.values.firstName} required/><br/>
        <label htmlFor='lastName' className='text-2xl'>LastName:</label>
         <input type='text' name='lastName' id='lastName' className='bg-white h-12 my-2 mx-4 w-90 rounded-xl outline-none text-black px-3 text-lg' onChange={formik.handleChange} value={formik.values.lastName} required/><br />
         <label htmlFor='email' className='text-2xl'>Email:</label>
         <input type='email' name='email' id='email' className='bg-white h-12 my-2 ml-12 w-90 rounded-xl outline-none text-black px-3 text-lg' onChange={formik.handleChange} value={formik.values.email} required/><br />
         <label htmlFor='password' className='text-2xl'>Password:</label>
         <input type='password' name='password' id='password' className='bg-white h-12 my-2 ml-2 w-90 rounded-xl outline-none text-black px-3 text-lg' onChange={formik.handleChange} value={formik.values.password} required/><br />

         <button type='submit' className='px-4  my-3 bg-green-400 py-1 text-2xl  rounded-lg hover:bg-orange-500 transition-all duration-300 hover:text-black'>Signup</button>

      </form>
    </div>
  )
}

export default practices


// try {
//         await fetch(scriptURL, {
//           method: "POST",
//           body: JSON.stringify(values),
//         });

//         alert("✅ Signup successful! Data added to Google Sheet.");
//         resetForm(); 
//       } catch (error) {
//         alert("❌ Error sending data!");
//         console.error(error);
//       }
//     },