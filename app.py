import os
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import ephem

app = Flask(__name__, static_folder='frontend/dist', static_url_path='')
CORS(app)

# VPI 質問データ (18問)
QUESTIONS = [
    {"id": 1, "type": "R", "text": "冒険に必要な道具やメカを組み立てて修理するのが得意？"},
    {"id": 2, "type": "R", "text": "大自然の中で体を動かしながら作業するのが好き？"},
    {"id": 3, "type": "R", "text": "図面を見て秘密基地や立体物を作るのが得意？"},
    {"id": 4, "type": "I", "text": "世界の謎や不思議な現象を徹底的に分析・研究したい？"},
    {"id": 5, "type": "I", "text": "難解なクイズやパズル、数学の計算にワクワクする？"},
    {"id": 6, "type": "I", "text": "物事の仕組みや原因を論理的に解き明かすのが好き？"},
    {"id": 7, "type": "A", "text": "音楽や絵画、文章で自分の世界観を自由に表現したい？"},
    {"id": 8, "type": "A", "text": "誰も思いつかないようなユニークで独創的なアイデアが出る？"},
    {"id": 9, "type": "A", "text": "デザインやクリエイティブなものづくりに関わりたい？"},
    {"id": 10, "type": "S", "text": "人の悩みを聞いて笑顔にしたり、勉強を教えたりするのが好き？"},
    {"id": 11, "type": "S", "text": "みんなが仲良くなれるように場を和ませるのが得意？"},
    {"id": 12, "type": "S", "text": "人や社会の役に立つ優しい仕事にとても興味がある？"},
    {"id": 13, "type": "E", "text": "チームのリーダーになって、みんなをワクワク導きたい？"},
    {"id": 14, "type": "E", "text": "自分の提案で相手を納得させたり大きな目標を達成するのが好き？"},
    {"id": 15, "type": "E", "text": "新しいお店やチャレンジにリスクを恐れず飛び込める？"},
    {"id": 16, "type": "C", "text": "決められたルールを守って正確に作業をこなすのが得意？"},
    {"id": 17, "type": "C", "text": "数字やデータをきれいに整理整頓・管理するのが好き？"},
    {"id": 18, "type": "C", "text": "計画通りにスケジュールをぴったり進めると気持ちいい？"}
]

TYPE_NAMES = {
    "R": {"name": "冒険工作家 (現実的)", "desc": "ものづくりや技術で世界を動かすパワフルな才能！", "jobs": ["メカニック", "ロボットエンジニア", "建築デザイナー", "冒険写真家"]},
    "I": {"name": "未来研究者 (研究的)", "desc": "知的好奇心で未知の真理を解き明かす賢者タイプ！", "jobs": ["データサイエンティスト", "宇宙研究員", "AI開発者", "専門分析官"]},
    "A": {"name": "夢色クリエイター (芸術的)", "desc": "自由な感性と創造力で世界を彩るアーティスト！", "jobs": ["イラストレーター", "ゲームデザイナー", "企画プロデューサー", "作家"]},
    "S": {"name": "笑顔ヒーロー (社会的)", "desc": "温かい心で人と人をつなぎ、周囲を幸せにする存在！", "jobs": ["ライフカウンセラー", "教育スペシャリスト", "コミュニティマネージャー", "医療・福祉プロ"]},
    "E": {"name": "情熱キャプテン (企業的)", "desc": "圧倒的なリーダーシップで新しい時代を切り開く！", "jobs": ["起業家", "プロジェクトリーダー", "マーケティングディレクター", "ビジネスイノベーター"]},
    "C": {"name": "完璧ナビゲーター (慣習的)", "desc": "高い正確性と管理力で組織を支える頼れる守護神！", "jobs": ["データアナリスト", "財務スペシャリスト", "行政・法務アドバイザー", "プロジェクト管理者"]}
}

ELEMENTS = {
    "木": {"element": "木 (Wood)", "color": "#4caf50", "trait": "のびのびと成長し、周囲に癒やしと新しい芽吹きを与える希望の象徴。"},
    "火": {"element": "火 (Fire)", "color": "#f44336", "trait": "情熱的で周囲を明るく照らし、人々を巻き込んでいく強い輝き。"},
    "土": {"element": "土 (Earth)", "color": "#ff9800", "trait": "豊かで温かい包容力があり、着実に夢を育む揺るぎない土台。"},
    "金": {"element": "金 (Metal)", "color": "#ffd700", "trait": "洗練された高い美意識と、意志を貫くシャープで強い強固な意思。"},
    "水": {"element": "水 (Water)", "color": "#2196f3", "trait": "柔軟で深く静かな知性を持ち、どんな環境にも適応する潤い。"}
}

def get_oriental_element(birth_year):
    # 東洋占星術（五行）簡易割り出し
    last_digit = birth_year % 10
    if last_digit in [4, 5]: return "木"
    elif last_digit in [6, 7]: return "火"
    elif last_digit in [8, 9]: return "土"
    elif last_digit in [0, 1]: return "金"
    else: return "水"

@app.route('/api/questions', methods=['GET'])
def get_questions():
    return jsonify(QUESTIONS)

@app.route('/api/diagnose-vpi', methods=['POST'])
def diagnose_vpi():
    data = request.json or {}
    answers = data.get('answers', {})
    scores = {"R": 0, "I": 0, "A": 0, "S": 0, "E": 0, "C": 0}
    for q in QUESTIONS:
        qid = str(q["id"])
        scores[q["type"]] += int(answers.get(qid, 3))
    
    sorted_types = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    top1 = TYPE_NAMES[sorted_types[0][0]]
    top2 = TYPE_NAMES[sorted_types[1][0]]
    
    return jsonify({
        "top_types": [top1, top2],
        "scores": scores
    })

@app.route('/api/diagnose-oriental', methods=['POST'])
def diagnose_oriental():
    data = request.json or {}
    name = data.get('name', 'ゲスト')
    b_date = data.get('birthDate', '1995-01-01')
    
    try:
        dt = datetime.strptime(b_date, "%Y-%m-%d")
    except:
        dt = datetime(1995, 1, 1)
        
    elem_key = get_oriental_element(dt.year)
    elem_info = ELEMENTS[elem_key]
    
    turning_year = dt.year + 30 + (dt.month % 5)
    
    return jsonify({
        "name": name,
        "element": elem_info["element"],
        "color": elem_info["color"],
        "trait": elem_info["trait"],
        "turning_point": f"あなたの運気が大きく花開く黄金の転機期は【{turning_year}年前後】に訪れます！"
    })

@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))
    @app.route("/", methods=["GET"])
def index():
  return jsonify(
      {"status": "ok", "message": "API is running. Use POST /api/diagnose-oriental"}
  )
