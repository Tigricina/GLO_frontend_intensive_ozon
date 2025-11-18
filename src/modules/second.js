import getData from "./getData";
import postData from "./postData";

const second = () => {
  const cartBtn = document.getElementById("cart");

  getData().then((data) => {
    console.log(data);
  });

  // cartBtn.addEventListener("click", () => {
  //   postData().then((data) => {
  //     console.log(data);

  //     getData().then((data) => {
  //       console.log(data);
  //     });
  //   });
  // });
  //console.log(getData());

  /*cartBtn.addEventListener("click", () => {
    getData().then((data) => {
      console.log(data);
    });
  });*/
};

export default second;
