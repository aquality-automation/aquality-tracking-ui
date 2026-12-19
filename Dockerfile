FROM node:10-buster

ARG CHROME_VERSION=114.0.5735.90

# node:10-buster is based on EOL Debian buster, so apt must use archive.debian.org
RUN echo "deb http://archive.debian.org/debian buster main" > /etc/apt/sources.list \
 && echo "deb http://archive.debian.org/debian buster-updates main" >> /etc/apt/sources.list \
 && apt-get -o Acquire::Check-Valid-Until=false update \
 && apt-get install -y --no-install-recommends \
    ca-certificates wget unzip fonts-liberation \
    libasound2 libatk-bridge2.0-0 libatk1.0-0 libcups2 libdrm2 libgbm1 libgtk-3-0 \
    libnss3 libx11-xcb1 libxcomposite1 libxdamage1 libxfixes3 libxkbcommon0 \
    libxrandr2 libxshmfence1 \
 && rm -rf /var/lib/apt/lists/*

# Chrome for Testing is Google's permanent archive of Chrome builds
RUN wget -q -O /tmp/chrome.zip \
    "https://storage.googleapis.com/chrome-for-testing-public/${CHROME_VERSION}/linux64/chrome-linux64.zip" \
 && unzip -q /tmp/chrome.zip -d /opt \
 && rm /tmp/chrome.zip \
 && ln -s /opt/chrome-linux64/chrome /usr/bin/google-chrome \
 && google-chrome --version

ENV CHROME_BIN=/usr/bin/google-chrome

WORKDIR /app

COPY package*.json /app/
RUN npm install

COPY . /app

CMD ["npm", "run", "e2e:headless"]
