// content/pictures/pictures.js — dibujos para "Colorear por código" (ejercicios 07 y 14).
// Cada dibujo tiene solo ZONAS (con id), nunca códigos: los códigos se asignan al jugar,
// según las letras o sílabas de la misión. viewBox 800 x 600.
// Formas: R(id, x, y, ancho, alto) rectángulo · C(id, cx, cy, radio) círculo ·
//         P(id, "x,y x,y ...", etiquetaX, etiquetaY) polígono · D(id, "path", etiquetaX, etiquetaY)
//         S(id, cx, cy, radio) estrella.
// Las zonas se dibujan en orden: las últimas quedan encima. La etiqueta (lx, ly) es donde
// se escribe el código: debe quedar en una parte visible de la zona.
// "decor": detalles que no se colorean (líneas, ojos), dibujados encima.
window.App = window.App || {};

(function () {
  function R(id, x, y, w, h, lx, ly) {
    return { id: id, d: "M" + x + "," + y + "h" + w + "v" + h + "h" + -w + "z", lx: lx != null ? lx : x + w / 2, ly: ly != null ? ly : y + h / 2 };
  }
  function C(id, cx, cy, r, lx, ly) {
    return { id: id, d: "M" + (cx - r) + "," + cy + "a" + r + "," + r + " 0 1,0 " + 2 * r + ",0a" + r + "," + r + " 0 1,0 " + -2 * r + ",0z", lx: lx != null ? lx : cx, ly: ly != null ? ly : cy };
  }
  function P(id, pts, lx, ly) { return { id: id, d: "M" + pts.trim().split(/\s+/).join("L") + "z", lx: lx, ly: ly }; }
  function D(id, d, lx, ly) { return { id: id, d: d, lx: lx, ly: ly }; }
  function S(id, cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.5 : r;
      pts.push(Math.round(cx + Math.cos(a) * rr) + "," + Math.round(cy + Math.sin(a) * rr));
    }
    return P(id, pts.join(" "), cx, cy + r * 0.12);
  }
  const SKY = function (lx, ly) { return R("fondo", 0, 0, 800, 600, lx || 90, ly || 70); };

  App.PICTURES = {
    pic_torre: { name: "Torre del castillo", regions: [
      SKY(), R("nube", 560, 60, 190, 90), P("colina", "0,530 0,420 220,470 320,530", 90, 490),
      R("suelo", 0, 530, 800, 70, 640, 565), R("torre", 300, 200, 200, 330, 400, 365), P("techo", "280,200 400,40 520,200", 400, 150),
      R("ventana", 345, 225, 110, 95), R("puerta", 335, 400, 130, 130)],
      decor: '<path d="M400,400v130" stroke-width="4"/>' },

    pic_buho: { name: "Búho", regions: [
      SKY(), C("luna", 650, 110, 70), R("rama", 40, 470, 720, 80, 130, 510),
      P("cuerpo", "220,170 260,90 300,150 500,150 540,90 580,170 580,480 220,480", 272, 410),
      R("panza", 330, 320, 160, 140, 410, 390), C("ojo1", 340, 235, 58), C("ojo2", 460, 235, 58)],
      decor: '<rect x="330" y="225" width="20" height="20" fill="#141820"/><rect x="450" y="225" width="20" height="20" fill="#141820"/><polygon points="385,290 415,290 400,312" fill="#d2ad62"/>' },

    pic_pocion: { name: "Botella de poción", regions: [
      SKY(650, 80), R("mesa", 0, 490, 800, 110, 120, 545), C("botella", 400, 330, 150, 400, 255),
      D("liquido", "M250,330 A150,150 0 0,0 550,330 Z", 400, 410), R("cuello", 345, 110, 110, 90, 400, 150),
      R("tapon", 335, 40, 130, 70), S("estrella", 130, 160, 95)] },

    pic_bosque: { name: "Bosque de noche", regions: [
      SKY(), C("luna", 660, 100, 62), S("estrella", 300, 90, 80), R("suelo", 0, 450, 800, 150, 400, 540),
      P("arbol1", "50,460 180,120 310,460", 180, 380), P("arbol2", "290,470 430,110 570,470", 430, 390),
      P("arbol3", "540,460 660,180 780,460", 660, 390)],
      decor: '<rect x="165" y="460" width="30" height="40" fill="#6b5a45"/><rect x="415" y="470" width="30" height="40" fill="#6b5a45"/><rect x="645" y="460" width="30" height="40" fill="#6b5a45"/>' },

    pic_montana: { name: "Montañas", regions: [
      SKY(700, 60), C("sol", 140, 120, 64), R("nube", 300, 30, 190, 85),
      P("montana1", "0,480 250,160 500,480", 250, 390), P("montana2", "300,480 560,110 800,480", 600, 370),
      R("lago", 0, 480, 800, 120, 400, 540)] },

    pic_escoba: { name: "Escoba voladora", regions: [
      SKY(720, 50), C("luna", 420, 90, 58), R("nube1", 50, 60, 200, 90), R("nube2", 530, 430, 220, 90),
      S("estrella", 240, 480, 85), P("palo", "100,360 545,170 575,235 130,425", 330, 300),
      P("cerdas", "545,170 760,100 785,340 575,235", 685, 225)] },

    pic_criatura: { name: "Criatura alada", regions: [
      SKY(), R("suelo", 0, 500, 800, 100, 110, 550), P("cola", "230,360 50,280 70,430 230,450", 120, 380),
      R("cuerpo", 220, 260, 300, 220, 300, 300), P("ala", "270,270 380,70 470,270", 380, 215),
      R("panza", 260, 370, 210, 90, 365, 415), R("cabeza", 470, 140, 210, 160, 580, 250)],
      decor: '<rect x="620" y="180" width="22" height="22" fill="#141820"/><polygon points="500,140 520,90 545,140" fill="#ebe7dc"/>' },

    pic_sombrero: { name: "Sombrero de mago", regions: [
      SKY(), C("luna", 660, 110, 62), R("suelo", 0, 510, 800, 90, 120, 555),
      P("cono", "230,440 400,50 570,440", 360, 300), R("banda", 240, 370, 320, 70, 400, 405),
      S("estrella", 440, 230, 70), R("ala", 140, 430, 520, 80, 400, 470)] },

    pic_libro: { name: "Libro mágico", regions: [
      SKY(), R("mesa", 0, 470, 800, 130, 400, 545), P("pagina1", "130,210 400,250 400,470 130,430", 265, 340),
      P("pagina2", "400,250 670,210 670,430 400,470", 535, 340), S("estrella", 400, 120, 85),
      R("vela", 20, 260, 95, 210, 67, 370), P("llama", "67,130 112,200 67,245 22,200", 67, 198)] },

    pic_lago: { name: "Lago con luna", regions: [
      SKY(), C("luna", 400, 130, 82), S("estrella", 660, 90, 70), P("montana", "440,390 640,170 800,390", 650, 320),
      P("colina", "0,390 170,220 350,390", 170, 330), R("lago", 0, 380, 800, 220, 130, 520),
      R("reflejo", 320, 420, 160, 95)] },

    pic_vela: { name: "Vela", regions: [
      SKY(), R("ventana", 560, 70, 190, 190), R("mesa", 0, 500, 800, 100, 120, 550),
      R("plato", 220, 440, 360, 70, 400, 475), R("vela", 320, 170, 160, 275, 400, 320),
      P("llama", "400,35 465,115 400,170 335,115", 400, 112)],
      decor: '<path d="M655,70v190M560,165h190" stroke-width="5"/>' },

    pic_bola: { name: "Bola de cristal", regions: [
      SKY(400, 40), S("estrella1", 120, 120, 80), S("estrella2", 680, 140, 80), R("mesa", 0, 500, 800, 100, 120, 550),
      P("base", "250,420 550,420 600,510 200,510", 400, 468), C("bola", 400, 250, 175, 440, 330),
      C("brillo", 330, 185, 55)] },

    pic_caldero: { name: "Caldero", regions: [
      SKY(), C("burbuja1", 320, 140, 55), C("burbuja2", 480, 100, 60), R("suelo", 0, 510, 800, 90, 120, 555),
      D("caldero", "M230,260 H570 V330 A170,170 0 0,1 230,330 Z", 400, 370), R("borde", 205, 215, 390, 70, 400, 250),
      P("fuego", "250,530 300,430 350,490 400,420 450,490 500,430 550,530", 400, 500)] },

    pic_varita: { name: "Varita y estrellas", regions: [
      SKY(380, 60), C("luna", 120, 460, 65), S("estrella1", 640, 140, 95), S("estrella2", 210, 150, 80),
      S("estrella3", 520, 470, 75), P("varita", "160,520 540,170 600,230 220,580", 370, 380)] },

    pic_farol: { name: "Farol", regions: [
      SKY(), C("luna", 660, 110, 62), R("suelo", 0, 520, 800, 80, 140, 560),
      P("arbusto", "500,525 545,430 650,405 760,445 800,525", 660, 475), R("poste", 355, 300, 90, 225, 400, 440),
      R("farol", 285, 110, 230, 200, 400, 215), P("techo", "265,112 400,25 535,112", 400, 82)] },

    pic_casa: { name: "Casa hongo", regions: [
      SKY(), C("sol", 680, 100, 64), R("suelo", 0, 490, 800, 110, 120, 545),
      R("tallo", 285, 280, 230, 215, 400, 330), D("sombrero", "M170,300 Q400,0 630,300 Z", 400, 210),
      R("puerta", 345, 385, 110, 110)] },

    pic_puente: { name: "Puente", regions: [
      SKY(450, 60), C("sol", 650, 110, 58), R("nube", 110, 70, 210, 85), R("agua", 0, 420, 800, 180, 400, 540),
      R("pilar1", 120, 340, 110, 150), R("pilar2", 570, 340, 110, 150), R("puente", 40, 270, 720, 80, 400, 310)] },

    pic_barca: { name: "Barca", regions: [
      SKY(650, 60), C("sol", 140, 110, 62), R("mar", 0, 400, 800, 200, 120, 540),
      P("vela1", "410,80 410,365 630,365", 480, 300), P("vela2", "390,120 390,365 210,365", 320, 320),
      P("casco", "170,370 630,370 570,470 230,470", 400, 420)],
      decor: '<path d="M400,70v300" stroke-width="8"/>' },

    pic_arbol: { name: "Árbol", regions: [
      SKY(), C("sol", 710, 90, 58), R("suelo", 0, 480, 800, 120, 120, 540),
      R("tronco", 340, 300, 120, 200, 400, 440), C("copa", 400, 220, 185, 400, 150),
      C("fruta1", 300, 270, 48), C("fruta2", 510, 300, 48)] },

    pic_escudo: { name: "Escudo", regions: [
      SKY(), P("cuartel1", "160,110 400,40 400,300 160,300", 280, 195), P("cuartel2", "400,40 640,110 640,300 400,300", 520, 195),
      D("cuartel3", "M160,300 H400 V570 C280,520 160,440 160,300 Z", 300, 410), D("cuartel4", "M400,300 H640 C640,440 520,520 400,570 Z", 500, 410),
      C("centro", 400, 300, 75)] },

    pic_llave: { name: "Llave antigua", regions: [
      SKY(), C("cabeza", 230, 300, 145, 230, 210), C("agujero", 230, 320, 55),
      R("cuerpo", 365, 255, 380, 90, 560, 300), R("diente1", 600, 345, 90, 110), R("diente2", 470, 345, 90, 90)] },

    pic_gato: { name: "Gato mago", regions: [
      SKY(), C("luna", 660, 110, 62), R("suelo", 0, 500, 800, 100, 120, 550),
      P("cola", "530,470 690,430 720,290 650,290 640,390 530,410", 690, 360), R("cuerpo", 260, 280, 280, 230, 400, 430),
      R("cabeza", 290, 140, 220, 170, 400, 255), P("sombrero", "300,150 400,0 500,150", 400, 110)],
      decor: '<rect x="345" y="190" width="22" height="26" fill="#141820"/><rect x="433" y="190" width="22" height="26" fill="#141820"/>' },

    pic_cofre: { name: "Cofre del tesoro", regions: [
      SKY(), S("gema", 110, 420, 80), C("moneda", 700, 440, 60), R("suelo", 0, 500, 800, 100, 400, 555),
      R("caja", 180, 280, 440, 220, 280, 410), D("tapa", "M180,280 V220 Q400,80 620,220 V280 Z", 400, 205),
      R("cerradura", 350, 250, 100, 115)] },

    pic_castillo: { name: "Castillo", regions: [
      SKY(400, 80), R("suelo", 0, 500, 800, 100, 90, 550), R("muro", 160, 280, 480, 220, 400, 320),
      R("torre1", 100, 160, 140, 340, 170, 260), R("torre2", 560, 160, 140, 340, 630, 260),
      R("puerta", 340, 360, 120, 140), P("techo1", "90,160 170,30 250,160", 170, 122), P("techo2", "550,160 630,30 710,160", 630, 122)] },

    pic_estrellas: { name: "Cielo estrellado", regions: [
      SKY(640, 70), C("luna", 150, 140, 82), S("estrella1", 430, 150, 95), S("estrella2", 660, 300, 90),
      S("estrella3", 300, 360, 85), P("colina", "0,600 0,480 300,440 550,500 800,450 800,600", 160, 545)] },
  };
})();
