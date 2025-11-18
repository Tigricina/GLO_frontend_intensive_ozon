const getData = () => {
  //console.log("getData");
  //return[1, 2, 3, 4, 5]
  return fetch("https://like-ozon-default-rtdb.firebaseio.com/goods.json").then(
    (response) => {
      return response.json();
    }
  );
  //.then((response) => response.json())
  //.then((json) => console.log(json));
};

export default getData;
