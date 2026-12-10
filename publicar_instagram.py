"""Publica um Reels do Arquivo Oculto pela API oficial do Instagram (graph.facebook.com, conta profissional ligada ao app "Arquivo Oculto Publicador").

Uso:
  python3 publicar_instagram.py <link-publico-do-mp4> legenda.txt
  python3 publicar_instagram.py --teste      # só confere a chave e a cota do dia

O link é o mesmo do passo 7 da rotina (branch `videos`, link pelo SHA, conferido com curl -sI).
A chave (login do Facebook, começa com EAA) fica guardada no ambiente: o proxy coloca o cabeçalho Authorization sozinho.
Todo post sai com o rótulo de IA (is_ai_generated=true).
"""
import json, sys, time, urllib.parse, urllib.request

API = "https://graph.facebook.com/v23.0"
IG = "17841477187090269"  # id da conta @arquivo.oculto012 na API


def api(metodo, caminho, **dados):
    url = f"{API}/{caminho}"
    corpo = None
    if metodo == "GET":
        if dados:
            url += "?" + urllib.parse.urlencode(dados)
    else:
        corpo = urllib.parse.urlencode(dados).encode()
    req = urllib.request.Request(url, data=corpo, method=metodo,
                                 headers={"Authorization": "Bearer proxy-injected"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"ERRO da API ({e.code}): {e.read().decode()[:500]}")


def publicar(url, legenda):
    c = api("POST", f"{IG}/media", media_type="REELS", video_url=url, caption=legenda,
            share_to_feed="true", is_ai_generated="true")["id"]
    print("container:", c)
    for _ in range(60):                       # até 10 minutos processando
        st = api("GET", c, fields="status_code,status")
        if st.get("status_code") == "FINISHED":
            break
        if st.get("status_code") in ("ERROR", "EXPIRED"):
            sys.exit(f"ERRO no processamento do vídeo: {st}")
        time.sleep(10)
    else:
        sys.exit("ERRO: o Instagram não terminou de processar em 10 minutos")
    pid = api("POST", f"{IG}/media_publish", creation_id=c)["id"]
    link = api("GET", pid, fields="permalink").get("permalink")
    print("PUBLICADO:", link)


if __name__ == "__main__":
    if sys.argv[1:] == ["--teste"]:
        print(api("GET", IG, fields="id,username,name"))
        print(api("GET", f"{IG}/content_publishing_limit", fields="quota_usage,config"))
    elif len(sys.argv) == 3:
        publicar(sys.argv[1], open(sys.argv[2], encoding="utf-8").read().strip())
    else:
        sys.exit(__doc__)
