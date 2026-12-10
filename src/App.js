import { useState, useEffect, useRef } from 'react';
import {useLocalStorage}  from './getDate.js';
import {initialItems, size} from './asset/baseData.js'
import './App.css'; 


function useAction(date) {
  const [countClicks, setCountClicks] = useState(date.data.countClicks);
  
  const handleClick = (amount = 1) => {
    if (typeof amount !== "number") {
        amount = 1;
    }
    setCountClicks(prev => {
        const newCount = prev + amount;
        date.setDate("countClicks", newCount);
        return newCount;
    });
  };

  return { countClicks, handleClick };
}

function useGetSavesItems({data}) {
  const passives = data.passives;
  const [items] = useState(() => {
      return initialItems.map(item => {
        const saved = passives?.find(passive => passive.id === item.id);
        return saved ? { ...item, ...saved } : item;
      });
    });

   return {items}; 
}

function useActionItems() {
  const [actionItems, setActionItems] = useState([]);

  return {actionItems, setActionItems};
}

function Shop({ targetObj, data, items, actionItems }) {

  return (
    <aside style={{
        display: "flex",
        flexWrap:"wrap",
        position: "absolute",
        alignItems:"center",
        justifyContent:"space-between",
        width: "25%",
        border: "3px solid #fada81ff",
        borderRadius: "10px",
        gap:"20px",
        left: "5%",
        top: "10%",
        padding:"10px",
        backgroundColor: "#dcb787ff",
      }}
    >
      {items.map((itemInstance) => 
      (<Item key={itemInstance.id} item={itemInstance} targetObj={targetObj} data={data} actionItems = {actionItems} />))}
    </aside>
  );
  
}

function Item({ item, targetObj, data, actionItems }) {
  const [isBuy, setIsBuy] = useState(item.isBuy ?? false);
  const isCanBuy = targetObj.countClicks >= item.price;

  const autoClickerRef = useRef(null);

  useEffect(() => {
    if (isBuy && autoClickerRef.current === null) {
        autoClickerRef.current = item.createInstance(item, targetObj);
        autoClickerRef.current.onBug();

       actionItems.setActionItems(prev => [
          ...prev,
          autoClickerRef.current
      ]);
    }
  }, [isBuy, item, targetObj, actionItems]);


  const handleBuy = () => {

    if (!isCanBuy) {return;}

      targetObj.handleClick(-item.price);
      
     if (!isBuy) {
        autoClickerRef.current = item.createInstance(item, targetObj);
        autoClickerRef.current.onBug();
        actionItems.setActionItems(prev => [
          ...prev,
          autoClickerRef.current
      ]);
        setIsBuy(true);
      } else {
          autoClickerRef.current.improvements();
      }
    
      const passiveData = autoClickerRef.current.getSaveData();
    data.setDate("passives", 
      [...(data.data.passives ?? []).filter(passive => passive.id !== passiveData.id), passiveData]);
    
  };

  return (
    <div style={
      {
        border: "1px solid #F5F5DC",
        width:"150px",
        textAlign: "center",
        borderRadius:"10px",
        backgroundColor: "#F5F5DC",
      }
    }>
      <h2>{item.name}</h2>
      <p>Цена: {item.price}</p>

      <button style={{
          padding: "15px",
          margin: "10px",
          backgroundColor: isCanBuy ? "#0055ffff": "red",
          color: isCanBuy ? "white" : "black",
          border: "none",
      }} onClick={handleBuy}>
        {isBuy ? "Улучшить" : "Купить"}
      </button>
    </div>
  );
}


function AnimationsItem({ actionItems }) {
    const [itemsAnimation, setItemsAnimation] = useState([]);
    const animationRef = useRef(null);

    useEffect(() => {
        if (!animationRef.current) return;
        const activeItems = actionItems.actionItems.filter(item => item.animation);

        const timeouts = new Set();
        const intervals = activeItems.map(item => {
            const draw = () => {
                const animationData = item.animation.draw(item.addClicke.toString(), animationRef.current);

                if (!animationData) return;

                setItemsAnimation(prev => [  ...prev.filter(element => element.id !== item.id),
                    { ...item, animationData}
                ]);

                const timeout = setTimeout(() => { 
                  setItemsAnimation(prev =>
                        prev.filter(element => element.id !== item.id)
                    );
                    timeouts.delete(timeout);
                }, 1000);

                timeouts.add(timeout);
            };
            
            return setInterval(draw, item.timer);
        });

        return () => {
            intervals.forEach(clearInterval);
            timeouts.forEach(clearTimeout);
        };
    }, [actionItems.actionItems]);

    return (
        <div ref={animationRef} className="action__animation" >
            {itemsAnimation.map(item => (
                <div key={item.id}>
                    {item.animationData.pathsImages.map((path, index) => (
                        <img  key={index} src={path} alt=""
                            style={{
                                position: 'absolute',
                                left: item.animationData.positions.x + 40 * index,
                                top: item.animationData.positions.y
                            }}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}

function MiniCook({ items }) {
    const [renderItems, setRenderItems] = useState([]);

    useEffect(() => {
       const newItems = items
            .filter(item => typeof item.render === "function")
            .map(item => {
                return item;
            });

            setRenderItems(newItems);
    }, [items]);

    return (
        <div>
            {renderItems.map(item => (
                <div key={item.id}>
                    {item.render(
                        {
                            width: size.width / 2,
                            height: size.height / 2
                        },
                        "./sprite/cooks/mini-cook.png"
                    )}
                </div>
            ))}
        </div>
    );
}



 



function Human({ countClicks, handleClick, actionItems }) {

  return (
    <div style={{
      position: 'absolute',
      left: '50%',
      top: '50%',
      transform: 'translate(-50%, -50%)',
    }}>
        <p style={{ 
          fontSize: '24px',
          textAlign: 'center',
          cursor: 'none'
        }}>  Количество кликов: {countClicks}</p>
        <button className='mainCook' onClick={handleClick} style={
        {
          position:"relative",
          overflow: 'hidden',
          width: `${size.width}px`,
          height: `${size.height}px`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: '50%',
          border: "0px solid black",
          cursor: 'pointer'
        }} >
          
          <AnimationsItem actionItems = {actionItems}/>
        </button>
    </div>
  );

};

export default function MyApp() {
  const date = useLocalStorage();
  const { countClicks, handleClick } = useAction(date);
  const { items } =  useGetSavesItems(date);
  const { actionItems, setActionItems} = useActionItems()
  return (
    <div>
      <Shop targetObj = {{countClicks, handleClick}} data={date} items ={items} actionItems ={{actionItems, setActionItems}} />
      <Human countClicks = {countClicks} handleClick = {handleClick} items={items} actionItems={{actionItems, setActionItems}} />
      <MiniCook  items={actionItems} />
    </div>
  );
}

