import StudentDTO from "../dto/StudentDTO.js";// inna folder ekema kenekwa import krnne ./
import student_db from "../db/DB.js";
import {add_student, delete_student, get_student_detail, get_students} from "../model/StudentModel.js";
let tr;

//======load Student tbl========//
const load_student_table = (student_obj) => {
    $("#student-tbl-body").empty();
    let student_list = get_students();
    student_db.map((obj, index ) => {
        let tbl_row = `<tr><td>${student_obj.f_name}</td><td>${student_obj.l_name}</td><td>${student_obj.address} </td></tr>`;
        $('#student-tbl-body').append(tbl_row);
    });
}

//====add student=====//
$('#student-save-btn').on( 'click', function () {
    // console.log('save btn clicked')
    let f_name = $('#f_name').val();
    let l_name = $('#l_name').val();
    let address = $('#address').val();
    //  console.log("fname: "+f_name);
    //  console.log("lname: "+l_name);
    //  console.log("address: "+address);
    //
    //
    // let tbl_row = "<tr><td>" + f_name + "</td><td>" + l_name + "</td><td>" + address + "</td></tr>"
    //  $("#student-tbl-body").append(tbl_row);


    //===== select student ======//
    // $("tr").on('click', () => {
    //     console.log('tr clicked')
    // })

    // let student_obj= {
    //     f_name: f_name,
    //     l_name: l_name,
    //     address: address
    // };

    // add_student_record(f_name, l_name, address);

    //add student
    add_student(f_name, l_name, address)
    // let student_obj = new StudentDTO(f_name, l_name, address);
    // student_db.push(student_obj)
    load_student_table();
    // add_student_record(student_obj);

});

// $('#student-tbl-body').on('click', 'tr', function () {// arrow function wont work here
//     // let result = $(this).index();
//     // console.log(result);
//     let tds = $(this).children();
//     let f_name = tds.eq(0).text();//name
//     let l_name = tds.eq(1).text();//lname
//     let address = tds.eq(2).text();//address
//
//     $("#f_name").val(f_name);
//     $("#l_name").val(l_name);
//     $("#address").val(address);
//
// });

$('#student-tbl-body').on( 'click', 'tr', function () {
    // tr = $(this);

    tr = $(this).index();
    // let tds = $(this).children();
    let student_obj = get_student_detail(tr);

    // let f_name = tds.eq(0).text();//name
    // let l_name = tds.eq(1).text();//lname
    // let address = tds.eq(2).text();//address

    $("#f_name").val(student_obj.f_name);
    $("#l_name").val(student_obj.l_name);
    $("#address").val(student_obj.address);

});

$('#student-delete-btn').on( 'click', function () {
    // tr.remove();

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            delete_student(tr);
            load_student_table()
            $("student-reset-btn").click()

            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        }
    });
    
    // student_db.splice(tr, 1);
    // load_student_table();
    // $("student-reset-btn").click()

});


