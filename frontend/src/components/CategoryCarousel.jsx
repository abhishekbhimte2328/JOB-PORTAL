// import React from "react";
// import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
// import { Button } from "./ui/button";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { setSearchQuery } from "@/redux/jobSlice";

// const category = [
//   "Frontend developer",
//   "Backend Developer",
//   "Data Science",
//   "Grapics Designer",
//   "Full Stack Developer"
// ];
// const CategoryCarousel=()=> {

//   const dispatch= useDispatch();
//   const navigate = useNavigate();

//   const searchJobHandler = (query) => {
//        dispatch(setSearchQuery(query));
//        navigate("/browse");
//      };

//   return (
//     <div>
//       <Carousel className="w-full max-w-xl mx-auto my-20">
//         <CarouselContent>
//           {
//           category.map((cat, index) => (
//             <CarouselItem className="md:basis-1/2 lg-basis-1/3">
//                 <Button onClick={()=>searchJobHandler(cat)} variant="outline" className="rounded-full">{cat}</Button>
//             </CarouselItem>
//           ))
//           }
//         </CarouselContent>
//         <CarouselPrevious/>
//         <CarouselNext/>
//       </Carousel>
//     </div>
//   )
// }

// export default CategoryCarousel



import React from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { Button } from "./ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
// import { setSearchQuery } from "@/redux/jobSlice";

const category = [
  "Frontend Developer",
  "Backend Developer",
  "Data Science",
  "Graphics Designer",
  "Full Stack Developer"
];

const CategoryCarousel = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (query) => {
    if (!query.trim()) return; // Prevents empty queries
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div>
      <Carousel className="w-full max-w-xl mx-auto my-20">
        <CarouselContent>
          {category.map((cat, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <Button
                onClick={() => searchJobHandler(cat)}
                variant="outline"
                className="rounded-full"
              >
                {cat}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
