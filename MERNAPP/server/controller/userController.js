import User from "../model/userModel.js";


export const create = async (req, res) => {
    try {

        const newUser = new User(req.body);
        const { email } = newUser;

        const userExist = await User.findOne({ email });
        if (userExist) {
            return res.status(400).json({ message: "email already exists ..." });
        }

        const savedData = await newUser.save();
        // return res.status(200).json(savedData);
        return res.status(200).json({ message: "User created successfully." });

    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
}


export const getAllUsers = async (req, res) => {
    try {

        const userData = await User.find();
        if (!userData || userData.length === 0)
            return res.status(404).json({ message: "User Data not found..." });

        return res.status(200).json(userData);

    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
}

export const getUserById = async (req, res) => {
    try {
        const id = req.params.id;

        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "User Not found ..." });
        }

        return res.status(200).json(userExist);

    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
}


export const updateUser = async (req, res) => {
    try {
        const id = req.params.id;

        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "User Not found ..." });
        }

        const updatedData = await User.findByIdAndUpdate(id, req.body, { new: true });
        // return res.status(200).json(updatedData);
        return res.status(200).json({ message: "User has been updated successfully" });

    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
}



export const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;

        const userExist = await User.findById(id);
        if (!userExist) {
            return res.status(404).json({ message: "User Not found ..." });
        }

        await User.findByIdAndDelete(id);
        return res.status(200).json({ message: "user has been deleted successfully " });

    } catch (error) {
        return res.status(500).json({ errorMessage: error.message });
    }
}