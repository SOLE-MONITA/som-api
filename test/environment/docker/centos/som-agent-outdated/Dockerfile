FROM centos:latest

RUN yum install which -y

RUN rpm --import http://packages.som.com/key/GPG-KEY-SOM
COPY som-repository.txt /etc/yum.repos.d/som.repo

RUN yum install som-agent-3.5.0 -y

COPY entrypoint.sh /scripts/entrypoint.sh
