import {User} from '../Modals/user.modal.js';
import httpStatus from 'http-status';
import bcrypt,{hash} from 'bcrypt';
import crypto from "crypto";

const register = async(req,res)=>{
    const {name,username,password} = req.body;

    try{
        const existinguser = await User.findOne({username});
        if(existinguser)
        {
            return res.status(httpStatus.FOUND).json({message:"user already exit"});
        }
        const hashedPassword = await bcrypt.hash(password,10);
        const newUser = new User({
            name:name,
            username:username,
            password:hashedPassword
        });

        await newUser.save();
        res.status(httpStatus.CREATED).json({message:"User Created"});

    }
    catch (e){
        res.json({message:`something went wrong ${e}`});

    }
}

const login = async (req, res) => {
  const { username, password } = req.body;

  // 1. Check if both fields are present
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  try {
    // 2. Check if user exists
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(httpStatus.NOT_FOUND)
        .json({ message: "User not found" });
    }

    // 3. Compare password (IMPORTANT: await)
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(httpStatus.UNAUTHORIZED)
        .json({ message: "Invalid password" });
    }

    // 4. Create token
    let token = crypto.randomBytes(20).toString("hex");

    // 5. Save token in DB
    user.token = token;
    await user.save();

    // 6. Send token
    return res.status(httpStatus.OK).json({ token });
  } catch (e) {
    return res.status(500).json({ message: "Something went wrong: " + e });
  }
};



export {login,register}; 