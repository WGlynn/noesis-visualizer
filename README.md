# Noesis visualizer

A moving picture of how [Noesis](https://github.com/WGlynn/noesis) gives out its vote: https://wglynn.github.io/noesis-visualizer/

Add work, get it used, then try to take over. It is a model that runs in your browser, not a live network. The page's
"What's real?" button says what is built, what is only decided, and what is still unsolved.

The page is one file, `index.html`, with no libraries. Its scoring and voting rules are copied from the Noesis Rust code.
`truth.json` and `truth-use.json` hold answers printed by that code, and `node parity.mjs .` checks the page against them.
