from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':1280,'height':800},device_scale_factor=1)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://127.0.0.1:8080');assert page.evaluate('document.body.scrollHeight') <= 800;page.screenshot(path='screenshots/02-title.jpg',type='jpeg',quality=85)
 page.click('#start')
 for i in range(12):
  page.click('[data-seed="'+['carrot','tomato','pumpkin','sunflower'][i%4]+'"]');page.click('[data-plot="'+str(i)+'"]')
 for day in range(6):
  page.click('[data-tool="clear"]')
  while page.locator('.plot:has(.problem)').count():page.locator('.plot:has(.problem)').first.click()
  page.click('[data-tool="water"]')
  for i in range(12):page.click('[data-plot="'+str(i)+'"]')
  if day==3:
   assert page.locator('.ripe').count()>0
   page.click('[data-tool="harvest"]');page.click('[data-plot="0"]')
   assert 'Carrot</span><b>1 harvested' in page.locator('#basket').inner_html()
   page.click('[data-seed="carrot"]');page.click('[data-plot="0"]')
  if day==5:
   page.click('[data-tool="harvest"]');page.click('[data-plot="4"]');page.click('[data-seed="tomato"]');page.click('[data-plot="4"]');page.click('[data-tool="water"]');page.evaluate('window.scrollTo(0,0)');page.screenshot(path='screenshots/01-garden.jpg',type='jpeg',quality=88)
  page.click('#end')
 page.click('[data-tool="harvest"]')
 while page.locator('.ripe').count():page.locator('.ripe').first.click()
 page.click('[data-buy="wide"]')
 for day in range(7,31):page.click('#end')
 assert page.locator('#again').count()==1
 page.screenshot(path='screenshots/03-season.jpg',type='jpeg',quality=85)
 print({'errors':errors,'results':page.locator('.modal').inner_text(),'bodyWidth':page.evaluate('document.body.scrollWidth')})
 assert not errors
 page.click('#again');assert '01' in page.locator('#hud').inner_text()
 page.set_viewport_size({'width':390,'height':844});assert page.evaluate('document.body.scrollWidth')==390
 b.close()
