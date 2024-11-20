import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import './index.css'


function NavBar(){
  return (
    <nav className='bg-teal-600 text-cyan-50 text-center p-1 m-4 font-sans font-bold rounded-lg  top-0 z-10 fixed left-20 right-20' >Gallery</nav>
  )
}
function Random(){
  let a=Math.floor(300*Math.random())+600;
  let b=`https://picsum.photos/500/${a}`
  return (<div><a href={b}><img className='p-1 m-2 rounded-md shadow-slate-700 shadow-lg bg-white cursor-pointer' src={b} alt='' href={b}/></a></div>
  )
}

function ImageS(){
  
  return (
    <div className='lg:columns-5 md:columns-3 sm:columns-1 m-10 '>
     <Random/><Random/><Random/><Random/><Random/><Random/>
      <Random/><Random/><Random/><Random/><Random/>
    </div>
  )
}
function AboutEnd(){
  return (
    <div className="bg-slate-900 text-white flex justify-around items-center p-3 mt-4">
    <a href="#" className="hover:text-teal-400">Home</a>
    <a href="#" className="hover:text-teal-400">About Us</a>
    <a className="text-teal-400">Gallery</a>
    <a href="#" className="hover:text-teal-400">Our Projects</a>
    <a href="#" className="hover:text-teal-400">Contact Us</a>
  </div>
  )
}

function MainRender(){
  return (
    <div className="flex flex-col min-h-screen">
    <NavBar />
    <div className="flex-grow mt-16">
      {/* Add some top margin to avoid overlapping with the fixed NavBar */}
      <ImageS />
    </div>
    <AboutEnd />
  </div>
  )
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <MainRender/>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
