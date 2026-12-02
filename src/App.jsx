
import { useEffect, useState } from "react";
import TelegramAuthTest from "./TelegramAuthTest";
import {
  Pickaxe, Wallet, Home, Gift, Users, Trophy, Zap,
  ShieldCheck, Coins, CheckCircle2,
  CircleDollarSign, ArrowDownToLine, Star
} from "lucide-react";
import "./App.css";

const DURATION = 4 * 60 * 60;

export default function App() {
  const [tab, setTab] = useState("Home");
  const [mining, setMining] = useState(false);
  const [seconds, setSeconds] = useState(DURATION);
  const [reward, setReward] = useState(0);
  const [balance, setBalance] = useState(0);
  const [claimed, setClaimed] = useState(false);

  const [holderLevel] = useState(1);
  const [miningSpeed] = useState(55);

  useEffect(() => {
    if (!mining) return;

    const timer = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setMining(false);
          return 0;
        }
        return s - 1;
      });

      setReward((r) => r + miningSpeed / 3600);
    }, 1000);

    return () => clearInterval(timer);
  }, [mining, miningSpeed]);

  const formatTime = (s) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;

    return [h, m, sec]
      .map((v) => String(v).padStart(2, "0"))
      .join(":");
  };

  const startMining = () => {
    if (seconds === 0) {
      setSeconds(DURATION);
      setReward(0);
    }

    setMining(true);
  };

  const claimReward = () => {
    if (reward <= 0) return;

    setBalance((b) => b + reward);
    setReward(0);
    setSeconds(DURATION);
    setMining(false);
    setClaimed(true);
  };

  const progress = ((DURATION - seconds) / DURATION) * 100;

  const navItems = [
    { name: "Home", icon: Home },
    { name: "Tasks", icon: Trophy },
    { name: "Friends", icon: Users },
    { name: "Rewards", icon: Gift },
    { name: "Wallet", icon: Wallet }
  ];

  return (
    <>
      <TelegramAuthTest />

      <div className="app">
        <header className="topbar">
          <div className="brand">
            <div className="brand-logo">
              <Pickaxe size={25} />
            </div>

            <div>
              <h2>AMS <span>MINER</span></h2>
              <small>WEB3 MINING ECOSYSTEM</small>
            </div>
          </div>

          <button className="profile">
            <ShieldCheck size={17} />
            <span>USER</span>
          </button>
        </header>

        <main className="content">
          {tab === "Home" && (
            <>
              <section className="welcome">
                <div>
                  <p className="eyebrow">WELCOME TO AMS MINER</p>
                  <h1>
                    Mine More.<br />
                    <span>Earn More.</span>
                  </h1>
                  <p className="muted">
                    Your journey to the future of mining starts here.
                  </p>
                </div>

                <div className="coin-art">
                  <div className="coin-glow"></div>
                  <div className="coin">AMS</div>
                </div>
              </section>

              <section className="balance-card">
                <div className="card-top">
                  <span>
                    <Coins size={16} /> TOTAL IN-GAME BALANCE
                  </span>
                  <span className="live-dot">● LIVE</span>
                </div>

                <h2>
                  {balance.toLocaleString("en-US", {
                    maximumFractionDigits: 4
                  })} <small>AMS</small>
                </h2>

                <div className="balance-footer">
                  <span>Available balance</span>
                  <span>AMS COIN</span>
                </div>
              </section>

              <section className="stats-grid">
                <div className="stat-card">
                  <Zap size={19} />
                  <p>MINING SPEED</p>
                  <h3>{miningSpeed} <small>AMS/hr</small></h3>
                </div>

                <div className="stat-card">
                  <Trophy size={19} />
                  <p>HOLDER LEVEL</p>
                  <h3>LVL {holderLevel}</h3>
                </div>
              </section>

              <section className="mining-card">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">YOUR MINING MACHINE</p>
                    <h2>Mining Session</h2>
                  </div>

                  <span className={mining ? "status active" : "status"}>
                    {mining ? "● MINING" : "● STOPPED"}
                  </span>
                </div>

                <div className="miner-visual">
                  <div className="orbit orbit-one"></div>
                  <div className="orbit orbit-two"></div>
                  <div className="miner-icon">
                    <Pickaxe size={48} />
                  </div>
                  <div className="spark spark-one">✦</div>
                  <div className="spark spark-two">✧</div>
                </div>

                <div className="timer-area">
                  <p>TIME REMAINING</p>
                  <h2>{formatTime(seconds)}</h2>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>

                  <div className="progress-label">
                    <span>4 Hour Cycle</span>
                    <span>{Math.floor(progress)}%</span>
                  </div>
                </div>

                <div className="reward-row">
                  <div>
                    <small>SESSION REWARD</small>
                    <h3>{reward.toFixed(4)} AMS</h3>
                  </div>

                  <div className="reward-icon">
                    <CircleDollarSign size={25} />
                  </div>
                </div>

                {reward > 0 && !mining ? (
                  <button
                    className="primary-btn"
                    onClick={claimReward}
                  >
                    <ArrowDownToLine size={19} /> CLAIM REWARD
                  </button>
                ) : !mining ? (
                  <button
                    className="primary-btn"
                    onClick={startMining}
                  >
                    <Pickaxe size={19} />
                    {seconds === 0 ? "START NEW SESSION" : "START MINING"}
                  </button>
                ) : (
                  <button
                    className="primary-btn"
                    onClick={claimReward}
                    disabled={reward <= 0}
                  >
                    <ArrowDownToLine size={19} /> CLAIM REWARD
                  </button>
                )}

                <p className="hint">
                  Unclaimed rewards remain saved when your session ends.
                </p>

                {claimed && (
                  <p className="success-message">
                    <CheckCircle2 size={15} />
                    Reward added to demo balance.
                  </p>
                )}
              </section>

              <section className="holder-card">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">HOLD AMS ON-CHAIN</p>
                    <h2>Holder Rewards</h2>
                  </div>

                  <Star className="gold" size={24} />
                </div>

                <div className="holder-level">
                  <div className="level-badge">01</div>

                  <div>
                    <h3>Holder Level 1</h3>
                    <p>116 AMS required on-chain</p>
                  </div>

                  <span className="boost">+10/hr</span>
                </div>

                <p className="hint">
                  On-chain holdings determine your level.
                  They never reduce your in-game balance.
                </p>
              </section>
            </>
          )}

          {tab !== "Home" && (
            <section className="placeholder">
              <div className="placeholder-icon">
                <Star size={32} />
              </div>

              <h2>{tab}</h2>

              <p>
                This section will be connected in the next development steps.
              </p>

              <button
                className="secondary-btn"
                onClick={() => setTab("Home")}
              >
                Back to Home
              </button>
            </section>
          )}
        </main>

        <nav className="bottom-nav">
          {navItems.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={
                tab === name ? "nav-item selected" : "nav-item"
              }
              onClick={() => setTab(name)}
            >
              <Icon size={21} />
              <span>{name}</span>
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
