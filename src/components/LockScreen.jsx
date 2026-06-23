import { useState } from "react"; 
import "./LockScreen.css";
import bg from "../image.jpeg";

export default function LockScreen({ onUnlock }) {
  const [input, setInput] = useState(""); // شروع با رشته خالی عالی است
  const [message, setMessage] = useState("");
  const [shake, setShake] = useState(false);

  const correctPass = "1385";

  const add = (num) => {
    // چون num رشته است، با چسباندن به input، رشته طولانی‌تر می‌شود
    const newInput = input + num;

    if (newInput.length <= 4) {
      setInput(newInput);
    }

    if (newInput.length === 4) {
      if (newInput === correctPass) {
        setMessage("Yayy!! :)");
        setTimeout(() => {
          onUnlock();
        }, 800);
      } else {
        setMessage("پسورد اشتباهه، راهنمایی: تاریخ تولدته خنگول!");
        setInput(""); // خالی کردن ورودی برای تلاش مجدد
        setShake(true);
        setTimeout(() => setShake(false), 500);
      }
    }
  };

  return (
    <div
  className={`lockscreen ${shake ? "shake" : ""}`}
  style={{
    backgroundImage: `url(${bg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    height: "100vh",
    width: "100vw",
    position: "fixed",
    top: 0,
    left: 0,
    zIndex: 999,
  }}
>
      {/* یک لایه تیره بسیار کمرنگ برای خواناتر شدن دکمه‌ها روی عکس */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.3)", 
        zIndex: -1
      }}></div>

      <div className="container" style={{ zIndex: 1 }}>
        <h2 style={{ color: "white", textAlign: "center", textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
          رمز را وارد کنید
        </h2>

        <div className="dots">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className={`dot ${i < input.length ? "filled" : ""}`} />
          ))}
        </div>

        <div className={`error ${message.includes("Yayy") ? "success" : ""}`} 
             style={{ textAlign: "center", margin: "10px 0", color: "white", minHeight: "24px" }}>
          {message}
        </div>

        <div className="keypad">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <div key={n} className="key" onClick={() => add(n.toString())}>
              {n}
            </div>
          ))}
          <div className="key zero" onClick={() => add("0")}>
            0
          </div>
        </div>
      </div>
    </div>
  );
}
