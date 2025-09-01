const Student =require('../models/Student');
const cloudinary=require('cloudinary').v2;
 async  function addstudent(req,res){
    try{
        // console.log(req.body,'req.body');
        // console.log(req.file,"req.file...");
        let result;
        if(req.file){
            cloudinary.config({
                cloud_name:'dqi8ije0w',
                api_key:'248645136154774',
                api_secret:'Y22CzvK8aao0QIsod8piHU1bJns'
            })
             result =await cloudinary.uploader.upload(req.file.path);
            console.log(result);
        }
         let student=new Student(req.body);
         if(req.file){
            student. studentImage=result.secure_url;
         }
         await student.save();
        //  console.log("data base updated.....");
        let students=await Student.find({})
        res.render('studentlist',{
            students:students
        });
    }catch(err){
        console.log(err);
    }
}
async function deleteStudent(req,res) {
    try {
        let studentId=req.params._id;
        console.log(studentId,'deleteStudent');
        await Student.deleteOne({_id:studentId});
        let students=await Student.find({});
        res.render('welcomadmin',{
            students:students
        })
    } catch (err) {
        console.log(err);
    }
}
async function openEditPage(req,res) {
    try {
        let studentId=req.params._id;
        console.log(studentId, 'studentId');
        let student =await Student.findOne({_id: studentId});
        if(student){
            res.render('studenteditpage',{
                student:student
            })
        }else{
            res.render('/');
        }
    } catch (err) {
        
    }
}
async function editStudent(req,res) {
    try {
        const studentId=req.params._id;
        console.log(studentId+"studentId");
        let student=await Student.findOne({ _id:studentId});
        if(student){
            console.log(req.body,"req.body");
            student.rollNo=req.body.rollNo;
            student.studentname=req.body.studentname;
            student.fatherName=req.body.fatherName;
            student.course=req.body.course;
            student.branch=req.body.branch;
            student.yearOfAdmission=req.body.yearOfAdmission;
            await student.save();
            let students=await Student.find({});
            res.render('welcomadmin',{
                students :students
            })
        }else{
            res.end("Student not found.....");
        }
    } catch (err) {
        
    }
    
}
async function studentlists(req, res) {
    try {
        let students = await Student.find({});
        res.render('list', {
            students: students
        }); 
    } catch (err) {
        console.log(err);
    }
}
module.exports={

    addstudent,
    deleteStudent,
    openEditPage,
    editStudent,
    studentlists
}