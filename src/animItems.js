class animation  {

    constructor(numbers) {
        this.numbers = numbers;
    }
    draw() {}

    images() {}
}

class animationDrawAutoClicke extends animation {
    draw(string, element) {
        if (!element) return;
        const pathsImages = this.images(string);
        const e = element;

        const width = e.offsetWidth;
        const height = e.offsetHeight;

        const radius = Math.min(width, height) / 2;

        const centerX = width / 2;
        const centerY = height / 2;

        const angle = Math.random() * Math.PI * 2;
        
        const distance = Math.pow(Math.random(), 0.35) * radius;

        const randomOffsetX = (Math.random() - 0.5) * radius * 0.3;
        const randomOffsetY = (Math.random() - 0.5) * radius * 0.3;

        const x = centerX + distance * Math.cos(angle) + randomOffsetX;
        const y = centerY + distance * Math.sin(angle) + randomOffsetY;

        return {positions : {x, y},  pathsImages};
    } 

    images(string) {
        const newString = string.split('').map(Number);
        const arrayNum = [];
        newString.forEach(element => {
            const item = this.numbers[element];

            if (item) {
                arrayNum.push(item);
            }
        });
        return arrayNum;
    }
} 


export {animationDrawAutoClicke}