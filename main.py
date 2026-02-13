from flask import Flask, request, jsonify, send_from_directory
import google.genai as genai  # 최신 라이브러리로 변경
import os

app = Flask(__name__, static_folder=None)

# --- Gemini API 설정 ---
# [보안 강화] 코드에서 API 키를 제거하고, 환경 변수에서 읽어오도록 변경
# 터미널에서 'set GOOGLE_API_KEY=실제API키' 와 같이 설정해야 합니다.
api_key = os.getenv("GOOGLE_API_KEY")

model = None
if api_key:
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel('gemini-pro')
    except Exception as e:
        print(f"API 키 설정 중 오류가 발생했습니다: {e}")
else:
    print("GOOGLE_API_KEY 환경 변수가 설정되지 않았습니다.")
    print("AI 기능을 사용하려면 API 키를 설정해야 합니다.")


# --- 페이지 라우팅 ---
@app.route('/')
@app.route('/index.html')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static_files(path):
    # 'images' 폴더에 대한 요청을 올바르게 처리
    if path.startswith('images/'):
        return send_from_directory('.', path)
    return send_from_directory('.', path)

# --- API 라우팅 ---
@app.route('/api/chat', methods=['POST'])
def chat():
    if model is None:
        return jsonify({"error": "서버의 Gemini API가 설정되지 않았습니다. 관리자에게 문의하세요."}), 500

    data = request.get_json()
    user_message = data.get('message')
    
    if not user_message:
        return jsonify({"error": "메시지가 없습니다."}), 400
        
    prompt = f"당신은 경남 여행 전문가입니다. 다음 질문에 대해 친절하고 상세하게 답변해주세요: {user_message}"
    
    try:
        response = model.generate_content(prompt)
        return jsonify({"response": response.text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # [배포 설정] debug 모드를 False로 변경
    # host='0.0.0.0'은 외부에서 접속할 수 있게 함
    app.run(host='0.0.0.0', port=5000, debug=False)
