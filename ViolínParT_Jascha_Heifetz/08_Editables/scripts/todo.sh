# render por escenas: bash todo.sh 1 2 3...
cd /tmp/claude-0/s/385414130363/scratchpad/hei; mkdir -p cl
I=(0 0 270 524 834 1236 1553 2034 2483); F=(0 270 524 834 1236 1553 2034 2483 2910)
for s in "$@"; do echo $s; done | xargs -P4 -I{} bash -c 'I=('"${I[*]}"');F=('"${F[*]}"'); node ren.js --v ${I[{}]} ${F[{}]} cl/t{}.mp4 && mv cl/t{}.mp4 cl/e{}.mp4 && echo ok {} $(date +%T)'
echo FIN
