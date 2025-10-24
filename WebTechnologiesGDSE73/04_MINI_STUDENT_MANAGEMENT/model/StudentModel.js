import student_db from "../db/DB.js";
import StudentDTO from "../dto/StudentDTO";
//=====add student=====//

const add_student = (f_name, l_name, address) => {
    // student_db.push(obj)
    let student_obj = new StudentDTO(f_name, l_name, address);
    student_db.push(student_obj)
}

//=====update======//

//=====delete=====//

const delete_student = (obj) => {
    return student_db.splice(index, 1);
}

//===get students===//

const get_students = () => {
    let student = student_db.sl(tr, 1)
    return student;
}

//===get student===//
const get_student_detail = (index) => {

    return student[index];
}

export {add_student, delete_student, get_students, get_student_detail};