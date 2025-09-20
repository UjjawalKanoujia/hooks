import React1, {useEffect} from 'react'

const Navbar = ({color}) => {
   //Run on every render
  useEffect(() => {
    alert("Hey I will runn on every render")
  })

//Run only on first render
  useEffect(() => {
    alert("Hey welcome to my page. This is the first render")
  },[])

//Run only when certain value change
  useEffect(() => {
    alert("Hey I am running because color was changed")
  },[color])

//Example of cleanup function
  useEffect(() => {
    alert("Hey welcome to my page. This is the first render of app.jsx")
    return () => {
      alert("component was unmounted")
    }
  }, [])
  
    
  return (
    <div>
      i am provider {color} color..
    </div>
  )
}

export default Navbar
 