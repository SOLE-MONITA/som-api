#!/usr/bin/env bash
/var/ossec/framework/python/bin/python3 ./generate_rst.py /som-documentation/source/user-manual/api/reference.rst
cd /som-documentation
make html
