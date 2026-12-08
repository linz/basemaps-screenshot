FROM mcr.microsoft.com/playwright:v1.65.2-resolute

ENV NODE_ENV=PRODUCTION

WORKDIR /app/

# Install the landing assets
COPY ./package.json /app/
COPY ./package-lock.json /app/

RUN npm ci --omit=dev

ADD ./build /app/build

ENTRYPOINT [ "node", "./build/src/bin.js" ]
