from playwright.sync_api import sync_playwright

OUT = r"C:\Users\tianl\Docs and Downloads\PythonProjects\Website\My personal website\temporary screenshots"
CANDIDATES = [
    ("TO_a", "1517090504586-fde19ea6066f"),
    ("TO_b", "1486325212027-8081e485255e"),
    ("TO_c", "1559511260-66a654ae982a"),
    ("TO_d", "1508964942454-1a56651d54ac"),
    ("TO_e", "1517935706615-2717063c2225"),
    ("IN_a", "1582510003544-4d00b7f74220"),
    ("IN_b", "1524492412937-b28074a5d7da"),
    ("IN_c", "1567157577867-05ccb1388e66"),
    ("IN_d", "1599661046289-e31897846e41"),
    ("IN_f", "1530521954074-e64f6810b32d"),
]
cards = "".join(
    f'<figure style="margin:0"><img src="https://images.unsplash.com/photo-{pid}?w=500&q=70&auto=format&fit=crop" '
    f'style="width:100%;height:150px;object-fit:cover;display:block"/>'
    f'<figcaption style="font:12px monospace;color:#0f0;background:#000;padding:4px">{k}</figcaption></figure>'
    for k, pid in CANDIDATES
)
html = f'<body style="margin:0;background:#000;display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:6px">{cards}</body>'

with sync_playwright() as p:
    try:
        browser = p.chromium.launch(channel="chrome")
    except Exception:
        browser = p.chromium.launch()
    page = browser.new_page(viewport={"width": 1400, "height": 360})
    page.set_content(html)
    page.wait_for_timeout(3500)
    page.screenshot(path=OUT + r"\imgsheet.png")
    browser.close()
print("done")
