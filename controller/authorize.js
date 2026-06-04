
exports.authorize = (...roles)=>{

    return async(req,res,next)=>{
       let roleExisted=  roles.includes(req.user.role)
       console.log(roleExisted)

       if(!roleExisted){
        return res.json(404).json({message:"access denied",status:"false"})
       }

       next()
    }
}