import React, { useState, useEffect } from "react";
import "./board.css";

import Box from "../assets/img/box.png";
import DragonTop from "../assets/img/dragon-head.png";
import CatLeft from "../assets/img/cat-head-left.png";
import CarRight from "../assets/img/cat-head-right.png";
import Kitty from "../assets/img/KITTY.png";

import Columns from "./Columns";

const Board = () => {

    const [playerFunds, setFunds] = useState(1000);
    const [jackpot, setJackpot] = useState(0);
    const [spin, setSpin] = useState(false);
    const [ring1, setRing1] = useState();
    const [ring2, setRing2] = useState();
    const [ring3, setRing3] = useState();
    const [ring4, setRing4] = useState();

    useEffect(() => {
        const getJackpot = async () => {
            await fetch("http://localhost:3001/api/jackpot", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    check: 'check',
                })
            })
            .then(data => data.json())
            .then(value => setJackpot(value.jackpot))
        }
         getJackpot()
    }, [])


    let NumsArray = [];

    const randomNums = () => {

        for (let i = 0; i < 4; i++) {
            const newNumber = Math.floor((Math.random() * 5) + 1);
            console.log("New Nums =>", newNumber);
            NumsArray.push(newNumber);
        }
       
        return NumsArray;
    }

    const generateRingNums = () => {
        randomNums();
        setTimeout(function () { setRing1(NumsArray[0]) }, 1000);
        setTimeout(function () { setRing2(NumsArray[1]) }, 2000);
        setTimeout(function () { setRing3(NumsArray[2]) }, 3000);
        setTimeout(function () { setRing4(NumsArray[3]) }, 4000);
        setTimeout(function () {  record(NumsArray) }, 4000);
        setTimeout(() => { setSpin(false); }, 10000);
    }

    const record = async (holder) => {
        await fetch('http://localhost:3001/api/record', {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                numbers: holder
            })
        })
        .then(data  => data.json())
        .then(result => {
            result.status ? setFunds(playerFunds + jackpot) : setJackpot(jackpot + 50);
        })
    }

    const play = () => {
        if (!spin) {
            setFunds(playerFunds - 100);
            setSpin(true);
            setRing1();
            setRing2();
            setRing3();
            setRing4();
            generateRingNums();
        }
    }

    return (
        <>
            <div className="board">
                <div className="slot-box">
                    <img src={Box} className="box-img" alt="box" />

                    <div className="slot-items">
                        <div className="column-items">
                            <Columns spin={spin} ring={ring1} />
                        </div>
                        <div className="column-items">
                            <Columns spin={spin} ring={ring2} />
                        </div>
                        <div className="column-items">
                            <Columns spin={spin} ring={ring3} />
                        </div>
                        <div className="column-items">
                            <Columns spin={spin} ring={ring4} />
                        </div>
                    </div>
                    <button id="spin-btn" className="btn btn-primary" onClick={() => { play() }}>Spin</button>
                    <p>Credits: {playerFunds} Jackpot: {jackpot}</p>
                </div>

                <div className="top-board">
                    <div className="board-left">
                        <img src={CatLeft} alt="left" />
                    </div>
                    <div className="board-top">
                        <img src={DragonTop} alt="top" />
                    </div>
                    <div className="board-right">
                        <img src={CarRight} alt="right" />
                    </div>
                    <div className="board-nft">
                        <img src={Kitty} />
                    </div>
                </div>


                {/* <div className="footer">
                    
                </div> */}
            </div>
        </>
    );
}

export default Board;