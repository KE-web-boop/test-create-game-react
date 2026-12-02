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

function Shop({ targetObj, data }) {

  const passives = data.data.passives;
  const [items] = useState(() => {
      return initialItems.map(item => {
        const saved = passives?.find(
          passive => passive.id === item.id
        );

        return saved ? { ...item, ...saved } : item;
      });
    });
  return (
    <aside
      style={{
        display: "flex",
        flexWrap:"wrap",
        position: "absolute",
        alignItems:"center",
        justifyContent:"space-between",
        width: "25%",
        border: "1px solid black",
        borderRadius: "10px",
        gap:"20px",
        left: "5%",
        top: "10%",
        padding:"10px"
      }}
    >
      {items.map((itemInstance) => 
      (<Item key={itemInstance.id} item={itemInstance} targetObj={targetObj} data={data} />))}
    </aside>
  );
  
}

function Item({ item, targetObj, data }) {
  const [isBuy, setIsBuy] = useState(item.isBuy ?? false);
 const isCanBuy = targetObj.countClicks >= item.price;

  const autoClickerRef = useRef(null);

  useEffect(() => {
    if (isBuy) {
      autoClickerRef.current = item.createInstance(item, targetObj);
      autoClickerRef.current.onBug();
    }
  });


  const handleBuy = () => {

    if (!isCanBuy) {return;}

      targetObj.handleClick(-item.price);
      
     if (!isBuy) {
        autoClickerRef.current = item.createInstance(item, targetObj);

        autoClickerRef.current.onBug();
        setIsBuy(true);
    } else {
        autoClickerRef.current.improvements();
    }
    
    const passiveData = {
        id: autoClickerRef.current.id,
        level: autoClickerRef.current.level,
        timer: autoClickerRef.current.timer,
        power: autoClickerRef.current.power,
        isBuy: true,
        addClicke: autoClickerRef.current.addClicke
    };


    data.setDate("passives", [ ...(data.data.passives ?? []).filter(
        passive => passive.id !== passiveData.id
    ), passiveData]);
  };

  return (
    <div style={
      {
        border: "1px solid black",
        width:"150px",
        textAlign: "center",
        borderRadius:"10px"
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


function Human({ countClicks, handleClick }) {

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
        }}>  Количество кликов: {countClicks}</p>
        <div className='mainCook' onClick={handleClick} style={
        {
          width: `${size.width}px`,
          height: `${size.height}px`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: '50%'
        }} />
    </div>
  );

};

export default function MyApp() {
  const date = useLocalStorage();
  const { countClicks, handleClick } = useAction(date);
  return (
    <div>
      <Shop targetObj = {{countClicks, handleClick}} data={date} />
      <Human countClicks = {countClicks} handleClick ={handleClick}/>
    </div>
  );
}

