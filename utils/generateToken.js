import jwt from "jsonwebtoken";
// jwt token to asign for login and authen
const generateToken = (id) => {

    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );
};

export default generateToken;