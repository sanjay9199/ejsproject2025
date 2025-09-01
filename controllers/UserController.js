const User = require('../models/User')
const Student = require('../models/Student');
const bcrypt = require('bcrypt');
async function addUser(req, res) {
    try {
      //  console.log(req.body, 'req.body');
        let user = new User(req.body);
        //  user.userType='Admin';
        let encryptredPassword = bcrypt.hashSync(req.body.password, 10);
        console.log(encryptredPassword, 'encryptredPassword');
        user.password = encryptredPassword;
        await user.save();
        res.redirect('/');
    } catch (err) {
        console.log(err);
    }
}
async function doLogin(req, res) {
    try {
       // console.log(req.body, 'req.body')
        const user = await User.findOne({ email: req.body.email });
        if (user) {
            let validPassword = await bcrypt.compare(req.body.password, user.password);
            if (validPassword) {
                if (user.userType === 'Admin') {
                let students = await Student.find({})
                    res.render('welcomadmin', {
                        students: students
                    });
                }else{
                    res.render('welcomestudent')
                }

            } else {
                res.end('<h1> Invalid email/password........')
            }
        } else {
            res.end("h1>  user does not exists.........")
        }
    } catch (err) {
        console.log(err)
    }
}
module.exports = {
    addUser,
    doLogin
}