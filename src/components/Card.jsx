import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import "../assets/css/card.css";
import { Link } from 'react-router-dom'; 
import wallpaper from "../image.jpeg";

function Card() {
  const [cardClass, setCardClass] = useState("");
  const [isCardOpened, setIsCardOpened] = useState(false);
  const timerRef = useRef(null);

  const toggleCard = () => {
    if (cardClass === "" || cardClass === "close-half") {
      setCardClass("open-half");
      setIsCardOpened(true); 
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCardClass("open-fully");
        timerRef.current = null;
      }, 1000);
    } else {
      setCardClass("close-half");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setCardClass("");
        timerRef.current = null;
      }, 1000);
    }
  };

return (
  <div
    className="min-h-screen flex flex-col items-center justify-center overflow-clip"
    style={{
      backgroundImage: `url(${wallpaper})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    }}
  >
    <div className="w-[400px] h-screen flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, visibility: "hidden" }}
        animate={{ opacity: 1, visibility: "visible" }}
        transition={{ duration: 1.2 }}
      >
        <div id="card" className={`${cardClass}`} onClick={toggleCard}>
          <div id="card-inside">
            <div className="wrap">
              <p>تولدت مبارک ارشیا :D </p>
              <p>ممنون بابت همه لحظه ها و خاطرات خوبی که برام ساختی ،میدونم پر رو میشی ولی خب چون تولته ...</p>
              <p>خواستم بدونی جایگاه خاصی تو قلبم داری </p>
              <p>البته که من قطعا ملکه کل قلب و فکرو همه چیزتم و خود من بهترین کادو تولد ممکن هستم</p>
              <p>ولی خب امیدوارم از این کادوی اولت خوشت اومده باشه و خوشحال شده باشی ، حالا بیا شمعاتو فوت کنننن</p>
              <p className="signed"> دلیل زندگیت، هلیا xoxo</p>
            </div>
          </div>

          <div id="card-front">
            <div className="wrap">
              <h1>Happy Birthday!</h1>
            </div>
          </div>
        </div>
      </motion.div>

      {isCardOpened && (
        <motion.div
          className="-mt-[3rem]"
          initial={{ opacity: 0, visibility: "hidden" }}
          animate={{ opacity: 1, visibility: "visible" }}
          transition={{ duration: 1.2 }}
        >
          <Link to="/cake">
            <p className="-mt-[4rem] px-7 py-3 bg-customBlue text-white font-medium text-base rounded-full hover:bg-blue-600">
              Next Page
            </p>
          </Link>
        </motion.div>
      )}
    </div>
  </div>
);
}

export default Card;