FROM centos:latest

ARG som_branch
ARG som_api_branch
ARG som_doc_branch

# enable SSH
RUN yum install openssl openssh-server -y
RUN sed -i 's/#PermitRootLogin prohibit-password/PermitRootLogin yes/' /etc/ssh/sshd_config
RUN echo 'root:som_admin' | chpasswd
RUN ssh-keygen -A

EXPOSE 22

# install dependencies
RUN dnf install make gcc automake autoconf libtool git which sudo wget sqlite -y

# install Python 3
RUN dnf install python3 -y

# install Som
RUN git clone https://github.com/som/som && cd /som && git checkout ${som_branch}
# build Python dependencies
RUN sed -i 's!--index-url=file://${ROUTE_PATH}/${EXTERNAL_CPYTHON}/Dependencies/simple!!' /som/src/Makefile
COPY preloaded-vars.conf /som/etc/preloaded-vars.conf
RUN /som/install.sh

# som-documentation and dependencies
RUN git clone https://github.com/som/som-documentation && cd /som-documentation && git checkout ${som_doc_branch}
RUN pip3 install Sphinx==1.6.5 sphinx-rtd-theme==0.2.4 sphinxcontrib-images==0.7.0 sphinxprettysearchresults==0.3.5

# install pip libraries for development
RUN /var/ossec/framework/python/bin/pip3 install pytest ipython defusedxml ptvsd pydevd-pycharm~=191.6605.12 freezegun

# install and configure Som API
RUN dnf install nodejs -y && npm config set user 0
RUN git clone https://github.com/som/som-api && cd /som-api && git checkout ${som_api_branch} && ./install_api.sh && npm install mocha apidoc -g && npm install glob supertest mocha should moment mochawesome sqlite3

# install ZSH
RUN yum install zsh -y
RUN cd /root && sh -c "$(curl -fsSL https://raw.githubusercontent.com/robbyrussell/oh-my-zsh/master/tools/install.sh)"

# copy script for running mocha tests
COPY run_mocha_tests.sh /som-api

# copy script for generating Som API reference
COPY generate_api_doc.sh /som-api/doc/generate_api_doc.sh

# copy entrypoint and configuration files
COPY entrypoint.sh /scripts/entrypoint.sh
COPY master-ossec.conf /scripts/master-ossec.conf
COPY worker-ossec.conf /scripts/worker-ossec.conf
