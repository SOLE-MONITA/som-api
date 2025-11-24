FROM ubuntu:latest

RUN apt-get update && apt-get install git curl apt-transport-https lsb-release gnupg2 -y && \
    curl -s https://packages.som.com/key/GPG-KEY-SOM | apt-key add - && \
    echo "deb https://packages.som.com/3.x/apt/ stable main" | tee /etc/apt/sources.list.d/som.list && \
    apt-get update

RUN apt-get install som-agent=3.5.0-1 -y

COPY entrypoint.sh /scripts/entrypoint.sh
