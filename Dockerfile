FROM node:20-slim

# Python aur pip install karein (ML model ke liye)
RUN apt-get update && apt-get install -y \
    python3 \
    python3-pip \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# 1. Frontend build karein
COPY frontend/package*.json ./frontend/
RUN cd frontend && npm install
COPY frontend ./frontend
RUN cd frontend && npm run build

# 2. Backend dependencies install karein
COPY backend/package*.json ./backend/
RUN cd backend && npm install --omit=dev

# 3. Python ML dependencies install karein
RUN pip3 install --no-cache-dir --break-system-packages \
    numpy pillow tflite-runtime

# 4. Backend aur ML files copy karein
COPY backend ./backend
COPY ml ./ml

WORKDIR /app/backend

EXPOSE 5000
CMD ["node", "server.js"]