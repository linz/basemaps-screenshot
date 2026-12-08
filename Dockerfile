FROM mcr.microsoft.com/playwright:v1.25.1-focal

ENV NODE_ENV=PRODUCTION

WORKDIR /app/

# Install the landing assets
COPY ./package.json /app/
COPY ./package-lock.json /app/

RUN npm ci --omit=dev

ADD ./build /app/build

ENTRYPOINT [ "node", "./build/src/bin.js" ]
