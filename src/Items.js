class WorkItem {

    constructor(item) {     
      this.id = item.id;
      this.name = item.name;
      this.price = item.price;
      this.power = item.power;
      this.level = item.level;
      this.isBuy = item.isBuy;
    }

  improvements() {}

  onBug() {}
}

class AutoClicker extends WorkItem {
  constructor(item, targetObj) {
    super(item, targetObj);
    this.targetObj = targetObj;
    this.interval = null;
    this.timer = 5000;
    this.addClicke = 1;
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
    constructor(item, targetObj) {
    super(item, targetObj);
    this.timer = 9000;
    this.addClicke = 3;
    this.power = 3;
  }
}

export {AutoClicker, Assistant};

