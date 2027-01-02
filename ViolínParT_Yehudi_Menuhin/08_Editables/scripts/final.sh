cd /tmp/claude-0/s/385414130363/scratchpad/men; set -e
P=/home/user/acompanamientos/ViolínParT_Yehudi_Menuhin; mkdir -p $P/04_Video_final $P/05_Imagenes_por_escena $P/06_Animaciones_individuales $P/07_Publicacion $P/08_Editables/audio
for i in 1 2 3 4 5 6 7 8 9; do echo "file 'cl/e$i.mp4'"; done > lf.txt
L=$(ffmpeg -hide_banner -i mezcla.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
m(){ echo "$L" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i mezcla.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(m input_i):measured_TP=$(m input_tp):measured_LRA=$(m input_lra):measured_thresh=$(m input_thresh):offset=$(m target_offset),aresample=48000" master.wav
E="-c:v libx264 -preset medium -crf 20 -maxrate 9M -bufsize 18M -profile:v high -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 256k -movflags +faststart -threads 2 -t 75"
ffmpeg -v error -y -f concat -i lf.txt -i master.wav -map 0:v -map 1:a $E sinsub.mp4 &
ffmpeg -v error -y -f concat -i lf.txt -i master.wav -map 0:v -map 1:a -vf "subtitles=out.ass:fontsdir=../fa" $E consub.mp4 &
wait; cp consub.mp4 $P/04_Video_final/Yehudi_Menuhin_ViolinParT_con_subtitulos.mp4; cp sinsub.mp4 $P/04_Video_final/Yehudi_Menuhin_ViolinParT_sin_subtitulos.mp4; cp out.srt $P/04_Video_final/Yehudi_Menuhin_subtitulos.srt; echo HECHO
