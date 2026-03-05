function submit(){
    const name=document.getElementById("name");
    const mobile_no=document.getElementById("mobile_no");
    const age=document.getElementById("age");
    const address=document.getElementById("address");
    const gender=document.getElementById("gender");
    const room_type=document.getElementById("room_type");
    const days=document.getElementById("days");

    const name_value=name.value;
    const mobile_no_value=mobile_no.value;
    const age_value=age.value;
    const address_value=address.value;
    const gender_value=gender.value;
    const room_type_value=room_type.value;
    const days_value=days.value;

    const show_name=document.getElementById("show_name");
    const show_mobile_no=document.getElementById("show_mobile_no");
    const show_age=document.getElementById("show_age");
    const show_room_type=document.getElementById("show_room_type");
    const show_days=document.getElementById("show_days");
    const show_booking_amount=document.getElementById("show_booking_amount");
    const show_total_amount=document.getElementById("show_total_amount");

    show_name.textContent=name_value;
    show_mobile_no.textContent=mobile_no_value;
    show_age.textContent=age_value;
    show_room_type.textContent=room_type_value;
    show_days.textContent=days_value;



    const booking_amount=(room_type_value=="STANDARD")? days_value*1000:
                   (room_type_value=="SUITS")? days_value*5000:
                   (room_type_value=="PREMIUM")? days_value*10000:"ENTER VALID ROOMTYPE";

    show_booking_amount.textContent=booking_amount;    
    
    total_amount=booking_amount*1.18;

    show_total_amount.textContent=total_amount;


    name.value="";
    mobile_no.value="";
    age.value="";
    address.value="";
    gender.value="";
    room_type.value="";
    days.value="";
}

function printcontent(){
    const print_div=document.getElementById("print_div").innerHTML;
    const origional=document.body.innerHTML;

    document.body.innerHTML=print_div;
    window.print();

    document.body.innerHTML=origional;
}