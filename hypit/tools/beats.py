"""Print the frame of every Script Moment from an exported WhisperX alignment."""
import json, re, sys
script = open(sys.argv[1]).read()
al = json.load(open(sys.argv[2]))["value"]
b = {x["id"]: x["frame"] for x in al["boundaries"]}
body = script[script.index("<narracao>") + 10 : script.index("</narracao>")]
body = re.sub(r"<([^|>]*)\|([^>]*)>", lambda m: m.group(2) or m.group(1), body).replace("||", " ")
idx, out = 0, {}
for tok in re.findall(r"@\{([a-z0-9-]+)!\}|([\wÀ-ú]+(?:-[\wÀ-ú]+)*)", body):
    if tok[0]:
        out[tok[0]] = b.get(f"segment:narracao:token:{idx + 1}:start")
    else:
        idx += 1
print(json.dumps(out))
