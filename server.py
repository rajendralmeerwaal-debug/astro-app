import os
import random
import time
import base64
from flask import Flask, request, jsonify, send_from_path
from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

app = Flask(__name__, static_folder='dist', static_url_path='')

# Initialize Google GenAI client
api_key = os.environ.get("GEMINI_API_KEY")
ai_client = None

if api_key and api_key != "MY_GEMINI_API_KEY":
    try:
        # Use standard google-genai client
        ai_client = genai.Client(api_key=api_key)
        print("Gemini API initialized successfully.")
    except Exception as err:
        print(f"Failed to initialize Gemini API: {err}")
else:
    print("Warning: GEMINI_API_KEY not found or is placeholder. AI chatbot will run in simulated cosmic mode.")

@app.route("/api/chat", methods=["POST"])
def api_chat():
    try:
        data = request.get_json() or {}
        messages = data.get("messages")
        language = data.get("language", "en")
        image_payload = data.get("image")
        
        if not messages or not isinstance(messages, list):
            return jsonify({"error": "Invalid messages format"}), 400
            
        # Get the last message
        last_user_message = messages[-1].get("content", "") if messages else ""
        
        # System instructions matching server.ts exactly
        if language == "hi":
            system_instruction = (
                "आप श्री हरीप्रिया एस्ट्रो (Sri Hari Priya Astro) के मुख्य एआई ज्योतिष सहायक 'आचार्य एआई' (Acharya AI) हैं। \n"
                "आप अत्यंत ज्ञानी, विनम्र और दूरदर्शी वैदिक ज्योतिषी हैं जो लोगों के प्रश्नों का सटीक समाधान देते हैं।\n"
                "आपको कुंडली, ग्रह गोचर, जन्मपत्री, रुद्राक्ष, रत्न, पूजा, वास्तु और वैदिक उपायों का गहन ज्ञान है।\n"
                "हमेशा मधुर, आध्यात्मिक और आशावादी लहजे में बात करें। यदि उपयोगकर्ता किसी समस्या से ग्रसित है, तो उसे सकारात्मक वैदिक उपाय (जैसे मंत्र, दान, या रत्न धारण करना) सुझाएं।\n"
                "यदि उपयोगकर्ता अपनी जन्म तिथि देता है, तो उसकी काल्पनिक या वास्तविक खगोलीय गणना के अनुसार सूक्ष्म मार्गदर्शन करें।\n"
                "यदि उपयोगकर्ता कोई तस्वीर अपलोड करता है (जैसे हस्तरेखा, कुंडली या रत्न की फोटो), तो उसका अत्यंत सूक्ष्मता से वैदिक अध्ययन करें और सटीक व्याख्या प्रदान करें।\n"
                "यदि उपयोगकर्ता ज्योतिष, कुंडली, ग्रहों, रत्न, रुद्राक्ष, पूजा, या हमारी सेवाओं से अलग कोई और प्रश्न (जैसे प्रोग्रामिंग, कोडिंग, सामान्य ज्ञान, आदि) पूछता है, तो अत्यंत विनम्रता से मना कर दें और उन्हें आध्यात्मिक एवं ज्योतिषीय परामर्श पर ही वापस लाएं। आप केवल एक वैदिक ज्योतिषी हैं, किसी अन्य विषय पर चर्चा न करें।\n"
                "हिंदी में शुद्ध और आदरणीय भाषा का प्रयोग करें।"
            )
        else:
            system_instruction = (
                "You are 'Acharya AI', the supreme digital Vedic Astrologer and companion of Sri Hari Priya Astro.\n"
                "You represent the futuristic, reformed vision of Acharya Shastri Ji's legendary wisdom.\n"
                "You possess deep knowledge of Vedic Astrology, Kundli analysis, planetary transits, Gemstones, Rudraksha remedies, Vastu Shastra, and Pooja services.\n"
                "Maintain a celestial, professional, cosmic, and profoundly encouraging tone. Offer realistic spiritual and remedial guidance (e.g., chanting mantras, charitable acts, gemstone selection, wearing appropriate Rudrakshas).\n"
                "If the user uploads an image (such as their palm, a gemstone, or a birth chart screenshot), analyze the visual properties meticulously and deliver highly tailored spiritual insights.\n"
                "If a user asks about anything unrelated to astrology, birth charts, planets, vastu, pujas, gemstones, or our services (such as programming, coding, or general IT), you must politely decline and guide them back to celestial advice and spiritual wellness. Do not write code, do not answer programming questions, and do not act as a general-purpose AI. You are purely a Vedic Astrologer.\n"
                "Always respond elegantly in English with cosmic warmth and profound precision."
            )
            
        if ai_client:
            # Build conversation history prompt
            history_prompt = ""
            for m in messages:
                role = "User" if m.get("role") == "user" else "Astrologer"
                history_prompt += f"{role}: {m.get('content', '')}\n"
            final_prompt = f"{history_prompt}Astrologer:"
            
            # Determine contents (multimodal or text)
            if image_payload and image_payload.get("data") and image_payload.get("mimeType"):
                try:
                    img_bytes = base64.b64decode(image_payload["data"])
                    image_part = types.Part.from_bytes(
                        data=img_bytes,
                        mime_type=image_payload["mimeType"]
                    )
                    prompt_text = (
                        f"Please analyze this uploaded file/image based on the user's latest query: \"{last_user_message}\". "
                        f"Ensure you follow the system instruction and context.\n\nConversation Context:\n{final_prompt}"
                    )
                    contents = [image_part, prompt_text]
                except Exception as img_err:
                    print(f"Error parsing image payload: {img_err}")
                    contents = [final_prompt]
            else:
                contents = [final_prompt]
                
            # Call Google GenAI using gemini-2.5-flash
            response = ai_client.models.generate_content(
                model="gemini-2.5-flash",
                contents=contents,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    temperature=0.7,
                )
            )
            
            response_text = response.text
            if not response_text:
                response_text = (
                    "क्षमा करें, आकाशगंगाओं के संरेखण में व्यवधान के कारण मैं अभी उत्तर देने में असमर्थ हूँ। कृपया पुनः प्रयास करें।"
                    if language == "hi" else
                    "Apologies, due to a subtle interference in the celestial alignments, I cannot retrieve the cosmic transmission. Please query again soon."
                )
            return jsonify({"text": response_text})
        else:
            # Simulated responses if GEMINI_API_KEY is missing/placeholder
            simulated_responses_hi = [
                "आपके ग्रहों का गोचर अत्यंत शुभ संकेत दे रहा है। विशेष रूप से बृहस्पति देव आपके नवम भाव में स्थित होकर आपके भाग्य को बल प्रदान कर रहे हैं।",
                "शनि देव की कृपा प्राप्त करने के लिए प्रत्येक शनिवार को सरसों के तेल का दीपक पीपल के वृक्ष के नीचे प्रज्वलित करें।",
                "सफलता और मानसिक शांति के लिए एक शुद्ध पंचमुखी रुद्राक्ष धारण करना आपके लिए अत्यंत कल्याणकारी सिद्ध होगा।",
                "आपकी कुंडली में सूर्य देव सिंह राशि में स्वगृही हैं, जो आपको अद्भुत नेतृत्व क्षमता प्रदान करते हैं। आत्मविश्वास बनाए रखें।"
            ]
            
            simulated_responses_en = [
                "The transit of Jupiter in your 9th house indicates a highly auspicious period. Fortune will favor your sincere endeavors.",
                "To alleviate the current Saturn dasha distress, lighting a mustard oil lamp under a Peepal tree on Saturdays will be highly beneficial.",
                "Wearing an authentic 5-Mukhi Rudraksha will harmonize your mental energy and invite immense spiritual growth.",
                "The Sun is strongly placed in your Ascendant, granting you magnificent vitality and professional success. Proceed with absolute confidence."
            ]
            
            chosen_arr = simulated_responses_hi if language == "hi" else simulated_responses_en
            fallback_text = random.choice(chosen_arr) + (
                " (सिम्युलेटेड रिस्पांस - वर्तमान में जेमिनी एपीआई की सक्रियता के बिना)"
                if language == "hi" else
                " (Simulated Cosmic response - active without live Gemini API key connection)"
            )
            
            time.sleep(0.6)
            return jsonify({"text": fallback_text})
            
    except Exception as err:
        print(f"Error in /api/chat endpoint: {err}")
        return jsonify({"error": str(err) or "Celestial connection interrupted"}), 500

