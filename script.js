// localStorage.setItem('name',"adelina")
//  alert(localStorage.getItem('name'))
// localstorage
// localStorage.setItem("key","value")
// localStorage.getItem('key')
// setItem-маалыматты киргизет
// getItem-маалыматты чыгыраt
//localStorage.removeItem('key')-очурот
// const arr ={
//     name:'adelina',
//     city:"Karakol"
// }
// localStorage.setItem("user",JSON.stringify(arr))
// localStorage.setItem("message","hello")
// alert(localStorage.getItem('message'))

function but1() {
  localStorage.setItem("name", "adelina");

}

function but2() {
  const name= localStorage.getItem("name");

  const p = document.createElement("p");
  p.innerHTML= name;


  document.body.append(p);
}