import {animationDrawAutoClicke} from "./animItems.js"

class WorkItem {

    constructor(item, targetObj) {     
      this.id = item.id;
      this.name = item.name;
      this.price = item.price;
      this.power = item.power;
      this.level = item.level;
      this.isBuy = item.isBuy;
      this.numbers = item.numbers;

      this.targetObj = targetObj;
    }

  improvements() {}

  onBug() {}

  getSaveData() {
      return {
          id: this.id,
          level: this.level,
          timer: this.timer,
          power: this.power,
          addClicke: this.addClicke,
          isBuy: true
      };
  }
}

class AutoClicker extends WorkItem {
  constructor(item, targetObj) {
    super(item, targetObj);
    this.interval = null;
    this.timer = 2000;
    this.addClicke = 1;

    this.animation = new animationDrawAutoClicke(item.numbers);
  }

  improvements() {
    this.timer = Math.max(50, this.timer - 50);
    this.addClicke += this.power;

    clearInterval(this.interval);
    this.onBug();
  }

  onBug() {
    this.interval = setInterval(() => {
      this.targetObj.handleClick(this.addClicke);
    }, this.timer);
  }
  
}

class Assistant extends AutoClicker {
    constructor(item, targetObj ) {
    super(item, targetObj);
    this.timer = 9000;
    this.addClicke = 3;
    this.power = 3;
  }
}

export {AutoClicker, Assistant};

