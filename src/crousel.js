// import { useState,useEffect } from "react";
// import "./corousel.css"
// const data=["https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?cs=srgb&dl=pexels-souvenirpixels-414612.jpg&fm=jpg",
// "https://images01.nicepagecdn.com/page/51/09/website-template-preview-510987.jpg",
// "https://images01.nicepagecdn.com/page/51/90/website-template-preview-519093.jpg",
// "https://images.websitebuilderexpert.com/wp-content/uploads/2015/12/Website-Template-Design-Header.jpg"
// ]
// function Crousel() {
//     const [images,setImages]=useState(0)   
//      const handleClickNext=()=>{
//         setImages((images+1)%(data.length))
//        }
//        const handleClickPrevious=()=>{
//         setImages(!images?data.length-1:images-1)
      
//         }
//         useEffect(()=>{
//             const timer=setTimeout(() => {
//                 handleClickNext();
                
//             },1000);
//             return ()=>{clearTimeout(timer)}
            
//         },[images])

//     return (
//         <>
//             <div className="crousel">
//                 <button onClick={handleClickPrevious}>pevious</button>
//                 {data.map((url,i)=>(
//                      <img src={url} alt="crouse/>))}
               
//                 <button onClick={handleClickNext}>next</button>
//             </div>
//         </>
//     );
