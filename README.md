# 🌿 Medicinal Plant Identifier

> An AI-powered web application that identifies Indian medicinal plants from leaf images using Deep Learning.

![Python](https://img.shields.io/badge/Python-3.10-blue)
![TensorFlow](https://img.shields.io/badge/TensorFlow-2.19-orange)
![React](https://img.shields.io/badge/React-Vite-61DAFB)
![Flask](https://img.shields.io/badge/Flask-REST%20API-green)

---

## 🧠 How It Works

Upload a photo of any medicinal plant leaf → AI analyzes it → Get plant name, confidence score and medicinal uses instantly.

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| ML Model | TensorFlow, Keras, MobileNetV2 |
| Training Method | Transfer Learning |
| Backend | Python, Flask, REST API |
| Frontend | React, Vite, CSS Animations |
| Dataset | 6884 images, 78 plant classes |

---

## ✨ Features

- 📸 Drag and drop image upload
- 🔍 Identifies 78 Indian medicinal plant species
- 📊 Confidence score with visual progress bar
- 🌿 Shows medicinal uses for each plant
- 📱 Fully responsive — works on mobile and desktop
- ⚡ Real time prediction in seconds

---

## 🌱 Plant Classes

Aloevera, Amla, Arali, Bamboo, Betel, Castor, Curry, Eucalyptus, Ginger, Guava, Hibiscus, Jasmine, Lemon, Mango, Mint, Neem, Papaya, Rose, Tulsi, Turmeric and 58 more Indian medicinal species.

---

## 🚀 Run Locally

**Backend:**
```bash
cd backend
pip install -r requirements.txt
python app.py
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

---

## 📁 Project Structure
```
medicinal-plant-identifier/
├── backend/
│   ├── app.py           # Flask REST API
│   ├── best_model.h5    # Trained ML model
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx      # Main React component
│   │   └── App.css      # Styles
│   └── package.json
```

---

## 🎯 Model Performance

| Metric | Value |
|---|---|
| Total Classes | 78 plants |
| Training Images | 5542 |
| Validation Images | 1342 |
| Architecture | MobileNetV2 + Custom Head |
| Validation Accuracy | 52% (fine tuning in progress) |

---

## 👨‍💻 Author

**Abhinav** — B.Tech AI & ML, LPU

---
