# render por escenas: bash todo.sh 1 2 3...
cd /tmp/claude-0/s/385414130363/scratchpad/sze; mkdir -p cl
I=(0 0 235 512 744 1035 1276 1545 1864); F=(0 235 512 744 1035 1276 1545 1864 2250)
for s in "$@"; do echo $s; done | xargs -P4 -I{} bash -c 'I=('"${I[*]}"');F=('"${F[*]}"'); node ren.js --v ${I[{}]} ${F[{}]} cl/t{}.mp4 && mv cl/t{}.mp4 cl/e{}.mp4 && echo ok {} $(date +%T)'
echo FIN