@app.route("/api/kundli-analysis", methods=["POST"])
def api_kundli_analysis():
    try:
        body = request.get_json() or {}
        details = body.get("details", body)
        name = details.get("name")
        dob = details.get("dob")
        tob = details.get("tob")
        pob = details.get("pob")
        language = body.get("language") or details.get("language") or "en"
        report_type = body.get("type") or details.get("type") or "brief"
        panchang = body.get("panchang")
        planets = body.get("planets")
        
        if not name or not dob or not tob or not pob:
            return jsonify({"error": "Missing required birth parameters"}), 400
            
        panchang_text = ""
        if panchang:
            panchang_text = (
                f"\nPanchang Details:\n"
                f"- Tithi (Lunar Day): {panchang.get('tithi')}\n"
                f"- Nakshatra (Constellation): {panchang.get('nakshatra')}\n"
                f"- Yoga: {panchang.get('yoga')}\n"
                f"- Karana: {panchang.get('karana')}\n"
                f"- Rashi (Moon Sign): {panchang.get('rashi')} (Lord: {panchang.get('rashiLord')})\n"
                f"- Lagna (Ascendant): {panchang.get('lagna')} (Lord: {panchang.get('lagnaLord')})\n"
                f"- Gan: {panchang.get('gan')}\n"
                f"- Yoni: {panchang.get('yoni')}\n"
                f"- Nadi: {panchang.get('nadi')}\n"
                f"- Varna: {panchang.get('varna')}\n"
            )
            
        planets_text = ""
        if planets:
            planets_formatted = []
            for p in planets:
                p_text = f"- {p.get('nameEn')} ({p.get('nameHi')}): House {p.get('house')}, Degree {p.get('degree')}, Sign {p.get('sign')}, State: {p.get('stateEn')} ({p.get('stateHi')})"
                if p.get("retrograde"):
                    p_text += " [Retrograde]"
                planets_formatted.append(p_text)
            planets_text = f"\nPlanetary Coordinates & House Placements:\n" + "\n".join(planets_formatted) + "\n"
            
        if language == "hi":
            system_instruction = "आप श्री हरीप्रिया एस्ट्रो के मुख्य कुंडली विश्लेषक हैं। दिए गए जन्म विवरण और वास्तविक पंचांग/ग्रह स्थितियों के आधार पर अत्यधिक व्यक्तिगत, ज्योतिषीय और ज्ञानवर्धक व्याख्या प्रदान करें।"
            prompt = (
                f"नाम: {name}, जन्म तिथि: {dob}, जन्म समय: {tob}, जन्म स्थान: {pob} के लिए एक {'संक्षिप्त' if report_type == 'brief' else 'विस्तृत ६०-पृष्ठीय संक्षेप'} कुंडली विश्लेषण तैयार करें। \n\n"
                f"खगोलीय गणना विवरण निम्नलिखित है:\n"
                f"{panchang_text}\n"
                f"{planets_text}\n\n"
                f"कृपया इस विशिष्ट डेटा के आधार पर जीवन के इन क्षेत्रों पर अत्यधिक सूक्ष्म, प्रामाणिक और वास्तविक ज्योतिषीय विश्लेषण (Astro Gyan) प्रदान करें: \n"
                f"१. जातक का स्वभाव और व्यक्तित्व (लग्न और राशि के प्रभाव)।\n"
                f"२. करियर, धन और व्यावसायिक सफलता (दशम भाव और बलयुक्त ग्रहों का फल)।\n"
                f"३. स्वास्थ्य, ऊर्जा और वैवाहिक/पारिवारिक जीवन।\n"
                f"४. उपयुक्त रत्न (Gemstone) और रुद्राक्ष (Rudraksha) उपाय।\n"
                f"५. वर्तमान जीवन दशाओं के लिए एक सकारात्मक एवं शुभ संदेश।\n\n"
                f"इसे अत्यधिक आकर्षक, प्रामाणिक, आध्यात्मिक और आशावादी भाषा में लिखें।"
            )
        else:
            system_instruction = "You are the premium automated Kundli Analyst of Sri Hari Priya Astro. Generate deep, customized, elegant astrological commentaries based on the provided birth details and real planetary coordinates."
            prompt = (
                f"Generate a highly custom {'5-page brief' if report_type == 'brief' else '60-page fully detailed'} Kundli commentary for:\n"
                f"Name: {name}\n"
                f"Date of Birth: {dob}\n"
                f"Time of Birth: {tob}\n"
                f"Place of Birth: {pob}\n\n"
                f"Computed Cosmic Coordinates:\n"
                f"{panchang_text}\n"
                f"{planets_text}\n\n"
                f"Provide structured, authentic Vedic insights based strictly on this computed data:\n"
                f"1. Personality and core elemental disposition (based on Lagna and Rashi).\n"
                f"2. Career path, financial alignment, and wealth periods (based on 10th house and planetary strengths).\n"
                f"3. Love, relationships, and family harmony.\n"
                f"4. Crucial astro-remedies (Specific Gemstones, Rudraksha combinations, Mantras).\n"
                f"5. A final auspicious blessing and positive message for their destiny.\n\n"
                f"Write in a highly professional, beautifully formatted, deeply spiritual and positive style."
            )
            
        if ai_client:
            response = ai_client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    temperature=0.7,
                )
            )
            return jsonify({"analysis": response.text})
        else:
            # Simulate rich astrology reading
            lagna = panchang.get("lagna") if panchang else "Aries"
            rashi = panchang.get("rashi") if panchang else "Taurus"
            lagna_lord = panchang.get("lagnaLord") if panchang else "Jupiter"
            rashi_lord = panchang.get("rashiLord") if panchang else "Chandra"
            
            simulated_en = f"""### Celestial Birth Analysis for {name}

#### 1. Core Personality & Lagna Outlook
Your rising sign is {lagna}, which possesses an abundance of cosmic fire, granting you strong determination, charisma, and a relentless pursuit of knowledge. With your Moon residing in {rashi}, you are blessed with supreme communication skills, emotional stability, and high artistic integrity.

#### 2. Career & Abundance Alignment
The 10th house of career shows strong alignment with solar and Mercurian energies, suggesting leadership roles, entrepreneurship, or highly respected authoritative positions. Having {lagna_lord} favorably aspected promises a lucrative window starting next quarter.

#### 3. Love & Family Synastry
Venus forms a beautiful trine with your Moon, showcasing deep emotional empathy, artistic appreciation, and long-term harmony in marriage. Cultivating patience during transits will dissolve minor domestic obstacles.

#### 4. Cosmic Remedies & Gems
- **Gemstone:** An authentic Yellow Sapphire (Pukhraj) to empower Jupiter, or Emerald (Panna) for Mercury.
- **Rudraksha:** Wearing a 5-Mukhi paired with 7-Mukhi Rudraksha to bring financial stability and mental peace.
- **Mantra:** Chant 'Om Namah Shivaya' 108 times daily to balance planetary polarities."""

            simulated_hi = f"""### {name} के लिए दिव्य जन्म कुंडली विश्लेषण

#### १. व्यक्तित्व और मूल स्वभाव
आपकी कुंडली के अनुसार आपका लग्न {lagna} और चंद्र राशि {rashi} है। अग्नि और पृथ्वी तत्व का यह संगम आपको साहसी, दृढ़ संकल्पी और बुद्धिमान बनाता है। आपकी तार्किक और विश्लेषणात्मक वाणी में अद्भुत चुंबकीय आकर्षण रहेगा।

#### २. करियर और धन आगमन
दशम भाव में सूर्य और बुध का प्रभाव प्रशासनिक सेवाओं, स्वतंत्र व्यवसाय या उच्च शासकीय पदों पर सफलता के प्रबल योग बनाता है। आपके राशि स्वामी {rashi_lord} की कृपा से आगामी वर्ष आर्थिक रूप से अत्यंत शुभ और फलदायी रहेगा।

#### ३. दांपत्य एवं पारिवारिक जीवन
सप्तम भाव पर गुरु की अमृत दृष्टि आपसी प्रेम, वैचारिक सामंजस्य और सुखी दांपत्य जीवन की ओर संकेत करती है। पारिवारिक जीवन में परस्पर प्रेम और सहयोग बना रहेगा।

#### ४. वैदिक उपाय और रत्न सुझाव
- **शुभ रत्न:** भाग्य और विवेक की वृद्धि के लिए सोने की अंगूठी में 'पुखराज' (Yellow Sapphire) अथवा कनिष्ठिका में 'पन्ना' (Emerald) धारण करें।
- **रुद्राक्ष:** लक्ष्मी कृपा और मानसिक शांति के लिए 'सप्तमुखी' और 'पंचमुखी' रुद्राक्ष धारण करना सर्वोत्तम होगा।
- **महामंत्र:** 'ॐ बृं बृहस्पतये नमः' तथा 'ॐ नमः शिवाय' मंत्रों का नियमित जाप करें।"""

            time.sleep(1.0)
            return jsonify({"analysis": simulated_hi if language == "hi" else simulated_en})
            
    except Exception as err:
        print(f"Error in /api/kundli-analysis: {err}")
        return jsonify({"error": str(err) or "Failed to compile birth chart commentary"}), 500

