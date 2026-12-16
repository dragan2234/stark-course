# STARK from Scratch

An interactive course on how STARK proofs work, built one idea at a time. Every lesson uses small numbers you can check by hand, then points to the same idea in [stark-prover](https://github.com/dragan2234/stark-prover), a STARK prover written from scratch in Rust.

## Lessons

1. [Finite fields](lessons/01-finite-fields.html)
2. [Polynomials](lessons/02-polynomials.html)
3. [Reed–Solomon codes](lessons/03-reed-solomon.html)
4. [Merkle trees and Fiat–Shamir](lessons/04-merkle-fiat-shamir.html)
5. [FRI](lessons/05-fri.html)
6. [Constraints and quotients](lessons/06-constraints-quotients.html)
7. [An attack, and DEEP-ALI](lessons/07-attack-deep-ali.html)

[Further reading](resources.html)

The lessons were drafted with AI assistance. Each ends with a summary that Dragan writes in his own words once he can explain the lesson without help.

## Serbian version

Every page has a Serbian twin under `sr/`, reached with the EN · SR switch in the header. The Serbian pages are generated: each one takes `<head>` and the widget scripts from the English page, the translated text from `i18n/sr/`, and swaps the widget messages listed in `tools/build_sr.py`. After changing a page, edit its Serbian text in `i18n/sr/` and run

```sh
python3 tools/build_sr.py
```

## Running it

The site is plain HTML, CSS and JavaScript with no build step. The widgets use ES modules, so serve the folder rather than opening the files directly:

```sh
python3 -m http.server
```

Then open http://localhost:8000. It can also be published as is with GitHub Pages.
