import jwt from 'jsonwebtoken';

export const auth = async (req, res, next) => {
    try {
        console.log('Checking authorization header:', req.headers.authorization);
        
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            console.log('No token provided');
            return res.status(401).json({ message: 'No authentication token provided' });
        }

        const jwtSecret = process.env.JWT_SECRET || "dev_jwt_secret";
        const decoded = jwt.verify(token, jwtSecret);
        console.log('Decoded token:', decoded);
        
        req.user = decoded;
        next();
    } catch (error) {
        console.error('Auth middleware error:', error);
        res.status(401).json({ message: 'Invalid token' });
    }
};