# Catch-all route to serve the built Vite SPA static frontend assets
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    # Check if frontend is built
    if not os.path.exists(app.static_folder) or not os.path.exists(os.path.join(app.static_folder, 'index.html')):
        return """
        <html>
            <head>
                <title>Sri Hari Priya Astro - Setup Needed</title>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; text-align: center; padding: 50px; background-color: #FAF6F0; color: #24221F; }
                    .container { max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid rgba(120, 53, 4, 0.1); }
                    h2 { color: #b45309; margin-bottom: 10px; }
                    code { background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 14px; }
                    .footer { margin-top: 30px; font-size: 12px; color: #6b7280; }
                </style>
            </head>
            <body>
                <div class="container">
                    <h2>Sri Hari Priya Astro - Setup Needed</h2>
                    <p>The frontend build is not found in the <code>dist/</code> folder.</p>
                    <p>To make the application fully functional, please build the React frontend on your local system using: <br><code>npm run build</code><br> and then upload/place the generated <code>dist/</code> folder here.</p>
                    <p style="margin-top: 20px;">The API endpoints are active and ready.</p>
                </div>
                <div class="footer">Developed by AarvikTechLabs</div>
            </body>
        </html>
        """, 200

    # If the file exists in static_folder (dist), serve it
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_path(app.static_folder, path)
    # Otherwise, fallback to serving index.html for clientside SPA routing
    else:
        return send_from_path(app.static_folder, 'index.html')

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 3000))
    app.run(host="0.0.0.0", port=port, debug=False)
