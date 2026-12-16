# STARK from Scratch

An interactive course on how STARK proofs work, built one idea at a time. Every lesson uses small numbers you can check by hand, then points to the same idea in [stark-prover](https://github.com/dragan2234/stark-prover), a STARK prover written from scratch in Rust.

## Lessons

1. [Finite fields](lessons/01-finite-fields.html)
2. [Polynomials](lessons/02-polynomials.html)
3. Reed–Solomon codes (soon)
4. Merkle trees and Fiat–Shamir (soon)
5. FRI (soon)
6. AIR, an attack, and DEEP-ALI (soon)

## Running it

The site is plain HTML, CSS and JavaScript with no build step. The widgets use ES modules, so serve the folder rather than opening the files directly:

```sh
python3 -m http.server
```

Then open http://localhost:8000. It can also be published as is with GitHub Pages.
