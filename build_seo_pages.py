from pathlib import Path

PROJECT = Path.cwd()

keywords = [
    ("turnusplan", "Gratis Turnusplan"),
    ("skiftplan", "Gratis Skiftplan"),
    ("rotasjonsplan", "Rotasjonsplan Offshore"),
    ("skiftkalender", "Gratis Skiftkalender"),
    ("offshore-turnus", "Offshore Turnus")
]

for slug, title in keywords:

    folder = PROJECT / slug
    folder.mkdir(exist_ok=True)

    html = f"""<!DOCTYPE html>
<html lang="no">
<head>
<meta charset="utf-8">
<title>{title}</title>
<meta name="description" content="{title}">
</head>
<body>

<h1>{title}</h1>

<p>Gratis planlegger for {slug}.</p>

<p>Bruk vår offshore kalender og turnusplanlegger.</p>

<a href="/">Til hovedsiden</a>

</body>
</html>
"""

    (folder / "index.html").write_text(
        html,
        encoding="utf-8"
    )

print("SEO pages generated")