import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('vpi'); // 'vpi', 'oriental', 'paid'
  
  // VPI 状態
  const [vpiAnswers, setVpiAnswers] = useState({});
  const [vpiResult, setVpiResult] = useState(null);

  // 東洋占星術 状態
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [orientalResult, setOrientalResult] = useState(null);

  // 有料鑑定 状態
  const [paidEmail, setPaidEmail] = useState('');
  const [paidMsg, setPaidMsg] = useState('');
  const [paidSubmitted, setPaidSubmitted] = useState(false);

  // 質問リスト
  const questions = [
    { id: 1, text: "冒険に必要な道具やメカを組み立てて修理するのが得意？" },
    { id: 2, text: "大自然の中で体を動かしながら作業するのが好き？" },
    { id: 3, text: "図面を見て秘密基地や立体物を作るのが得意？" },
    { id: 4, text: "世界の謎や不思議な現象を徹底的に分析・研究したい？" },
    { id: 5, text: "難解なクイズやパズル、数学の計算にワクワクする？" },
    { id: 6, text: "物事の仕組みや原因を論理的に解き明かすのが好き？" },
    { id: 7, text: "音楽や絵画、文章で自分の世界観を自由に表現したい？" },
    { id: 8, text: "誰も思いつかないようなユニークで独創的なアイデアが出る？" },
    { id: 9, text: "デザインやクリエイティブなものづくりに関わりたい？" },
    { id: 10, text: "人の悩みを聞いて笑顔にしたり、勉強を教えたりするのが好き？" },
    { id: 11, text: "みんなが仲良くなれるように場を和ませるのが得意？" },
    { id: 12, text: "人や社会の役に立つ優しい仕事にとても興味がある？" },
    { id: 13, text: "チームのリーダーになって、みんなをワクワク導きたい？" },
    { id: 14, text: "自分の提案で相手を納得させたり大きな目標を達成するのが好き？" },
    { id: 15, text: "新しいお店やチャレンジにリスクを恐れず飛び込める？" },
    { id: 16, text: "決められたルールを守って正確に作業をこなすのが得意？" },
    { id: 17, text: "数字やデータをきれいに整理整頓・管理するのが好き？" },
    { id: 18, text: "計画通りにスケジュールをぴったり進めると気持ちいい？" }
  ];

  const handleVpiSubmit = (e) => {
    e.preventDefault();
    fetch('/api/diagnose-vpi', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ answers: vpiAnswers })
    })
    .then(res => res.json())
    .then(data => setVpiResult(data));
  };

  const handleOrientalSubmit = (e) => {
    e.preventDefault();
    fetch('/api/diagnose-oriental', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ name, birthDate })
    })
    .then(res => res.json())
    .then(data => setOrientalResult(data));
  };

  return (
    <div>
      {/* キラキラ揺れながら降る星々 */}
      <div className="star-container">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${(i * 5) % 100}%`,
              animationDuration: `${3 + (i % 5)}s`,
              animationDelay: `${i * 0.3}s`
            }}
          >
            ★
          </div>
        ))}
      </div>

      <div className="app-wrapper">
        <div className="main-card">
          
          {/* 歌う鳥たちとヘッダー */}
          <div className="header-banner">
            <div className="birds-box">
              <span>🐦♪</span>
              <span>🐥🎶</span>
              <span>🐤✨</span>
            </div>
            <h1 style={{ color: '#ff6b81', margin: '10px 0 5px 0' }}>✨ 夢と希望の未来キャリア王国 ✨</h1>
            <p style={{ color: '#747d8c', margin: 0 }}>～ あなたの可能性は無限大！楽しく遊んで運命の仕事を見つけよう ～</p>
          </div>

          {/* 活気ある働くキャラクターたち */}
          <div className="char-stage">
            <div className="char-item" style={{ animationDelay: '0s' }}>👨‍🍳<div className="char-label">シェフ</div></div>
            <div className="char-item" style={{ animationDelay: '0.4s' }}>👩‍🚀<div className="char-label">宇宙飛行士</div></div>
            <div className="char-item" style={{ animationDelay: '0.8s' }}>🎨<div className="char-label">画家</div></div>
            <div className="char-item" style={{ animationDelay: '1.2s' }}>💻<div className="char-label">エンジニア</div></div>
            <div className="char-item" style={{ animationDelay: '1.6s' }}>🎤<div className="char-label">シンガー</div></div>
          </div>

          {/* 3つのトップナビゲーションタブ */}
          <div className="tab-nav">
            <button
              className={`tab-btn ${activeTab === 'vpi' ? 'active' : ''}`}
              onClick={() => setActiveTab('vpi')}
            >
              🎮 1. 楽しくあそぶ！適性チェック
            </button>
            <button
              className={`tab-btn ${activeTab === 'oriental' ? 'active' : ''}`}
              onClick={() => setActiveTab('oriental')}
            >
              ☯️ 2. 東洋占星術 職業＆運勢
            </button>
            <button
              className={`tab-btn ${activeTab === 'paid' ? 'active' : ''}`}
              onClick={() => setActiveTab('paid')}
            >
              💌 3. プレミアム総合鑑定 (有料)
            </button>
          </div>

          {/* 【タブ1】 VPI 適性チェック */}
          {activeTab === 'vpi' && (
            <div>
              <h2>🎮 冒険型 職業適性チェック (VPI/VRT)</h2>
              <p>直感で答えてね！キャラクターたちがあなたの隠れた才能を導き出します。</p>
              
              <form onSubmit={handleVpiSubmit}>
                {questions.map(q => (
                  <div key={q.id} style={{ background: '#f8f9fa', padding: '15px', borderRadius: '12px', marginBottom: '12px' }}>
                    <p style={{ fontWeight: 'bold', margin: '0 0 10px 0' }}>Q{q.id}. {q.text}</p>
                    <div style={{ display: 'flex', gap: '15px' }}>
                      {[1, 2, 3, 4, 5].map(val => (
                        <label key={val} style={{ cursor: 'pointer' }}>
                          <input
                            type="radio"
                            name={`q_${q.id}`}
                            value={val}
                            onChange={() => setVpiAnswers({ ...vpiAnswers, [q.id]: val })}
                            required
                          />
                          {val === 1 ? '全然×' : val === 5 ? '大スキ！' : val}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <div style={{ textAlignment: 'center', marginTop: '20px' }}>
                  <button type="submit" className="btn-action">✨ 診断結果をひらく！</button>
                </div>
              </form>

              {vpiResult && (
                <div className="result-box" style={{ borderLeft: '6px solid #ff758c' }}>
                  <h3>🎉 あなたのベスト適性キャラクター！</h3>
                  {vpiResult.top_types.map((t, idx) => (
                    <div key={idx} style={{ marginBottom: '15px' }}>
                      <h4 style={{ color: '#ff4757', margin: '5px 0' }}>【第{idx+1}位】{t.name}</h4>
                      <p>{t.desc}</p>
                      <p><strong>🌟 おすすめのワクワク職種:</strong> {t.jobs.join(' / ')}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 【タブ2】 東洋占星術 */}
          {activeTab === 'oriental' && (
            <div>
              <h2>☯️ 東洋占星術 職業＆運勢バイオリズム</h2>
              <p>生まれた日の陰陽五行パワーから、あなたの本質と運命のタイミングを鑑定します。</p>
              
              <form onSubmit={handleOrientalSubmit}>
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontWeight: 'bold' }}>お名前 (ニックネーム可)</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
                  />
                </div>
                <div style={{ marginBottom: '15px' }}>
                  <label style={{ display: 'block', fontWeight: 'bold' }}>生年月日</label>
                  <input
                    type="date"
                    value={birthDate}
                    onChange={e => setBirthDate(e.target.value)}
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
                  />
                </div>
                <button type="submit" className="btn-action">🔮 運勢と天職を占う！</button>
              </form>

              {orientalResult && (
                <div className="result-box" style={{ borderLeft: `6px solid ${orientalResult.color}` }}>
                  <h3>☯️ {orientalResult.name} 様の五行鑑定結果</h3>
                  <h4 style={{ color: orientalResult.color }}>【本質の星】{orientalResult.element}</h4>
                  <p>{orientalResult.trait}</p>
                  <hr />
                  <p style={{ fontWeight: 'bold', color: '#2f3542' }}>🚀 {orientalResult.turning_point}</p>
                </div>
              )}
            </div>
          )}

          {/* 【タブ3】 有料総合鑑定 */}
          {activeTab === 'paid' && (
            <div>
              <h2>💌 プレミアム総合鑑定 (有料個別メール診断)</h2>
              <p>「適性チェックの強み」×「東洋占星術の運勢期」を鑑定師が掛け合わせ、あなた専用の最高のアドバイスをメールでお送りします。</p>
              
              {paidSubmitted ? (
                <div className="result-box" style={{ background: '#e8f8f5', color: '#117a65' }}>
                  ✅ お申し込みを受け付けました！鑑定結果と決済案内を指定のメールアドレスにお送りします。お楽しみに！
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setPaidSubmitted(true); }}>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontWeight: 'bold' }}>返信先メールアドレス</label>
                    <input
                      type="email"
                      value={paidEmail}
                      onChange={e => setPaidEmail(e.target.value)}
                      required
                      placeholder="example@email.com"
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
                    />
                  </div>
                  <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontWeight: 'bold' }}>ご相談内容・現状のお悩み（任意）</label>
                    <textarea
                      rows="4"
                      value={paidMsg}
                      onChange={e => setPaidMsg(e.target.value)}
                      placeholder="転職のタイミングや、自分に本当に合う職種についてなど"
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-action" style={{ background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)' }}>
                    ✉️ プレミアム総合鑑定を申し込む
                  </button>
                </form>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
