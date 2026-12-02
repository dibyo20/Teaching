const userModel = require("./model.js");

const user = new userModel({
    name: "Ramiz",
    email: "ramiz@gmail.com",
    password: "123456",
    age: 20,
});

const User = async () => {
    const findUser = await userModel.findByIdAndDelete({_id: "6b1068e30029a2fdd6a9dd48"});
    console.log(findUser);

    await user.save();
}

module.exports = User;

