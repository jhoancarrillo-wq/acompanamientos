# render por escenas: bash todo.sh 1 2 3...
cd /tmp/claude-0/s/385414130363/scratchpad; mkdir -p cl
I=(0 0 300 510 660 840 1170 1380 1800); F=(0 300 510 660 840 1170 1380 1800 2100)
for s in "$@"; do echo $s; done | xargs -P4 -I{} bash -c 'I=('"${I[*]}"');F=('"${F[*]}"'); node ren.js --v ${I[{}]} ${F[{}]} cl/t{}.mp4 && mv cl/t{}.mp4 cl/e{}.mp4 && echo ok {} $(date +%T)'
echo FIN
