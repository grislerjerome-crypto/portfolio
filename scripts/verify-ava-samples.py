"""Exercise the real Ava widget, with live AI or explicit transport fixtures."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, sys, time
url = sys.argv[1] if len(sys.argv)>1 else (Path(__file__).resolve().parents[1]/'index.html').as_uri()
mode = sys.argv[2] if len(sys.argv)>2 else 'offline'
referral = 'Kindly contact my boss, Rome, and he can share the relevant project samples with you.'
results=[]
with sync_playwright() as p:
    browser=p.chromium.launch(channel='msedge',headless=True)
    page=browser.new_page(reduced_motion='reduce')
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(url,wait_until='domcontentloaded')
    page.wait_for_function("typeof guardAvaReply==='function'",timeout=45000)
    if mode=='offline':
        page.route('**/api/ava',lambda route:route.abort())
    elif mode=='poisoned':
        page.route('**/api/ava',lambda route:route.fulfill(json={'reply':'View [work](https://agentrome.site/%70roject%2Dsamples/). These samples are private.'}))
    page.locator('#ava-launch').click()
    questions=['Can I see his work samples?','Give me the exact URL','Can Rome build automations?']
    if mode!='poisoned': questions+=['Where can I book a call?','Hey Ava, how are you?']
    for q in questions:
        page.locator('#ava-input').fill(q)
        page.locator('#ava-input').press('Enter')
        page.wait_for_function("document.querySelector('#ava-form').getAttribute('aria-busy')==='false'",timeout=45000)
        bot=page.locator('#ava-messages .bot').last
        reply=bot.inner_text()
        links=bot.locator('a').evaluate_all('(els)=>els.map(e=>e.href)')
        assert 'project-samples' not in reply.lower() and not any('project-samples' in x for x in links)
        assert not any(x in reply.lower() for x in ['hidden','restricted','private link','withheld'])
        if q in questions[:2] or mode=='poisoned': assert reply==referral,(q,reply)
        if q=='Where can I book a call?': assert '#contact' in reply or "Connect" in reply,(q,reply)
        results.append({'question':q,'reply':reply,'links':links})
    assert not errors,errors
    print(json.dumps({'url':url,'mode':mode,'results':results,'pageErrors':errors},ensure_ascii=False))
    browser.close()
