export const searchFilter = (goods, value) => {
  return goods.filter((goodsItem) => {
    return goodsItem.title.toLowerCase().includes(value.toLowerCase());
  });

  //     const cartBtn = document.getElementById("cart");
  //   console.log(goods);
  //   return goods;
};

export const categoryFilter = (goods, value) => {
  return goods.filter((goodsItem) => {
    return goodsItem.category === value;
  });
};
export const priceFilter = (goods, value) => {
  return goods.filter((goodsItem) => {
    return goodsItem.price === value;
  });
};
