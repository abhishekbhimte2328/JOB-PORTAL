// import jwt from "jsonwebtoken";

//  const isAuthenticated = async (req, res, next)=>{
//     try {
//         const token = req.cookies.token;
//         if(!token){
//             return res.status(401).json({
//                 message:"user not authenticated",
//                 success: false,
//             })
//         }
//         const decode = await jwt.verify(token, process.env.SECRET_KEY);
//         if (!decode){
//             return res.status(401).json({
//                 message:"invailed token",
//                 success:false
//             })
//         };
//         req.id = decode.userId;
//         next();
//     } catch (error) {
//         console.log(error);
        
//     }
//  }
//  export default isAuthenticated;


 import jwt from "jsonwebtoken";

const isAuthenticated = async (req, res, next) => {
    try {
        // Access cookies correctly
        const token = req.cookies.token;  
        if (!token) {
            return res.status(401).json({
                message: "User not authenticated",
                success: false,
            });
        }

        // Verify the token
        const decode = await jwt.verify(token, process.env.SECRET_KEY);
        req.id = decode.userId;  // Save userId to request object

        next();
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error",
            success: false,
        });
    }
};

export default isAuthenticated;
