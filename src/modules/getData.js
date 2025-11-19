const getData = (str) => {
  return fetch(
    `https://like-ozon-default-rtdb.firebaseio.com/goods.json?${
      str ? `search=${str}` : ""
    }`
  ).then((response) => {
    return response.json();
  });
};

export default getData;
