# Use Python 3.11 on Alpine Linux (lightweight)
FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y \
    curl \
    wget \
    vim \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .

RUN mkdir -p data logs

RUN chmod +x crawler.py

ENV PYTHONUNBUFFERED=1

CMD ["python", "crawler.py"]
