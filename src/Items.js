import {animationDrawAutoClicke} from "./animItems.js"
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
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


class MiniCook extends WorkItem {
    constructor(item, targetObj) {
        super(item, targetObj);

        this.targetObj = targetObj;

        this.interval = null;
        this.timeout = null;

        this.timer = 4000;
        this.timerDestory = 3000;

        this.chanceEpicCook = 30;
        this.addClicke = 1;

        this.positions = {
            x: 0,
            y: 0
        };

        this.isEpic = false;
        this.isVisible = false;
    }

    improvements() {
        this.timer = Math.max(50, this.timer - 50);
        this.addClicke += this.power;

        clearInterval(this.interval);
        this.onBug();
    }

    onBug() {
        clearInterval(this.interval);

        this.interval = setInterval(() => {
            this.positions = {
                x: randomInt(100, window.innerWidth - 100),
                y: randomInt(100, window.innerHeight - 100)
            };

            this.isEpic = randomInt(0, 100) < this.chanceEpicCook;
            this.isVisible = true;

            clearTimeout(this.timeout);

            this.timeout = setTimeout(() => {
                this.isVisible = false;
            }, this.timerDestory);

        }, this.timer);
    }

    handleClick() {
        if (!this.isVisible) return;

        const newaddClicke = this.isEpic ? this.addClicke + 2 : this.addClicke;

        this.targetObj.handleClick(newaddClicke);

        this.isVisible = false;
        clearTimeout(this.timeout);
    }

    render(size = { width: 100, height: 100 }, sprite) {
        console.log("render MiniCook", this.isVisible, this.positions);
        if (!this.isVisible) return null;
        
        return (
            <img className="action__animation"
                onClick={() => this.handleClick()}
                src={sprite}
                alt=""
                style={{
                    position: "absolute",
                    left: this.positions.x,
                    top: this.positions.y,
                    width: size.width,
                    height: size.height,
                    cursor: "pointer"
                }}
            />
        );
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

export {AutoClicker, Assistant, MiniCook};

