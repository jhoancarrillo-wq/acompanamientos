# render por escenas: bash todo.sh 1 2 3...
cd /tmp/claude-0/s/385414130363/scratchpad/sze; mkdir -p cl
I=(0 0 358 715 1083 1519 1788 2231 2550); F=(0 358 715 1083 1519 1788 2231 2550 2940)
for s in "$@"; do echo $s; done | xargs -P4 -I{} bash -c 'I=('"${I[*]}"');F=('"${F[*]}"'); node ren.js --v ${I[{}]} ${F[{}]} cl/t{}.mp4 && mv cl/t{}.mp4 cl/e{}.mp4 && echo ok {} $(date +%T)'
echo FIN
