cd /tmp/claude-0/s/385414130363/scratchpad/sze; P=/home/user/acompanamientos/ViolínParT_Henryk_Szeryng
N=(x gancho_stradivarius los_comienzos el_interprete la_mision_1942 santa_rosa rubinstein_1954 los_regalos)
c(){ ffmpeg -v error -y $3 -i cl/e$1.mp4 $4 -c:v libx264 -preset veryfast -crf 21 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -movflags +faststart -threads 2 -an "$P/06_Animaciones_individuales/escena_$2.mp4"; }
for i in 1 2 3 4 5 6 7; do c $i ${i}_${N[$i]} "" "" & [ $((i%3)) = 0 ] && wait; done
c 8 8_la_respuesta "" "-t 7.0333" & c 8 9_la_pregunta "-ss 7.0333" "" & wait; echo CLIPS
