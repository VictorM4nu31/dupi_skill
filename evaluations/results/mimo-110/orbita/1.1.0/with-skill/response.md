```html
<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Órbita · Sesiones del sábado</title>
<style>
:root{--papel:#f5f0e6;--tinta:#1a1916;--suave:#6a6455;--linea:#cec6b4;--acento:#b4451f;--noche:#141721}
*{box-sizing:border-box}
body{margin:0;background:var(--papel);color:var(--tinta);font:16px/1.55 Georgia,serif}
.caja{max-width:1140px;margin:auto;padding:18px 16px 56px}
header{display:flex;gap:14px;align-items:center;border-bottom:3px double var(--tinta);padding-bottom:12px}
.marca{width:54px;height:54px;flex:none;border-radius:50%;background:var(--tinta);position:relative}
.marca::before{content:"";position:absolute;inset:17px 3px;border:2px solid var(--papel);border-radius:50%;transform:rotate(-24deg)}
.marca::after{content:"";position:absolute;top:7px;left:24px;width:8px;height:8px;border-radius:50%;background:var(--acento)}
h1{margin:0;font-size:clamp(28px,7vw,42px);letter-spacing:.16em;text-transform:uppercase;line-height:1}
.sub{margin:5px 0 0;color:var(--suave);font:13px/1.4 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase}
h2{font:600 14px/1.3 system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;margin:0 0 8px}
.elegir{border:1px solid var(--linea);border-left:6px solid var(--acento);background:#fffaf0;padding:14px 16px;margin:20px 0 26px}
.elegir ul{margin:0;padding-left:18px}
.elegir li{margin:6px 0}
.elegir b{font-variant-numeric:tabular-nums}
h2.tit{margin:0 0 14px;font-size:16px}
.rejilla{display:grid;gap:20px;grid-template-columns:1fr}
@media(min-width:640px){.rejilla{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:960px){.rejilla{grid-template-columns:repeat(3,minmax(0,1fr))}}
.ficha{border:1px solid var(--linea);background:#fff;display:flex;flex-direction:column}
.escena{background:var(--noche);min-height:152px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.rot{position:absolute;top:8px;left:10px;color:#9aa1b6;font:11px/1.2 system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase}
.cuerpo{padding:16px;display:flex;flex-direction:column;gap:9px;flex:1}
.nombre{margin:0;font-size:27px;letter-spacing:.05em}
.objeto{margin:0;color:var(--suave);font-size:15px}
.dato{margin:0;display:flex;justify-content:space-between;align-items:baseline;gap:10px;border-top:1px dotted var(--linea);padding-top:9px;font-size:15px}
.etiq{color:var(--suave);font:11px/1.2 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase}
.hora{font-size:31px;font-weight:700;font-variant-numeric:tabular-nums}
.plazas{font-weight:700}
.agotada{font:700 12px/1 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:5px 9px;border:1px solid #a49b86;background:repeating-linear-gradient(45deg,#efe8d8 0 5px,#ddd4bd 5px 10px)}
.btn{margin-top:auto;display:block;text-align:center;box-shadow:0 0 0 2px var(--acento);color:var(--papel);background:var(--acento);padding:11px 12px;text-decoration:none;font:600 14px/1.2 system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase}
.btn:hover,.btn:focus{background:#8f3516;outline:2px solid var(--tinta);outline-offset:3px}
.btn.off{box-shadow:none;background:none;color:var(--suave);border:1px dashed #b7ae99}
.sin .escena{background:#101010}
.sin .escena>div{filter:grayscale(1) contrast(.85) opacity(.75)}
footer{margin-top:30px;border-top:3px double var(--tinta);padding-top:14px;font-size:15px}
footer a{color:var(--acento);font-weight:700}
.luna{width:112px;height:112px;border-radius:50%;background:radial-gradient(circle at 30% 66%,rgba(26,25,22,.34) 0 13px,transparent 14px),radial-gradient(circle at 63% 40%,rgba(26,25,22,.3) 0 8px,transparent 9px),radial-gradient(circle at 44% 24%,rgba(26,25,22,.24) 0 5px,transparent 6px),radial-gradient(circle at 70% 72%,rgba(26,25,22,.3) 0 10px,transparent 11px),radial-gradient(circle at 35% 30%,#fffbef,#e5dbc4 55%,#b3a68a);box-shadow:inset -15px -11px 0 rgba(20,18,14,.2)}
.saturno{width:76px;height:76px;position:relative}
.saturno::before{content:"";position:absolute;inset:0;border-radius:50%;z-index:2;background:radial-gradient(circle at 34% 30%,#f9ebcb,#dbc793 58%,#a48d5c)}
.saturno::after,.anillo{position:absolute;left:50%;top:50%;width:178px;height:56px;border:5px solid #cfba88;border-radius:50%;transform:translate(-50%,-50%) rotate(-18deg)}
.saturno::after{content:"";z-index:1}
.anillo{z-index:3;clip-path:inset(50% 0 0 0)}
.gemelas{width:150px;height:64px;position:relative;background:linear-gradient(#7b8199,#7b8199) center/100% 1px no-repeat}
.gemelas::before,.gemelas::after{content:"";position:absolute;top:50%;transform:translateY(-50%);border-radius:50%;background:#fff6dd}
.gemelas::before{left:18px;width:17px;height:17px;box-shadow:0 0 0 5px rgba(255,246,221,.3),0 0 0 16px rgba(255,246,221,.12)}
.gemelas::after{right:18px;width:11px;height:11px;box-shadow:0 0 0 4px rgba(255,246,221,.26),0 0 0 13px rgba(255,246,221,.1)}
</style>
</head>
<body>
<div class="caja">
<header>
<div class="marca"></div>
<div><h1>Órbita</h1><p class="sub">Observatorio · sesiones del sábado</p></div>
</header>

<section class="elegir">
<h2>Para elegir tu sesión</h2>
<ul>
<li><b>19:30 · Luna:</b> abre la noche, 40 minutos y <b>6 plazas</b> libres.</li>
<li><b>21:00 · Saturno:</b> la más larga, 50 minutos, pero está <b>agotada</b>.</li>
<li><b>22:30 · Gemelas:</b> cierra a las 23:00, 30 minutos y <b>4 plazas</b>.</li>
<li>Sólo Luna y Gemelas admiten reserva: elige por tu horario y por las plazas que queden.</li>
</ul>
</section>

<h2 class="tit">Sesiones del sábado</h2>
<div class="rejilla">

<article class="ficha">
<div class="escena"><span class="rot">Terminador lunar</span><div class="luna"></div></div>
<div class="cuerpo">
<h3 class="nombre">Luna</h3>
<p class="objeto">Cráteres y mares en primer plano</p>
<p class="dato"><span class="etiq">Hora</span><span class="hora">19:30</span></p>
<p class="dato"><span class="etiq">Duración</span><span>40 minutos</span></p>
<p class="dato"><span class="etiq">Plazas</span><span class="plazas">6 libres</span></p>
<a class="btn" href="mailto:visitas@orbita.example?subject=Reserva%20Luna%2019%3A30">Reservar por correo</a>
</div>
</article>

<article class="ficha sin">
<div class="escena"><span class="rot">Anillos inclinados</span><div class="saturno"><span class="anillo"></span></div></div>
<div class="cuerpo">
<h3 class="nombre">Saturno</h3>
<p class="objeto">Anillos y satélites mayores</p>
<p class="dato"><span class="etiq">Hora</span><span class="hora">21:00</span></p>
<p class="dato"><span class="etiq">Duración</span><span>50 minutos</span></p>
<p class="dato"><span class="etiq">Plazas</span><span class="agotada">Agotada</span></p>
<span class="btn off">Sin plazas libres</span>
</div>
</article>

<article class="ficha">
<div class="escena"><span class="rot">Doble estrella</span><div class="gemelas"></div></div>
<div class="cuerpo">
<h3 class="nombre">Gemelas</h3>
<p class="objeto">Estrella doble resuelte al ocular</p>
<p class="dato"><span class="etiq">Hora</span><span class="hora">22:30</span></p>
<p class="dato"><span class="etiq">Duración</span><span>30 minutos</span></p>
<p class="dato"><span class="etiq">Plazas</span><span class="plazas">4 libres</span></p>
<a class="btn" href="mailto:visitas@orbita.example?subject=Reserva%20Gemelas%2022%3A30">Reservar por correo</a>
</div>
</article>

</div>
<footer>Reserva por correo a <a href="mailto:visitas@orbita.example?subject=Reserva%20en%20%C3%93rbita">visitas@orbita.example</a> indicando sesión, hora y número de plazas.</footer>
</div>
</body>
</html>
```