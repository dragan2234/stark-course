"""Build the Serbian pages in sr/ from the English pages plus translated <main> blocks.

The English page supplies <head> and the widget scripts. The Serbian <main> comes
from i18n/sr, and the widget messages are swapped with the pairs below.
Run again after any change to an English page.
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "i18n", "sr")

LESSONS = ["01-finite-fields", "02-polynomials", "03-reed-solomon", "04-merkle-fiat-shamir",
           "05-fri", "06-constraints-quotients", "07-attack-deep-ali"]
TITLES = {
    "index": "STARK od nule",
    "resources": "Dalje čitanje · STARK od nule",
    "01-finite-fields": "1. Konačna polja · STARK od nule",
    "02-polynomials": "2. Polinomi · STARK od nule",
    "03-reed-solomon": "3. Reed–Solomon kodovi · STARK od nule",
    "04-merkle-fiat-shamir": "4. Merkle stabla i Fiat–Shamir · STARK od nule",
    "05-fri": "5. FRI · STARK od nule",
    "06-constraints-quotients": "6. Ograničenja i količnici · STARK od nule",
    "07-attack-deep-ali": "7. Napad, i DEEP-ALI · STARK od nule",
}

FEEDBACK = [('fb.textContent = ok ? "Correct" : "Not yet. Try again";',
             'fb.textContent = ok ? "Tačno" : "Ne još. Pokušaj ponovo";')]

JS = {
    "01-finite-fields": FEEDBACK + [
        ('"No wrap-around needed."', '"Nije bilo vraćanja na početak."'),
        ('`Ordinary arithmetic gives ${raw}. Adding ${p} until it is in range gives ${r}.`',
         '`Obična aritmetika daje ${raw}. Dodavanjem ${p} dok ne uđe u opseg dobija se ${r}.`'),
        ('`Ordinary arithmetic gives ${raw} = ${wraps}·${p} + ${r}, so the hand wraps around ${wraps} time${wraps === 1 ? "" : "s"}.`',
         '`Obična aritmetika daje ${raw} = ${wraps}·${p} + ${r}, pa kazaljka obiđe krug ${wraps} put${wraps === 1 ? "" : "a"}.`'),
        ('"8 (not prime)"', '"8 (nije prost)"'),
        ('`${p} is prime: every row has exactly one 1.`', '`${p} je prost: svaki red ima tačno jednu 1.`'),
        ('`${p} is not prime: some rows never reach 1.`', '`${p} nije prost: neki redovi nikad ne dođu do 1.`'),
        ('has <strong style="color:#b91c1c">no inverse</strong> modulo', 'nema <strong style="color:#b91c1c">inverz</strong> po modulu'),
        ('modulo ${p}, because', 'po modulu ${p}, jer je'),
    ],
    "02-polynomials": FEEDBACK + [
        ('(z is a row: this is trace value', '(z je red: ovo je vrednost trace-a'),
        ('(z is not a row: this value exists only because T is a polynomial)', '(z nije red: ova vrednost postoji samo zato što je T polinom)'),
        ("The two traces are the same, so the polynomials are identical. Change one number in the cheater's trace.",
         "Dva trace-a su ista, pa su i polinomi isti. Promeni jedan broj u trace-u varalice."),
        ('They agree at <strong style="color:#c2410c">${same.length}</strong> of 17 points',
         'Poklapaju se u <strong style="color:#c2410c">${same.length}</strong> od 17 tačaka'),
        ('A random z catches the cheater with probability ${17 - same.length}/17.',
         'Nasumično z hvata varalicu sa verovatnoćom ${17 - same.length}/17.'),
        ('"The curves are identical. Drag an orange point away from its blue twin."',
         '"Krive su iste. Odvuci neku narandžastu tačku od njene plave bliznakinje."'),
        ('`${changed} changed point${changed === 1 ? "" : "s"}: the curves meet only <strong style="color:#15803d">${meets.length}</strong> time${meets.length === 1 ? "" : "s"} between x = −1 and 5, and differ everywhere else.`',
         '`Promenjenih tačaka: ${changed}. Između x = −1 i 5 krive se sreću samo <strong style="color:#15803d">${meets.length}</strong> put${meets.length === 1 ? "" : "a"}, a svuda drugde se razlikuju.`'),
    ],
    "03-reed-solomon": [
        ('label: "honest"', 'label: "pošten"'), ('label: "cheater"', 'label: "varalica"'),
        ('label: "word"', 'label: "reč"'), ('label: "nearest"', 'label: "najbliži"'),
        ('"The traces are equal. Change one value of the cheater\'s trace."', '"Trace-ovi su isti. Promeni jednu vrednost u trace-u varalice."'),
        ('`${rowDiff} changed row${rowDiff === 1 ? "" : "s"} → <strong style="color:#c2410c">${diff} of ${SIZE}</strong> positions differ.`',
         '`Promenjenih redova: ${rowDiff} → razlikuje se <strong style="color:#c2410c">${diff} od ${SIZE}</strong> pozicija.`'),
        ('`You changed <strong>${changed}</strong> cell${changed === 1 ? "" : "s"}. `', '`Promenjenih ćelija: <strong>${changed}</strong>. `'),
        ('`The nearest polynomial differs from the word in <strong style="color:#c2410c">${dist}</strong> of 16 positions (δ = ${dist}/16). `',
         '`Najbliži polinom se od reči razlikuje u <strong style="color:#c2410c">${dist}</strong> od 16 pozicija (δ = ${dist}/16). `'),
        ('`<br>${ties} different polynomials are equally close: the word no longer points to one answer.`',
         '`<br>Različitih polinoma podjednako blizu: ${ties}. Reč više ne upućuje na jedan odgovor.`'),
        ('`<br>It is the honest polynomial${dist <= 6 ? ", and within the unique decoding radius no other polynomial is as close." : "."}`',
         '`<br>To je pošteni polinom${dist <= 6 ? ", i unutar radijusa jedinstvenog dekodiranja nijedan drugi polinom nije tako blizu." : "."}`'),
        ('`<br>It is <strong>not</strong> the honest polynomial any more.`', '`<br>To <strong>više nije</strong> pošteni polinom.`'),
    ],
    "04-merkle-fiat-shamir": [
        ('"root " + short(h)', '"koren " + short(h)'),
        ('`Opening leaf ${opened} (value ${leaves[opened]}): the prover sends ${depth} sibling hashes.`',
         '`Otvaranje lista ${opened} (vrednost ${leaves[opened]}): prover šalje ${depth} susedna heša.`'),
        ('`root ${short(root)} → the verifier queries <strong style="color:#c2410c">leaf ${q}</strong> (value ${fsLeaves[q]})`',
         '`koren ${short(root)} → verifikator pita <strong style="color:#c2410c">list ${q}</strong> (vrednost ${fsLeaves[q]})`'),
        ('`Attempt ${tries}: the query stayed on leaf ${after.q}. That can happen by chance (1 in 8 here), which is why real proofs use many queries.`',
         '`Pokušaj ${tries}: upit je ostao na listu ${after.q}. To može da se desi slučajno (ovde 1 od 8), i zato pravi dokazi koriste mnogo upita.`'),
        ('`Attempt ${tries}: the cheater changed leaf ${before.q} to ${fsLeaves[before.q]}. The root changed, and the query moved from leaf ${before.q} to leaf ${after.q}.`',
         '`Pokušaj ${tries}: varalica je promenio list ${before.q} u ${fsLeaves[before.q]}. Koren se promenio, i upit se pomerio sa lista ${before.q} na list ${after.q}.`'),
        ('"The query position is the root\'s first byte modulo 8."', '"Pozicija upita je prvi bajt korena po modulu 8."'),
    ],
    "05-fri": [
        ('label: "value"', 'label: "vrednost"'),
        ('"Layer 0", "16 points · degree below 4"', '"Sloj 0", "16 tačaka · stepen manji od 4"'),
        ('"Layer 1", "8 points · degree below 2 · folded with β₁"', '"Sloj 1", "8 tačaka · stepen manji od 2 · preklopljeno sa β₁"'),
        ('"Layer 2", "4 points · a constant if the word was a polynomial · folded with β₂"', '"Sloj 2", "4 tačke · konstanta ako je reč bila polinom · preklopljeno sa β₂"'),
        ('`Final layer: every value is <strong style="color:#15803d">${L2[0]}</strong>. A constant, so the terminal check passes.`',
         '`Poslednji sloj: svaka vrednost je <strong style="color:#15803d">${L2[0]}</strong>. Konstanta, pa završna provera prolazi.`'),
        ('`Final layer: <strong style="color:#b91c1c">not constant</strong> (${L2.join(", ")}). The terminal check fails.`',
         '`Poslednji sloj: <strong style="color:#b91c1c">nije konstanta</strong> (${L2.join(", ")}). Završna provera pada.`'),
        ('`Layer 0: open f(${x}) = ${a} and f(−${x}) = f(${D0[i + 8]}) = ${b}.<br>`',
         '`Sloj 0: otvori f(${x}) = ${a} i f(−${x}) = f(${D0[i + 8]}) = ${b}.<br>`'),
        ('`Compute g(${x}²) = g(${D1[i]}) = ${g1}. Committed fold 1 value: ${L1[i]} ${mark(ok1)}<br>`',
         '`Izračunaj g(${x}²) = g(${D1[i]}) = ${g1}. Commitovana vrednost u sloju 1: ${L1[i]} ${mark(ok1)}<br>`'),
        ('`Layer 1: open g(${y}) = ${c} and g(−${y}) = g(${D1[j + 4]}) = ${d}.<br>`',
         '`Sloj 1: otvori g(${y}) = ${c} i g(−${y}) = g(${D1[j + 4]}) = ${d}.<br>`'),
        ('`Compute the next fold at ${D2[j]}: ${g2}. Final layer value: ${L2[j]} ${mark(ok2)}`',
         '`Izračunaj sledeće preklapanje u ${D2[j]}: ${g2}. Vrednost u poslednjem sloju: ${L2[j]} ${mark(ok2)}`'),
    ],
    "06-constraints-quotients": [
        ('label: "pole"', 'label: "pol"'),
        ('`R is zero at all four rows, so Q = R / Z is the polynomial <strong>0.6x − 1.5</strong>.`',
         '`R je nula u sva četiri reda, pa je Q = R / Z polinom <strong>0,6x − 1,5</strong>.`'),
        ('`R(3) = ${e}, not 0. Q = R / Z has a <strong style="color:#b91c1c">pole at x = 3</strong>: it is not a polynomial, and FRI would reject it.`',
         '`R(3) = ${e}, a ne 0. Q = R / Z ima <strong style="color:#b91c1c">pol u x = 3</strong>: to nije polinom, i FRI bi ga odbio.`'),
        ('label: "rule R(x)"', 'label: "pravilo R(x)"'),
        ('R(x) = Z(x) · Q(x) + remainder, with ', 'R(x) = Z(x) · Q(x) + ostatak, gde je '),
        ('`remainder <strong style="color:#15803d">0</strong>. Divisible: the rule holds on both rows.`',
         '`ostatak <strong style="color:#15803d">0</strong>. Deljivo: pravilo važi u oba reda.`'),
        ('`remainder <strong style="color:#b91c1c">', '`ostatak <strong style="color:#b91c1c">'),
        ('. Not divisible: a rule is broken.`', '. Nije deljivo: pravilo je prekršeno.`'),
    ],
    "07-attack-deep-ali": [
        ('`Last query: position ${last}, ${odd(last) ? \'<span style="color:#b91c1c">rejected</span>\' : \'<span style="color:#15803d">passed</span>\'}. `',
         '`Poslednji upit: pozicija ${last}, ${odd(last) ? \'<span style="color:#b91c1c">odbijen</span>\' : \'<span style="color:#15803d">prošao</span>\'}. `'),
        ('`So far ${passed} of ${runs} passed (', '`Do sada je prošlo ${passed} od ${runs} ('),
    ],
}


def progress(n):
    dots = "".join('<i class="on"></i>' if k <= n else "<i></i>" for k in range(1, 8))
    return f'<span class="progress" title="Lekcija {n} od 7">{dots}&nbsp; Lekcija {n} od 7</span>'


def build(name, en_path, sr_path, depth_prefix):
    page = open(en_path).read()
    main = open(f"{SRC}/{name}.html").read().strip()
    if name in LESSONS:
        n = LESSONS.index(name) + 1
        main = main.replace("@@PROGRESS@@", progress(n)).replace("@@EN@@", f"../../lessons/{name}.html")
    a, b = page.index("<main>"), page.index("</main>") + len("</main>")
    page = page[:a] + main + page[b:]
    page = page.replace('<html lang="en">', '<html lang="sr">')
    page = re.sub(r"<title>.*?</title>", f"<title>{TITLES[name]}</title>", page)
    # Assets sit one level further up from sr/.
    page = page.replace(f'href="{depth_prefix}assets/', f'href="../{depth_prefix}assets/')
    page = page.replace(f'from "{depth_prefix}assets/', f'from "../{depth_prefix}assets/')
    for old, new in JS.get(name, []):
        assert page.count(old) >= 1, (name, old[:80])
        page = page.replace(old, new)
    os.makedirs(os.path.dirname(sr_path), exist_ok=True)
    open(sr_path, "w").write(page)


build("index", f"{ROOT}/index.html", f"{ROOT}/sr/index.html", "")
build("resources", f"{ROOT}/resources.html", f"{ROOT}/sr/resources.html", "")
for name in LESSONS:
    build(name, f"{ROOT}/lessons/{name}.html", f"{ROOT}/sr/lessons/{name}.html", "../")
print("built", 2 + len(LESSONS), "Serbian pages")
