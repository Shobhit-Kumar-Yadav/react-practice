import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return(
    <div className='flex py-4 px-8 bg-cyan-600 justify-between'>
      <h2 className="text-xl">Shobhit Yadav</h2>
      <div className="flex gap-10">
        <Link className="text-lg" to='/'>Home</Link>
        <Link className="text-lg" to='/about'>About</Link>
        <Link className="text-lg" to='/courses'>Courses</Link>
        <Link className="text-lg" to='/product'>Product</Link>
      </div>
    </div>
  )
};

export default Navbar;