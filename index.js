function showtext() {
let input_1 = document.querySelector('.input_1');
let val = input_1.value;
let input_2 = document.querySelector('.input_2');
let val_2 = +input_2.value;
if(val == 'Eslam'|| val == 'eslam' && val_2 == '123456'){
  alert('Sucsess');
}
else if(val,val_2 == ""){
 // alert('Faild')
}
else{
  alert('Your name Or Password Error')
}
}