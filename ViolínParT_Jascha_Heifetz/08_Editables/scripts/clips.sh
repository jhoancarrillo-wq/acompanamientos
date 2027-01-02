cd /tmp/claude-0/s/385414130363/scratchpad/hei; P=/home/user/acompanamientos/ViolínParT_Jascha_Heifetz
N=(x sala_llena vilna nueva_york_1917 el_palco el_camion italia_1944 un_solo_soldado)
c(){ ffmpeg -v error -y $3 -i cl/e$1.mp4 $4 -c:v libx264 -preset veryfast -crf 21 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -movflags +faststart -threads 2 -an "$P/06_Animaciones_individuales/escena_$2.mp4"; }
for i in 1 2 3 4 5 6 7; do c $i ${i}_${N[$i]} "" "" & [ $((i%3)) = 0 ] && wait; done
c 8 8_el_recuerdo "" "-t 5.2333" & c 8 9_la_pregunta "-ss 5.2333" "" & wait; echo CLIPS
