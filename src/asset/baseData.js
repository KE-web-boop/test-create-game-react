import {AutoClicker, Assistant, MiniCook} from "../Items.js";

const size = {
  width: 56 * 5,
  height: 56 * 5
}

const numbers = [
  "./sprite/numbers/0.png",
  "./sprite/numbers/1.png",
  "./sprite/numbers/2.png",
  "./sprite/numbers/3.png",
  "./sprite/numbers/4.png",
  "./sprite/numbers/5.png",
  "./sprite/numbers/6.png",
  "./sprite/numbers/7.png",
  "./sprite/numbers/8.png",
  "./sprite/numbers/9.png",
];

const initialItems = [
  {
    id: 1,
    name: "Автокликер",
    price: 10,
    power: 1,
    level: 0,
    isBuy: false,
    numbers,
    createInstance: (item, targetObj) =>  new AutoClicker(item, targetObj)
  },
  {
    id: 2,
    name: "Помощник",
    price: 50,
    power: 3,
    level: 0,
    isBuy: false,
    numbers,
    createInstance: (item, targetObj) =>  new Assistant(item, targetObj)
  }, 
  {
    id: 3,
    name: "Мини-печеньки",
    price: 20,
    power: 3,
    level: 0,
    isBuy: false,
    numbers,
    createInstance: (item, targetObj) =>  new MiniCook(item, targetObj)
  }
];

export {initialItems, size, numbers}