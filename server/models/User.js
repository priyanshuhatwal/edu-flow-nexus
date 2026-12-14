import mongoose from "mongoose";
import validator from "validator"
import bcrypt from "bcryptjs";
const SALT_ROUNDS = Number(process.env.SALT_ROUNDS || 12);

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        minlength: 2,
        maxlength: 80
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        validate: [validator.isEmail, 'Invalid email']
    },
    password: {
        type: String,
        required: true,
        minlength: 6,
        // select: false
    },
    role: {
        type: String,
        enum: ["student", 'teacher', 'admin', 'staff'],
        default: "student"
    },
    status: {
        type: String,
        enum: ["active", 'inactive', 'suspeded'], default: "active"
    },

    lastLogin: {
        type: Date
    },

    profilePic: {
        type: String
    },
    metadata: {
        type: mongoose.Schema.Types.Mixed
    },
},
    {
        timestamps: true
    }

)


//hash password
userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    this.password = await bcrypt.hash(this.password, salt)
    next()
})



//compare password before save
userSchema.methods.comparePassword = async function (plain = "") {
    return await bcrypt.compare(plain, this.password)
}




const User = mongoose.model.User || mongoose.model('User', userSchema);

export default User

