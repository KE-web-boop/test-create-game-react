import {AutoClicker, Assistant} from "../Items.js";

const size = {
  width: 56 * 5,
  height: 56 * 5
}

const initialItems = [
  {
    id: 1,
    name: "Автокликер",
    price: 10,
    power: 1,
    level: 0,
    isBuy: false,
    createInstance: (item, targetObj) =>  new AutoClicker(item, targetObj)
  },
  {
    id: 2,
    name: "Помощник",
    price: 50,
    power: 3,
    level: 0,
    isBuy: false,
    createInstance: (item, targetObj) =>  new Assistant(item, targetObj)
  }
];

export {initialItems, size}