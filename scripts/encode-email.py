#!/usr/bin/env python3
"""Usage: python3 encode-email.py you@example.com [path/to/email.js]

Prints the value for the data-e attribute in index.html.
Reads the key from email.js so the two can't drift apart.
Keep this file out of the deployed site.
"""
import base64, re, sys

if len(sys.argv) < 2:
    sys.exit(__doc__)

address = sys.argv[1]
js_path = sys.argv[2] if len(sys.argv) > 2 else "email.js"

with open(js_path) as f:
    key = re.search(r"var KEY = '([^']+)'", f.read()).group(1).encode()

data = address.encode()
mixed = bytes(b ^ key[i % len(key)] for i, b in enumerate(data))
print(base64.urlsafe_b64encode(mixed).decode().rstrip("="))
