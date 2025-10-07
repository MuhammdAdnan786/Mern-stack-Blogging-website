// export const bloghandler = (req, res) => {
//   res.send("Blog created!");
// };

import blog from "../model/blogschema.js";

export async function bloghandler(req,res) {
    try{
        const {title,description,auther,file}=req.body;
        const post=await blog.create({
            file:req.file.originalname,
            title,
            description,
            auther,
        })
        if(!post){
            return res.json({msg:"Blog not created!",success:false,status:400});
        }
        res.json({msg:"blog created!",success:true,status:200,data:post})
    }catch(err){
        return res.json({msg:"Server error",succes:false,status:400});
    }
}


export async function Fetcher(req,res){
    try{
        const post=await blog.find({});
         if(!post){
            return res.json({msg:"There is no blog present",status:400,succes:false})
         }
         return res.json({post:post,msg:"blog is ready",succes:true,status:200});
    }catch(err){
        return res.json({msg:"Something went wrong",succes:false,status:400});
    }
}

export async function specificPost(req,res){
    try{
        const {id}=req.params;
        const post=await blog.findById(id);
      if(!post){
        return res.json({msg:"Blog not present !",succes:false,status:404});
      }
      return res.json({msg:"post fetched!",status:200,succes:true,post:post});
    }catch(err){
        return res.json({msg:"something went wrong!",succes:false,status:404});
    }
}

export async function Edit(req,res) {
    try{
       const {id}=req.params;
       const {file,auther,title,description}=req.body;
       const updatepost=await blog.findByIdAndUpdate(id,{
        title:title,
        description:description,
        auther:auther,
        file:file
       })
       console.log(updatepost);
       if(!updatepost){
        return res.json({msg:"not updated Successfuly!",success:false,status:404})
       }
       return res.json({msg:"updated successfully!",status:200,success:true})
    }catch(err){
        return res.json({msg:"Something Went wrong!",success:false,status:404});
    }
    
}
export async function Delete(req,res){
    try{
        const {id}=req.params;
        const deletepost=await blog.findByIdAndDelete(id);
        if(!deletepost){
            return res.json({msg:"Post not deleted!",success:false,})
        }
        return res.json({msg:"Post deleted successfully!",success:true})
    }catch(err){
        return res.json({msg:"Post not deleted yet!",success:false});
    }
}
