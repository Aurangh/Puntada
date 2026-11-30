/* ---------- Diccionario ---------- */
const DICT = [
 {id:'jersey',tech:'knit',name:'Punto jersey',al:['punto media','punto liso'],en:'Stockinette',mult:'Cualquier número de puntos',rev:false,tags:{fam:'tex',arr:'smooth'},desc:'Tela lisa de V por el derecho y nudos por el revés. Se enrolla en los bordes.',pat:'CO 16 sts.\nRow 1 (RS): k to end.\nRow 2 (WS): p to end.'},
 {id:'bobo',tech:'knit',name:'Punto bobo',al:['punto Santa Clara'],en:'Garter stitch',mult:'Cualquier número de puntos',rev:true,tags:{fam:'tex',arr:'rows'},desc:'Todas las vueltas al derecho. Crestas horizontales, igual por ambos lados y no se enrolla.',pat:'CO 16 sts.\nRow 1: k to end.\nRow 2: k to end.'},
 {id:'el11',tech:'knit',name:'Elástico 1×1',al:['resorte 1×1','canalé 1×1'],en:'1x1 rib',mult:'Múltiplo de 2',rev:true,tags:{fam:'tex',arr:'columns'},desc:'Columnas alternas de derecho y revés. Muy elástico; ideal para puños y cuellos.',pat:'CO 16 sts.\nRow 1 (RS): *k1, p1; rep from * to end.\nRow 2 (WS): *k1, p1; rep from * to end.'},
 {id:'el22',tech:'knit',name:'Elástico 2×2',al:['resorte 2×2','canalé 2×2'],en:'2x2 rib',mult:'Múltiplo de 4 + 2',rev:true,tags:{fam:'tex',arr:'columns'},desc:'Columnas de dos derechos y dos reveses. Elástico y con más relieve que el 1×1.',pat:'CO 18 sts.\nRow 1 (RS): k2, *p2, k2; rep from * to end.\nRow 2 (WS): p2, *k2, p2; rep from * to end.'},
 {id:'arroz',tech:'knit',name:'Punto arroz',al:['arroz simple'],en:'Seed stitch',mult:'Múltiplo de 2',rev:true,tags:{fam:'tex',arr:'alt'},desc:'Derecho y revés alternados en cada punto y cada vuelta. Textura granulada que no se enrolla.',pat:'CO 16 sts.\nRow 1 (RS): *k1, p1; rep from * to end.\nRow 2 (WS): *p1, k1; rep from * to end.'},
 {id:'arrozd',tech:'knit',name:'Punto arroz doble',al:['punto musgo'],en:'Moss stitch',mult:'Múltiplo de 2',rev:true,tags:{fam:'tex',arr:'alt'},desc:'Como el arroz, pero el dibujo cambia cada dos vueltas.',pat:'CO 16 sts.\nRow 1 (RS): *k1, p1; rep from * to end.\nRow 2 (WS): *k1, p1; rep from * to end.\nRow 3: *p1, k1; rep from * to end.\nRow 4: *p1, k1; rep from * to end.'},
 {id:'cesta',tech:'knit',name:'Punto cesta',al:['punto canasta'],en:'Basketweave',mult:'Múltiplo de 8',rev:true,tags:{fam:'tex',arr:'blocks'},desc:'Bloques alternos de jersey y revés que imitan un tejido de cestería.',pat:'CO 16 sts.\nRows 1-4: *k4, p4; rep from * to end.\nRows 5-8: *p4, k4; rep from * to end.'},
 {id:'calado',tech:'knit',name:'Calado simple',al:['vuelta de ojales'],en:'Eyelet row',mult:'Múltiplo de 2 + 2',rev:false,tags:{fam:'lace'},desc:'Una vuelta de lazadas y disminuciones forma una línea de agujeros. Sirve para pasar cintas.',pat:'CO 16 sts.\nRow 1 (RS): k to end.\nRow 2 (WS): p to end.\nRow 3: k1, *yo, k2tog; rep from * to last st, k1. (16 sts)\nRow 4: p to end.'},
 {id:'revers',tech:'knit',name:'Jersey revés',al:['punto revés','revés del jersey'],en:'Reverse stockinette',mult:'Cualquier número de puntos',rev:false,tags:{fam:'tex',arr:'bumps'},desc:'El revés del punto jersey usado como cara principal: solo nudos, sin V. Fondo clásico para ochos.',pat:'CO 16 sts.\nRow 1 (RS): p to end.\nRow 2 (WS): k to end.'},
 {id:'el31',tech:'knit',name:'Elástico 3×1',al:['resorte 3×1','canalé 3×1'],en:'3x1 rib',mult:'Múltiplo de 4 + 3',rev:false,tags:{fam:'tex',arr:'columns'},desc:'Columnas anchas de jersey separadas por un punto revés. Menos elástico que el 1×1, pero más plano.',pat:'CO 19 sts.\nRow 1 (RS): *k3, p1; rep from * to last 3 sts, k3.\nRow 2 (WS): *p3, k1; rep from * to last 3 sts, p3.'},
 {id:'retorcido',tech:'knit',name:'Elástico retorcido 1×1',al:['resorte retorcido'],en:'Twisted 1x1 rib',mult:'Múltiplo de 2',rev:false,tags:{fam:'tex',arr:'columns'},desc:'Como el elástico 1×1, pero los derechos se tejen por la hebra de atrás: columnas más nítidas y firmes.',pat:'CO 16 sts.\nRow 1 (RS): *k1tbl, p1; rep from * to end.\nRow 2 (WS): *k1, p1tbl; rep from * to end.'},
 {id:'damero',tech:'knit',name:'Punto damero',al:['punto ajedrez'],en:'Checkerboard (2x2)',mult:'Múltiplo de 4',rev:true,tags:{fam:'tex',arr:'blocks'},desc:'Cuadros pequeños de 2×2 alternando derecho y revés, como un tablero de ajedrez.',pat:'CO 16 sts.\nRows 1-2: *k2, p2; rep from * to end.\nRows 3-4: *p2, k2; rep from * to end.'},
 {id:'franjas',tech:'knit',name:'Franjas de jersey y revés',al:['acanalado horizontal'],en:'Welt stitch',mult:'Cualquier número de puntos',rev:false,tags:{fam:'tex',arr:'rows'},desc:'Dos vueltas de jersey y dos de revés forman franjas horizontales en relieve.',pat:'CO 16 sts.\nRow 1 (RS): k to end.\nRow 2 (WS): p to end.\nRow 3: p to end.\nRow 4: k to end.'},
 {id:'diagonal',tech:'knit',name:'Elástico diagonal',al:['canalé diagonal'],en:'Diagonal rib',mult:'Múltiplo de 4',rev:false,tags:{fam:'tex',arr:'diag'},desc:'El elástico 2×2 se desplaza un punto en cada vuelta y dibuja líneas diagonales.',pat:'CO 16 sts.\nRow 1 (RS): *k2, p2; rep from * to end.\nRow 2 (WS): k1, *p2, k2; rep from * to last 3 sts, p2, k1.\nRow 3: *p2, k2; rep from * to end.\nRow 4: p1, *k2, p2; rep from * to last 3 sts, k2, p1.'},
 {id:'ola',tech:'knit',name:'Punto ola',al:['abanicos calados'],en:'Old shale (feather and fan)',mult:'Múltiplo de 18',rev:false,tags:{fam:'lace'},desc:'Grupos de lazadas y disminuciones hacen que el borde ondule. Clásico de chales y mantas.',pat:'CO 18 sts.\nRow 1 (RS): k to end.\nRow 2 (WS): p to end.\nRow 3: *[k2tog] 3 times, [yo, k1] 6 times, [k2tog] 3 times; rep from * to end. (18 sts)\nRow 4: k to end.'},
 {id:'lino',tech:'knit',name:'Punto lino',al:['punto tela'],en:'Linen stitch',mult:'Múltiplo de 2',rev:false,tags:{fam:'slip'},desc:'Puntos deslizados con la hebra delante forman una superficie tupida que parece tela tejida. No se enrolla.',pat:'CO 16 sts.\nRow 1 (RS): *k1, sl1 wyif; rep from * to end.\nRow 2 (WS): *p1, sl1 wyib; rep from * to end.'},
 {id:'sc',tech:'cro',name:'Punto bajo',al:['medio punto'],en:'Single crochet (US) · dc (UK)',mult:'Cadenetas = puntos + 1',rev:true,tags:{fam:'smooth',h:'bajo'},desc:'El punto más compacto. Tela firme y tupida, base de casi todo el crochet.',pat:'Ch 16.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (15)\nRows 2-6: ch 1 (does not count as st), sc in each st across, turn. (15)'},
 {id:'hdc',tech:'cro',name:'Punto medio alto',al:[],en:'Half double crochet (US) · htr (UK)',mult:'Cadenetas = puntos + 2',rev:true,tags:{fam:'smooth',h:'medio'},desc:'Altura intermedia entre el bajo y el alto. Avanza rápido y queda cálido.',pat:'Ch 17.\nRow 1: hdc in 3rd ch from hook and in each ch across, turn. (15)\nRows 2-6: ch 2 (does not count as st), hdc in each st across, turn. (15)'},
 {id:'dc',tech:'cro',name:'Punto alto',al:['vareta'],en:'Double crochet (US) · tr (UK)',mult:'Cadenetas = puntos + 3',rev:true,tags:{fam:'smooth',h:'alto'},desc:'Punto alto y abierto; la tela es más flexible y se teje rápido.',pat:'Ch 17.\nRow 1: dc in 4th ch from hook and in each ch across, turn. (14)\nRows 2-5: ch 3 (counts as dc), dc in next st and in each st across, turn. (14)'},
 {id:'blo',tech:'cro',name:'Punto bajo por la hebra trasera',al:['acanalado de crochet'],en:'Single crochet in back loop only',mult:'Cadenetas = puntos + 1',rev:false,tags:{fam:'lines'},desc:'Al tomar solo la hebra trasera aparecen líneas horizontales en relieve, parecidas al elástico de dos agujas.',pat:'Ch 16.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (15)\nRows 2-6: ch 1 (does not count as st), sc blo in each st across, turn. (15)'},
 {id:'grano',tech:'cro',name:'Punto grano',al:['punto bajo y alto alternado'],en:'Griddle stitch',mult:'Cadenetas pares + 1',rev:true,tags:{fam:'smooth',h:'mix'},desc:'Puntos bajos y altos alternados; cada bajo cae sobre un alto. Textura granulada y tupida.',pat:'Ch 17.\nRow 1: sc in 2nd ch from hook, *dc in next ch, sc in next ch; rep from * to last ch, dc in last ch, turn. (16)\nRows 2-6: ch 1 (does not count as st), *sc in next st, dc in next st; rep from * across, turn. (16)'},
 {id:'conchas',tech:'cro',name:'Conchas',al:['abanicos'],en:'Shell stitch',mult:'Cadenetas: múltiplo de 6 + 2',rev:true,tags:{fam:'fans'},desc:'Grupos de 5 puntos altos en un mismo punto forman abanicos que se alternan entre hileras.',pat:'Ch 20.\nRow 1: sc in 2nd ch from hook, *sk next 2 ch, 5 dc in next ch, sk next 2 ch, sc in next ch; rep from * across, turn. (19)\nRow 2: ch 3 (counts as dc), 2 dc in first st, *sk next 2 dc, sc in next dc, sk next 2 dc, 5 dc in next sc; rep from * to last 6 sts, sk next 2 dc, sc in next dc, sk next 2 dc, 3 dc in last sc, turn. (19)\nRow 3: ch 1 (does not count as st), sc in first st, *sk next 2 dc, 5 dc in next sc, sk next 2 dc, sc in next dc; rep from * across, working last sc in top of turning ch, turn. (19)\nRows 4-5: rep rows 2-3.'},
 {id:'pina',tech:'cro',name:'Punto piña',al:['puff'],en:'Puff stitch',mult:'Cadenetas pares',rev:false,tags:{fam:'bumps'},desc:'Varias lazadas sacadas en el mismo punto forman bolitas suaves sobre un fondo de punto bajo.',pat:'Ch 16.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (15)\nRow 2: ch 1 (does not count as st), sc in first st, *puff in next st, sc in next st; rep from * across, turn. (15)\nRow 3: ch 1 (does not count as st), sc in each st across, turn. (15)\nRows 4-7: rep rows 2-3.'},
 {id:'puntoV',tech:'cro',name:'Punto V',al:['punto uve'],en:'V-stitch',mult:'Cadenetas: múltiplo de 3 + 1',rev:true,tags:{fam:'mesh'},desc:'Pares de puntos altos separados por una cadeneta, en forma de V. Tela ligera y calada.',pat:'Ch 16.\nRow 1: dc in 4th ch from hook, *sk next 2 ch, (dc, ch 1, dc) in next ch; rep from * to last 3 ch, sk next 2 ch, dc in last ch, turn. (11)\nRows 2-6: ch 3 (counts as dc), *sk next st, (dc, ch 1, dc) in next ch-1 sp, sk next st; rep from * to last st, dc in last st, turn. (11)'},
 {id:'malla',tech:'cro',name:'Malla',al:['punto red','filet'],en:'Filet mesh',mult:'Cadenetas pares',rev:true,tags:{fam:'mesh'},desc:'Cuadritos de un punto alto y una cadeneta. Es la base del crochet filet, donde se rellenan cuadros para dibujar.',pat:'Ch 16.\nRow 1: dc in 6th ch from hook, *ch 1, sk next ch, dc in next ch; rep from * across, turn. (11)\nRows 2-6: ch 3 (counts as dc), *ch 1, sk next ch-1 sp, dc in next dc; rep from * across, turn. (11)'},
 {id:'relieve',tech:'cro',name:'Elástico en relieve',al:['relieve por delante y por detrás'],en:'Post stitch rib (fpdc/bpdc)',mult:'Cadenetas: número impar',rev:false,tags:{fam:'relief'},desc:'Puntos altos tomados por delante y por detrás del poste alternados: columnas elásticas parecidas al resorte de dos agujas.',pat:'Ch 17.\nRow 1: dc in 4th ch from hook and in each ch across, turn. (14)\nRows 2-6: ch 2 (counts as dc), *fpdc around next st, bpdc around next st; rep from * to last st, dc in top of turning ch, turn. (14)'},
 {id:'bodoque',tech:'cro',name:'Punto bodoque',al:['punto bolita'],en:'Bobble stitch',mult:'Cadenetas: múltiplo de 4 + 2',rev:false,tags:{fam:'bumps'},desc:'Bolitas firmes y bien marcadas sobre fondo de punto bajo. Se tejen por el revés para que salgan hacia el derecho.',pat:'Ch 18.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (17)\nRow 2 (WS): ch 1 (does not count as st), sc in first st, *bobble in next st, sc in next 3 sts; rep from * across, turn. (17)\nRow 3: ch 1 (does not count as st), sc in each st across, turn. (17)\nRows 4-7: rep rows 2-3.'},
 {id:'cadeneta',tech:'cro',name:'Cadeneta (base)',al:['cadena','cadeneta base'],en:'Chain (ch)',mult:'Cualquier número',rev:true,tags:{fam:'base'},desc:'La cadena de lazadas con la que empieza casi todo. Aquí, una base de 16 cadenetas con una hilera de punto bajo encima.',pat:'Ch 16.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (15)'},
 {id:'tr',tech:'cro',name:'Punto alto doble',al:['vareta doble'],en:'Treble crochet (US) · dtr (UK)',mult:'Cadenetas = puntos + 4',rev:true,tags:{fam:'smooth',h:'muyalto'},desc:'Más alto que el punto alto: dos lazadas antes de empezar. Tela suelta y calada que se teje muy rápido.',pat:'Ch 18.\nRow 1: tr in 5th ch from hook and in each ch across, turn. (14)\nRows 2-5: ch 4 (counts as tr), tr in next st and in each st across, turn. (14)'},
 {id:'slst',tech:'cro',name:'Punto deslizado',al:['punto raso','punto enano'],en:'Slip stitch (sl st)',mult:'Cadenetas = puntos + 1',rev:false,tags:{fam:'smooth',h:'bajo'},desc:'El punto más bajo de todos. Se usa sobre todo para unir rondas y hacer bordes; como tela queda muy densa y poco elástica.',pat:'Ch 16.\nRow 1: sl st in 2nd ch from hook and in each ch across, turn. (15)\nRows 2-8: ch 1 (does not count as st), sl st in each st across, turn. (15)'},
 {id:'hdcblo',tech:'cro',name:'Medio alto por la hebra trasera',al:['medio alto BLO'],en:'Half double crochet back loop only',mult:'Cadenetas = puntos + 2',rev:false,tags:{fam:'lines'},desc:'Al tomar solo la hebra trasera, el medio alto deja una línea horizontal en relieve en cada hilera. Textura de canalé.',pat:'Ch 17.\nRow 1: hdc in 3rd ch from hook and in each ch across, turn. (15)\nRows 2-6: ch 2 (does not count as st), hdc blo in each st across, turn. (15)'},
 {id:'dcblo',tech:'cro',name:'Punto alto por la hebra trasera',al:['alto BLO'],en:'Double crochet back loop only',mult:'Cadenetas = puntos + 3',rev:false,tags:{fam:'lines'},desc:'Punto alto tomando solo la hebra trasera: líneas horizontales marcadas separadas por hileras altas.',pat:'Ch 17.\nRow 1: dc in 4th ch from hook and in each ch across, turn. (14)\nRows 2-5: ch 3 (counts as dc), dc blo in next st and in each st across, turn. (14)'},
 {id:'grannyrows',tech:'cro',name:'Punto granny en hileras',al:['granny plano','punto abuela'],en:'Granny stitch (rows)',mult:'Cadenetas: múltiplo de 3 + 1',rev:true,tags:{fam:'mesh'},desc:'Los grupos de 3 puntos altos del granny square, tejidos en hileras rectas. Cada grupo cae en el hueco entre los dos de abajo.',pat:'Ch 16.\nRow 1: 3 dc in 4th ch from hook, *ch 1, sk next 2 ch, 3 dc in next ch; rep from * across, turn. (19)\nRow 2: ch 3 (counts as dc), sk next 2 dc, *3 dc in next ch-1 sp, ch 1, sk next 3 dc; rep from * to last 4 sts, 3 dc in next ch-1 sp, sk next 2 dc, dc in last st, turn. (17)\nRow 3: ch 3 (counts as dc), 2 dc in first st, *ch 1, sk next 3 dc, 3 dc in next ch-1 sp; rep from * to last 4 sts, ch 1, sk next 3 dc, 3 dc in last st, turn. (19)\nRows 4-7: rep rows 2-3.'},
 {id:'bpicot',tech:'cro',name:'Puntilla de piquitos',al:['picot','piquitos'],en:'Picot edging',mult:'Múltiplo de 3 + 2',rev:false,tags:{fam:'edge',edge:'picot'},desc:'Pequeñas bolitas de 3 cadenetas sobre una hilera de punto bajo. El borde más sencillo y delicado.',pat:'Ch 21.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (20)\nRow 2: ch 1 (does not count as st), *sc in next 3 sts, picot; rep from * to last 2 sts, sc in next 2 sts. (20)'},
 {id:'bpicot2',tech:'cro',name:'Puntilla de piquito doble',al:['picot doble'],en:'Double picot edging',mult:'Múltiplo de 3 + 2',rev:false,tags:{fam:'edge',edge:'picot'},desc:'Dos piquitos seguidos en el mismo lugar forman una puntita más vistosa.',pat:'Ch 21.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (20)\nRow 2: ch 1 (does not count as st), *sc in next 3 sts, [picot] twice; rep from * to last 2 sts, sc in next 2 sts. (20)'},
 {id:'bconchas',tech:'cro',name:'Puntilla de conchas',al:['borde de conchas','festón'],en:'Shell edging',mult:'Múltiplo de 6 + 1',rev:false,tags:{fam:'edge',edge:'shell'},desc:'Conchas de 5 puntos altos separadas por puntos bajos: el borde clásico para mantas y cuellos.',pat:'Ch 20.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (19)\nRow 2: ch 1 (does not count as st), sc in first st, *sk next 2 sts, 5 dc in next st, sk next 2 sts, sc in next st; rep from * across. (19)'},
 {id:'bondas',tech:'cro',name:'Puntilla de ondas',al:['ondas','ripple'],en:'Ripple edging',mult:'Múltiplo de 6 + 1',rev:false,tags:{fam:'edge',edge:'wave'},desc:'Puntos de alturas crecientes y decrecientes (bajo, medio alto, alto, alto doble) dibujan una ola suave.',pat:'Ch 20.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (19)\nRow 2: ch 1 (does not count as st), sc in first st, *hdc in next st, dc in next st, 2 tr in next st, dc in next st, hdc in next st, sc in next st; rep from * across. (22)'},
 {id:'babanico',tech:'cro',name:'Puntilla de abanicos calados',al:['abanicos','fan'],en:'Fan edging',mult:'Múltiplo de 8 + 1',rev:false,tags:{fam:'edge',edge:'shell'},desc:'Abanicos amplios de puntos altos separados por cadenetas: un borde calado y ligero.',pat:'Ch 18.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (17)\nRow 2: ch 1 (does not count as st), sc in first st, *sk next 3 sts, (dc, ch 1, dc, ch 1, dc, ch 1, dc, ch 1, dc) in next st, sk next 3 sts, sc in next st; rep from * across. (21)'},
 {id:'bracimos',tech:'cro',name:'Puntilla de racimos',al:['coronas','hojitas','cluster'],en:'Cluster edging',mult:'Múltiplo de 6 + 1',rev:false,tags:{fam:'edge',edge:'cluster'},desc:'Tres racimos de puntos altos en un mismo punto forman coronas u hojitas en relieve.',pat:'Ch 20.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (19)\nRow 2: ch 1 (does not count as st), sc in first st, *sk next 2 sts, (cluster, ch 2, cluster, ch 2, cluster) in next st, sk next 2 sts, sc in next st; rep from * across. (19)'},
 {id:'bpuntas',tech:'cro',name:'Puntilla de puntas con piquito',al:['triángulos','picos'],en:'Pointed picot edging',mult:'Múltiplo de 4 + 1',rev:false,tags:{fam:'edge',edge:'arch'},desc:'Arcos de cadenetas con un piquito en la punta forman triángulos calados.',pat:'Ch 18.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (17)\nRow 2: ch 1 (does not count as st), sc in first st, *ch 3, picot, ch 3, sk next 3 sts, sc in next st; rep from * across. (13)'},
 {id:'barcos',tech:'cro',name:'Puntilla de arcos',al:['arcos de cadenetas','ondas caladas'],en:'Chain loop edging',mult:'Múltiplo de 4 + 1',rev:false,tags:{fam:'edge',edge:'arch'},desc:'Arcos de 5 cadenetas sujetos con puntos bajos. Ligero y rápido; base de muchos bordes más elaborados.',pat:'Ch 18.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (17)\nRow 2: ch 1 (does not count as st), sc in first st, *ch 5, sk next 3 sts, sc in next st; rep from * across. (9)'},
 {id:'bpinas',tech:'cro',name:'Puntilla de piñas',al:['borde de piñas'],en:'Puff stitch edging',mult:'Múltiplo de 6 + 1',rev:false,tags:{fam:'edge',edge:'cluster'},desc:'Puntos piña unidos por cadenetas: bolitas suaves colgando del borde.',pat:'Ch 20.\nRow 1: sc in 2nd ch from hook and in each ch across, turn. (19)\nRow 2: ch 1 (does not count as st), sc in first st, *ch 3, sk next 2 sts, puff in next st, ch 3, sk next 2 sts, sc in next st; rep from * across. (13)'},
 {id:'granny',tech:'cro',name:'Granny square',al:['cuadro de abuela','cuadrado de la abuela'],en:'Granny square',mult:'4 grupos en el anillo; +1 grupo por lado en cada ronda',rev:true,tags:{fam:'round',shape:'square'},desc:'Grupos de 3 puntos altos separados por cadenetas, en rondas que crecen desde el centro. Las esquinas llevan 2 cadenetas. Muy usado para mantas, chalecos y tops por cuadros.',pat:'Rnd 1: *3 dc in mr, ch 2; rep from * 3 more times, join. (16)\nRnd 2: *sk next 3 dc, (3 dc, ch 2, 3 dc) in next ch-sp, ch 1; rep from * 3 more times, join. (32)\nRnd 3: *sk next 3 dc, (3 dc, ch 2, 3 dc) in next ch-sp, ch 1, sk next 3 dc, 3 dc in next ch-sp, ch 1; rep from * 3 more times, join. (48)\nRnd 4: *sk next 3 dc, (3 dc, ch 2, 3 dc) in next ch-sp, ch 1, [sk next 3 dc, 3 dc in next ch-sp, ch 1] twice; rep from * 3 more times, join. (64)'},
 {id:'circulo',tech:'cro',name:'Círculo plano en rondas',al:['base de amigurumi','círculo mágico'],en:'Flat circle in rounds',mult:'6 puntos en el anillo',rev:false,tags:{fam:'round',shape:'circle'},desc:'Seis aumentos repartidos por ronda mantienen el círculo plano. Es la base de gorros, tapetes y amigurumi.',pat:'Rnd 1: 6 sc in MR. (6)\nRnd 2: inc in each st around. (12)\nRnd 3: *sc in next st, inc in next st; rep from * around. (18)\nRnd 4: *sc in next 2 sts, inc in next st; rep from * around. (24)\nRnd 5: *sc in next 3 sts, inc in next st; rep from * around. (30)'},
];

/* ---------- Estado ---------- */
const S = { tech:'knit', castOn:'', terms:'auto', turn:'no', text:'', cur:0, done:0, theme:'light', view:'analizar', amode:'tejer', name:'', prog:{ row:-1, done:{}, reps:{} } };
const LS = 'puntada.v1';
try { Object.assign(S, JSON.parse(localStorage.getItem(LS) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} };
if (!S.text) { S.text = DICT[3].pat; S.name = DICT[3].name; }
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- Símbolos dos agujas ---------- */
const KNAME = { k:'Derecho', p:'Revés', yo:'Lazada', k2tog:'2 juntos al derecho', ssk:'Deslizar, deslizar y tejer juntos', p2tog:'2 juntos al revés', ssp:'2 juntos al revés por detrás', k3tog:'3 juntos al derecho', m1l:'Aumento a la izquierda', m1r:'Aumento a la derecha', kfb:'Aumento por delante y por detrás', pfb:'Aumento al revés por delante y por detrás', sl:'Deslizar', ktbl:'Derecho retorcido', ptbl:'Revés retorcido' };
function kSym(g, x, y, s) {
  const c = 'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" fill="none"';
  const T = t => `<text x="${x + s / 2}" y="${y + s * .66}" text-anchor="middle" font-size="${s * .42}" fill="currentColor" font-family="system-ui">${t}</text>`;
  switch (g) {
    case 'k': return '';
    case 'p': return `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * .13}" fill="currentColor"/>`;
    case 'yo': return `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * .26}" ${c}/>`;
    case 'k2tog': return `<path d="M${x + s * .22} ${y + s * .8}L${x + s * .78} ${y + s * .2}" ${c}/>`;
    case 'ssk': return `<path d="M${x + s * .22} ${y + s * .2}L${x + s * .78} ${y + s * .8}" ${c}/>`;
    case 'p2tog': return `<path d="M${x + s * .22} ${y + s * .8}L${x + s * .78} ${y + s * .2}" ${c}/><circle cx="${x + s * .3}" cy="${y + s * .3}" r="${s * .09}" fill="currentColor"/>`;
    case 'ssp': return `<path d="M${x + s * .22} ${y + s * .2}L${x + s * .78} ${y + s * .8}" ${c}/><circle cx="${x + s * .7}" cy="${y + s * .3}" r="${s * .09}" fill="currentColor"/>`;
    case 'k3tog': return `<path d="M${x + s * .2} ${y + s * .8}L${x + s * .8} ${y + s * .2}M${x + s * .5} ${y + s * .8}L${x + s * .8} ${y + s * .5}" ${c}/>`;
    case 'm1l': return T('AI'); case 'm1r': return T('AD');
    case 'kfb': case 'pfb': return T('A2');
    case 'sl': return `<path d="M${x + s * .28} ${y + s * .22}L${x + s / 2} ${y + s * .8}L${x + s * .72} ${y + s * .22}" ${c}/>`;
    case 'ktbl': return T('Q'); case 'ptbl': return T('Q·');
  }
  return T('?');
}
/* ---------- Símbolos crochet (caja w×h, base abajo) ---------- */
const CNAME = { ch:'Cadeneta', slst:'Punto deslizado', sc:'Punto bajo', hdc:'Punto medio alto', dc:'Punto alto', tr:'Punto alto doble', puff:'Punto piña', bobble:'Punto bodoque', fpdc:'Alto en relieve por delante', picot:'Piquito', cl:'Racimo', bpdc:'Alto en relieve por detrás', sc2tog:'2 bajos juntos', hdc2tog:'2 medio altos juntos', dc2tog:'2 altos juntos', dec:'Disminución', blo:'Por la hebra trasera', flo:'Por la hebra delantera' };
function cSym(g, w, h, loop) {
  const c = 'stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"';
  const L = (x1, y1, x2, y2) => `M${w * x1} ${h * y1}L${w * x2} ${h * y2}`;
  let p = '';
  switch (g) {
    case 'ch': return `<ellipse cx="${w / 2}" cy="${h * .78}" rx="${w * .3}" ry="${h * .13}" ${c}/>`;
    case 'tch': { let o = ''; const k = Math.max(1, Math.min(loop || 1, 5)); const step = h * .86 / k; for (let j = 0; j < k; j++) o += `<ellipse cx="${w / 2}" cy="${h * .95 - step * (j + .5)}" rx="${w * .17}" ry="${step * .42}" ${c}/>`; return o; }
    case 'slst': return `<circle cx="${w / 2}" cy="${h * .8}" r="${Math.min(w, h) * .1}" fill="currentColor"/>`;
    case 'sc': p = L(.3, .58, .7, .95) + L(.7, .58, .3, .95); break;
    case 'hdc': p = L(.5, .95, .5, .38) + L(.26, .38, .74, .38); break;
    case 'dc': p = L(.5, .95, .5, .08) + L(.26, .08, .74, .08) + L(.36, .6, .64, .44); break;
    case 'tr': p = L(.5, .95, .5, .02) + L(.26, .02, .74, .02) + L(.36, .66, .64, .5) + L(.36, .44, .64, .28); break;
    case 'puff': return `<ellipse cx="${w / 2}" cy="${h * .55}" rx="${w * .2}" ry="${h * .38}" ${c}/>` + loopArc(loop, w, h, c);
    case 'fpdc': case 'bpdc': p = L(.5, .95, .5, .08) + L(.26, .08, .74, .08) + L(.36, .6, .64, .44) + (g === 'fpdc' ? `M${w * .5} ${h * .95}Q${w * .2} ${h * .95} ${w * .26} ${h * .78}` : `M${w * .5} ${h * .95}Q${w * .8} ${h * .95} ${w * .74} ${h * .78}`); break;
    case 'picot': return `<circle cx="${w / 2}" cy="${h * .55}" r="${Math.min(w, h) * .2}" ${c}/><circle cx="${w / 2}" cy="${h * .86}" r="${Math.min(w, h) * .06}" fill="currentColor"/>`;
    case 'cl': p = L(.22, .95, .5, .1) + L(.5, .95, .5, .1) + L(.78, .95, .5, .1) + L(.28, .1, .72, .1) + L(.3, .62, .42, .54) + L(.44, .58, .56, .5) + L(.58, .54, .7, .46); break;
    case 'bobble': return `<ellipse cx="${w / 2}" cy="${h * .55}" rx="${w * .2}" ry="${h * .34}" fill="currentColor"/>`;
    case 'sc2tog': case 'dec': p = L(.2, .95, .5, .5) + L(.8, .95, .5, .5) + L(.38, .5, .62, .5); break;
    case 'hdc2tog': p = L(.2, .95, .5, .38) + L(.8, .95, .5, .38) + L(.3, .38, .7, .38); break;
    case 'dc2tog': p = L(.2, .95, .5, .08) + L(.8, .95, .5, .08) + L(.3, .08, .7, .08) + L(.24, .6, .4, .5) + L(.6, .5, .76, .6); break;
    default: return `<text x="${w / 2}" y="${h * .7}" text-anchor="middle" font-size="${h * .4}" fill="currentColor">?</text>`;
  }
  return `<path d="${p}" ${c}/>` + loopArc(loop, w, h, c);
}
function loopArc(loop, w, h, c) {
  if (loop === 'blo') return `<path d="M${w * .3} ${h * 1.02}Q${w / 2} ${h * 1.16} ${w * .7} ${h * 1.02}" ${c}/>`;
  if (loop === 'flo') return `<path d="M${w * .3} ${h * 1.12}Q${w / 2} ${h * .98} ${w * .7} ${h * 1.12}" ${c}/>`;
  return '';
}
const croGlyphs = made => { const o = []; made.forEach(m => { if (m.g === 'ch') for (let i = 0; i < m.k; i++) o.push({ g: 'ch', corner: m.k >= 2, gid: m.gid, gi: m.gi, gn: m.gn }); else if (m.g === 'tch') o.push({ g: 'tch', loop: m.k }); else o.push(m); }); return o; };
/* ¿rondas en cuadrado? cada ronda tiene exactamente 4 cadenetas de esquina */
const isSquare = rows => rows.length > 0 && rows.every(r => !r.errs.length && r.made.filter(m => m.g === 'ch' && m.k >= 2).length === 4);
/* posición y giro de cada símbolo en una ronda (círculo o cuadrado) */
function roundLayout(gl, i, square, R0, ring) {
  const fi = fanInfo(gl); const n = gl.length; const rIn = R0 + ring * i + ring * .1;
  let shift = 0;
  if (square) { const idx = gl.map((m, k) => m.corner ? k : -1).filter(k => k >= 0); if (idx.length) { const firstRun = []; for (const k of idx) { if (firstRun.length && k !== firstRun[firstRun.length - 1] + 1) break; firstRun.push(k); } shift = (firstRun[0] + firstRun[firstRun.length - 1] + 1) / 2 / n; } }
  return gl.map((m, k) => {
    const t = ((square ? k : fi[k].c) + .5) / n - shift + 1 - Math.floor(((square ? k : fi[k].c) + .5) / n - shift + 1);
    let px, py;
    if (!square) { const a = -Math.PI / 2 - 2 * Math.PI * ((fi[k].c + .5) / n); px = rIn * Math.cos(a); py = rIn * Math.sin(a); }
    else { const s = Math.floor(t * 4), u = t * 4 - s, A = rIn * .86;
      [px, py] = s === 0 ? [A - 2 * A * u, -A] : s === 1 ? [-A, -A + 2 * A * u] : s === 2 ? [-A + 2 * A * u, A] : [A, A - 2 * A * u]; }
    const deg = Math.atan2(py, px) * 180 / Math.PI + 90 - (square || m.g === 'ch' ? 0 : fi[k].a);
    return { px, py, deg };
  });
}
/* centro y ángulo de abanico para grupos de puntos en el mismo punto */
function fanInfo(gl) { const info = gl.map((m, k) => ({ c: k, a: 0 })); let k = 0; while (k < gl.length) { const m = gl[k]; if (m.gid) { let e = k; while (e + 1 < gl.length && gl[e + 1].gid === m.gid) e++; const n = e - k + 1, mid = (k + e) / 2, spread = Math.min(16, 70 / n); for (let j = k; j <= e; j++) info[j] = { c: mid, a: (j - mid) * spread }; k = e + 1; } else k++; } return info; }

/* ---------- Render ---------- */
let R = null;
function analyze() {
  R = parsePattern(S.text, { tech: S.tech, castOn: +S.castOn || 0, terms: S.terms, turnCounts: S.turn });
  if (S.cur >= R.rows.length) S.cur = Math.max(0, R.rows.length - 1);
}
function rowName(r) {
  if (S.tech === 'cro') return r.round ? 'Ronda' : 'Hilera';
  return r.round ? 'Vuelta (en redondo)' : 'Vuelta';
}
function sideText(r) {
  if (S.tech === 'cro') return r.round ? 'Se trabaja en espiral o cerrando la ronda, siempre por el mismo lado.' : (r.n === 1 ? 'Sobre la cadeneta base.' : 'Girar la labor al empezar.');
  if (r.round) return 'Por el derecho, en redondo.';
  return r.ws ? 'Lado revés · se teje de izquierda a derecha en el gráfico' : 'Lado derecho · se teje de derecha a izquierda en el gráfico';
}
function renderAll() {
  analyze(); save();
  document.body.classList.toggle('dark', S.theme === 'dark'); document.body.classList.remove('light');
  const tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.content = S.theme === 'dark' ? '#1f1a1c' : '#fbf4ec';
  document.querySelectorAll('#tech button').forEach(b => b.classList.toggle('on', b.dataset.t === S.tech));
  document.querySelectorAll('.croOnly').forEach(e => e.style.display = S.tech === 'cro' ? '' : 'none');
  document.querySelectorAll('.knitOnly').forEach(e => e.style.display = S.tech === 'knit' ? '' : 'none');
  $('castLbl').textContent = S.tech === 'knit' ? 'Puntos montados' : 'Cadenetas base';
  renderSummary(); renderChart(); renderFabric(); renderRows(); renderKnit(); setAMode(S.amode, true);
}
function renderSummary() {
  const bad = R.rows.filter(r => r.errs.length).length, w = R.rows.filter(r => r.warns.length).length;
  const ch = [];
  ch.push(`<span class="chip">${R.rows.length} ${S.tech === 'cro' ? (R.round ? 'rondas' : 'hileras') : 'vueltas'}</span>`);
  if (S.tech === 'knit') ch.push(`<span class="chip">${R.start ? 'Montaje: ' + R.start + ' puntos' : 'Sin montaje'}${R.startFrom === 'patrón' ? ' (del patrón)' : ''}</span>`);
  else ch.push(`<span class="chip">${R.round ? 'Empieza en anillo mágico' : R.start ? 'Cadeneta base: ' + R.start + (R.startFrom === 'patrón' ? ' (del patrón)' : '') : 'Sin cadeneta base'}</span>`, `<span class="chip">Términos ${R.uk ? 'UK' : 'US'}${S.terms === 'auto' ? (R.ukDetected || R.usDetected ? ' (detectado)' : ' (supuesto)') : ''}</span>`);
  ch.push(bad ? `<span class="chip bad">${bad} con errores</span>` : R.rows.length ? `<span class="chip ok">Conteos correctos</span>` : '');
  if (w) ch.push(`<span class="chip warn">${w} con avisos</span>`);
  $('summary').innerHTML = ch.join('');
}
function renderTrackerOld() {
  const r = R.rows[S.cur];
  if (!r) { $('tracker').innerHTML = '<h2>Seguimiento</h2><p class="where">Pega un patrón para empezar. También puedes cargar uno del diccionario.</p>'; return; }
  const status = r.errs.length ? `<div class="err">${r.errs.map(esc).join('<br>')}</div>` :
    `<div class="where">Al terminar: <b style="color:var(--txt)">${r.positions} puntos</b>${r.count != null ? ' · coincide con el patrón ✓' : ''}${r.src ? ' · repite la ' + rowName(r).toLowerCase() + ' ' + r.src : ''}</div>`;
  $('tracker').innerHTML = `<div class="where">${esc(sideText(r))}</div>
   <div class="big">${rowName(r)} ${r.n} <span style="font-size:18px;color:var(--mut)">de ${R.rows.length}</span></div>
   <div class="expl">${r.expl ? esc(cap(r.expl)) + '.' : '<span class="err">No se puede explicar esta vuelta.</span>'}</div>
   ${status}${r.warns.length ? `<div class="wrn">${r.warns.map(esc).join('<br>')}</div>` : ''}
   <div class="nav" style="margin-top:14px">
    <button class="btn sec" id="prev">← Anterior</button><button class="btn" id="next">Siguiente →</button>
    <div class="counter">Tejidas <button id="dminus" aria-label="Restar">−</button><b>${S.done}</b><button id="dplus" aria-label="Sumar">+</button></div>
   </div>`;
  $('prev').onclick = () => go(-1); $('next').onclick = () => go(1);
  $('dminus').onclick = () => { S.done = Math.max(0, S.done - 1); renderAll(); };
  $('dplus').onclick = () => { S.done++; renderAll(); };
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function go(d) {
  const n = R.rows.length; if (!n) return;
  if (d > 0) S.done++; else S.done = Math.max(0, S.done - 1);
  S.cur = (S.cur + d + n) % n; S.prog = { row: S.cur, done: {}, reps: {} }; renderAll(); if (S.amode === 'tejer') window.scrollTo({ top: 0, behavior: 'smooth' });
}
function renderRows() {
  $('rows').innerHTML = R.rows.map((r, i) => `<li class="${i === S.cur ? 'cur' : ''}" data-i="${i}">
    <div class="n">${r.n}<small>${S.tech === 'knit' ? (r.round ? 'redondo' : r.ws ? 'revés' : 'derecho') : (r.round ? 'ronda' : 'hilera')}</small></div>
    <div>${r.errs.length ? `<span class="err">${r.errs.map(esc).join(' ')}</span>` : esc(cap(r.expl)) + '.'}${r.warns.length ? `<div class="wrn">${r.warns.map(esc).join(' ')}</div>` : ''}<div class="raw">${esc(r.raw)}</div></div>
    <div class="cnt">${r.errs.length ? '' : r.positions + ' p.'}</div></li>`).join('');
  $('rows').querySelectorAll('li').forEach(li => li.onclick = () => { S.cur = +li.dataset.i; S.prog = { row: S.cur, done: {}, reps: {} }; renderAll(); });
}
const ST = () => (S.prog.row === S.cur ? S.prog.st || 0 : 0);
function stState() { return ''; }
const rowCol = i => i === S.cur ? 'var(--acc)' : i < S.cur ? 'var(--acc2)' : 'var(--txt)';
const stHalo = (stt, w, h) => stt === 'next' ? `<circle class="nextst" cx="${w / 2}" cy="${h * .58}" r="${Math.max(w, h) * .5}" fill="color-mix(in srgb,var(--acc) 22%,transparent)" stroke="var(--acc)" stroke-width="1.5"/>` : '';
function rowGlyphCount(r) { if (!r || r.errs.length) return 0; return S.tech === 'knit' ? (r.rsView ? r.rsView.length : 0) : croGlyphs(r.made).length; }
function renderChart() {
  const rows = R.rows; const used = new Set();
  if (!rows.length) { $('chart').innerHTML = ''; $('legend').innerHTML = ''; return; }
  let svg = '';
  if (S.tech === 'knit') {
    $('chartTitle').textContent = 'Gráfico (visto por el derecho, vuelta 1 abajo)';
    const maxW = Math.max(...rows.map(r => r.rsView ? r.rsView.length : r.avail), 1);
    const s = Math.max(14, Math.min(28, Math.floor(620 / maxW))); const lab = 30, H = rows.length * s;
    svg = `<svg width="${maxW * s + lab * 2}" height="${H + 4}" style="display:block;color:var(--txt)">`;
    rows.forEach((r, i) => {
      const y = (rows.length - 1 - i) * s + 2; const w = r.rsView ? r.rsView.length : r.avail; const off = Math.floor((maxW - w) / 2);
      const cur = i === S.cur;
      svg += `<text x="${r.ws ? lab - 8 : lab + maxW * s + 8}" y="${y + s * .68}" font-size="12" text-anchor="${r.ws ? 'end' : 'start'}" fill="${cur ? 'var(--acc)' : 'var(--mut)'}" font-weight="${cur ? 700 : 400}">${r.n}</text>`;
      for (let k = 0; k < w; k++) {
        const x = lab + (off + k) * s; const g = r.rsView ? r.rsView[k] : null; if (g) used.add(g);
        svg += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${!g ? 'color-mix(in srgb,var(--bad) 30%,transparent)' : cur ? 'color-mix(in srgb,var(--acc) 14%,var(--cell))' : i < S.cur ? 'color-mix(in srgb,var(--acc2) 30%,var(--cell))' : 'var(--cell)'}" stroke="var(--line)" stroke-width="1"/>` + (g ? kSym(g, x, y, s) : '');
      }
      if (cur) svg += `<rect class="currow" x="${lab + off * s}" y="${y}" width="${w * s}" height="${s}" fill="none" stroke="var(--acc)" stroke-width="2.5"/>`;
    });
    svg += '</svg>';
    $('legend').innerHTML = [...used].map(g => `<span><svg width="20" height="20" style="color:var(--txt)"><rect x="1" y="1" width="18" height="18" fill="var(--cell)" stroke="var(--line)"/>${kSym(g, 1, 1, 18)}</svg>${KNAME[g] || g}</span>`).join('');
  } else if (R.round) {
    const SQ = isSquare(rows);
    $('chartTitle').textContent = SQ ? 'Gráfico en cuadrado (ronda 1 en el centro)' : 'Gráfico circular (ronda 1 en el centro)';
    const ring = SQ ? 40 : 34, R0 = 16, size = 2 * (R0 + ring * rows.length) + 20, cx = size / 2;
    svg = `<svg width="${size}" height="${size}" style="display:block;margin:auto;color:var(--txt)"><circle cx="${cx}" cy="${cx}" r="${R0 * .55}" fill="none" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    rows.forEach((r, i) => {
      const gl = r.errs.length ? [] : croGlyphs(r.made); const rad = R0 + ring * (i + .5); const cur = i === S.cur;
      { const rr = R0 + ring * (i + 1);  svg += SQ ? `<rect${cur ? ' class="currow"' : ''} x="${cx - rr * .86}" y="${cx - rr * .86}" width="${rr * 1.72}" height="${rr * 1.72}" fill="none" stroke="${cur ? 'var(--acc)' : 'var(--line)'}" stroke-width="${cur ? 2 : 1}"/>` : `<circle${cur ? ' class="currow"' : ''} cx="${cx}" cy="${cx}" r="${rr}" fill="none" stroke="${cur ? 'var(--acc)' : 'var(--line)'}" stroke-width="${cur ? 2 : 1}"/>`; }
      const gw = Math.min(22, 2 * Math.PI * rad / Math.max(gl.length, 1) * .9), gh = ring * .8; const lay = roundLayout(gl, i, SQ, R0, ring);
      gl.forEach((m, k) => {
        used.add(m.g); if (m.loop) used.add(m.loop);
        svg += `<g transform="translate(${(cx + lay[k].px).toFixed(1)} ${(cx + lay[k].py).toFixed(1)}) rotate(${lay[k].deg.toFixed(1)}) translate(${-gw / 2} ${-gh})" style="color:${rowCol(i)}">${cSym(m.g, gw, gh, m.loop)}</g>`;
      });
      svg += `<text x="${cx + 3}" y="${cx - (R0 + ring * (i + 1)) * (SQ ? .86 : 1) + 12}" font-size="11" fill="var(--mut)">${r.n}</text>`;
    });
    svg += '</svg>';
  } else {
    $('chartTitle').textContent = 'Gráfico de símbolos (hilera 1 abajo)';
    const gls = rows.map(r => r.errs.length ? null : croGlyphs(r.made)); const maxG = Math.max(...gls.map(g => g ? g.length : r0(rows)), 1);
    const w = Math.max(14, Math.min(24, Math.floor(620 / maxG))), h = w * 1.5, lab = 34, base = 16;
    const H = rows.length * h + base + 6;
    svg = `<svg width="${maxG * w + lab * 2}" height="${H}" style="display:block;color:var(--txt)">`;
    // cadeneta base
    if (R.start) for (let k = 0; k < Math.min(R.start, maxG + 3); k++) svg += `<g transform="translate(${lab + (maxG - Math.min(R.start, maxG)) / 2 * w + k * w} ${H - base - 4})">${cSym('ch', w, base)}</g>`;
    rows.forEach((r, i) => {
      const y = H - base - 6 - (i + 1) * h; const gl = gls[i]; const cur = i === S.cur; const rtl = r.n % 2 === 1;
      svg += `<text x="${rtl ? lab + maxG * w + 6 : lab - 6}" y="${y + h * .7}" font-size="12" text-anchor="${rtl ? 'start' : 'end'}" fill="${cur ? 'var(--acc)' : 'var(--mut)'}" font-weight="${cur ? 700 : 400}">${r.n}</text>`;
      if (!gl) { svg += `<rect x="${lab}" y="${y}" width="${maxG * w}" height="${h}" fill="color-mix(in srgb,var(--bad) 25%,transparent)"/>`; return; }
      const off = (maxG - gl.length) / 2; const fi = fanInfo(gl);
      gl.forEach((m, k) => {
        used.add(m.g === 'tch' ? 'ch' : m.g); if (m.loop && m.g !== 'tch') used.add(m.loop);
        const col = rtl ? off + gl.length - 1 - fi[k].c : off + fi[k].c; const ang = rtl ? -fi[k].a : fi[k].a;
        svg += `<g transform="translate(${(lab + (col + .5) * w).toFixed(1)} ${y + h}) rotate(${ang.toFixed(1)}) translate(${-w / 2} ${-h})" style="color:${rowCol(i)}">${cSym(m.g, w, h, m.loop)}</g>`;
      });
 if (cur) svg += `<rect class="currow" x="${lab + off * w - 2}" y="${y - 2}" width="${gl.length * w + 4}" height="${h + 4}" rx="6" fill="none" stroke="var(--acc)" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    });
    svg += '</svg>';
  }
  $('chart').innerHTML = svg;
  if (S.tech === 'cro') $('legend').innerHTML = [...used].map(g => `<span><svg width="22" height="26" style="color:var(--txt)"><g transform="translate(1 0)">${g === 'blo' || g === 'flo' ? cSym('sc', 20, 22, g) : cSym(g, 20, 24)}</g></svg>${CNAME[g] || g}</span>`).join('') + (R.round ? '<span style="color:var(--mut)">Las rondas se leen en sentido antihorario desde arriba.</span>' : '<span style="color:var(--mut)">Las hileras impares se leen de derecha a izquierda.</span>');
}
const r0 = rows => Math.max(...rows.map(r => r.avail || 0));
function renderFabric() {
  if (S.tech !== 'knit') return;
  const rows = R.rows.filter(r => r.rsView); if (!rows.length) { $('fabric').innerHTML = '<span class="where">Sin vueltas válidas.</span>'; return; }
  const reps = Math.max(1, Math.ceil(16 / R.rows.length)); const H = R.rows.length * reps;
  const maxW = Math.max(...rows.map(r => r.rsView.length)); const w = Math.max(9, Math.min(16, Math.floor(620 / maxW))), h = w * .8;
  let svg = `<svg width="${maxW * w + 4}" height="${H * h + 8}" style="display:block">`;
  const Y = 'var(--yarn)', Y2 = 'var(--yarn2)';
  for (let rr = 0; rr < H; rr++) {
    const r = R.rows[rr % R.rows.length]; const y = (H - 1 - rr) * h + 3;
    if (!r.rsView) { svg += `<rect x="2" y="${y}" width="${maxW * w}" height="${h}" fill="color-mix(in srgb,var(--bad) 30%,transparent)"/>`; continue; }
    const off = Math.floor((maxW - r.rsView.length) / 2);
    r.rsView.forEach((g, k) => {
      const x = (off + k) * w + 2; const sw = w * .2;
      const V = (lx, rx, col) => `<path d="M${x + w * lx} ${y + 1}L${x + w / 2} ${y + h + 1}L${x + w * rx} ${y + 1}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (g === 'p' || g === 'ptbl') svg += `<ellipse cx="${x + w / 2}" cy="${y + h / 2 + 1}" rx="${w * .4}" ry="${h * .24}" fill="none" stroke="${Y2}" stroke-width="${sw * .9}"/>`;
      else if (g === 'yo') svg += `<circle cx="${x + w / 2}" cy="${y + h / 2 + 1}" r="${w * .24}" fill="none" stroke="${Y2}" stroke-width="${sw * .6}"/>`;
      else if (g === 'k2tog' || g === 'p2tog' || g === 'k3tog') svg += V(.3, .95, Y2);
      else if (g === 'ssk' || g === 'ssp') svg += V(.05, .7, Y2);
      else svg += V(.12, .88, Y);
    });
  }
  $('fabric').innerHTML = svg + '</svg>';
}

/* ---------- Diccionario ---------- */
let DT = 'all';
function thumb(e) {
  const r = parsePattern(e.pat, { tech: e.tech, terms: 'auto', turnCounts: 'no' });
  if (e.tech === 'knit') {
    const rows = r.rows.filter(x => x.rsView); if (!rows.length) return '';
    const H = Math.max(8, rows.length * Math.ceil(8 / rows.length)), n = rows[0].rsView.length, w = 11, h = 9;
    let s = `<svg width="${n * w}" height="${H * h + 2}">`;
    for (let rr = 0; rr < H; rr++) { const row = rows[rr % rows.length]; const y = (H - 1 - rr) * h + 1;
      row.rsView.forEach((g, k) => { const x = k * w;
        s += g === 'p' ? `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w * .38}" ry="${h * .22}" fill="none" stroke="var(--yarn2)" stroke-width="2"/>` : g === 'yo' ? `<circle cx="${x + w / 2}" cy="${y + h / 2}" r="2.6" fill="none" stroke="var(--yarn2)" stroke-width="1.5"/>` : `<path d="M${x + 1.5} ${y}L${x + w / 2} ${y + h}L${x + w - 1.5} ${y}" fill="none" stroke="var(--yarn)" stroke-width="2.2" stroke-linecap="round"/>`; }); }
    return s + '</svg>';
  }
  const rows = r.rows.filter(x => !x.errs.length).slice(0, 4);
  if (r.round) {
    const ring = 16, R0 = 8, size = 2 * (R0 + ring * rows.length) + 4, cx = size / 2; let s = `<svg width="${size}" height="${size}" style="color:var(--txt)">`;
    const SQ = isSquare(rows);
    rows.forEach((x, i) => { const gl = croGlyphs(x.made); const lay = roundLayout(gl, i, SQ, R0, ring);
      gl.forEach((m, k) => { s += `<g transform="translate(${(cx + lay[k].px).toFixed(1)} ${(cx + lay[k].py).toFixed(1)}) rotate(${lay[k].deg.toFixed(1)}) translate(-4 -12)">${cSym(m.g, 8, 12)}</g>`; }); });
    return s + '</svg>';
  }
  const gls = rows.map(x => croGlyphs(x.made)); const n = Math.max(...gls.map(g => g.length)); const w = 12, h = 18;
  let s = `<svg width="${n * w}" height="${rows.length * h + 4}" style="color:var(--txt)">`;
  gls.forEach((gl, i) => { const y = (rows.length - 1 - i) * h; const off = (n - gl.length) / 2; const fi = fanInfo(gl); gl.forEach((m, k) => { s += `<g transform="translate(${((off + fi[k].c + .5) * w).toFixed(1)} ${y + h}) rotate(${fi[k].a.toFixed(1)}) translate(${-w / 2} ${-h})">${cSym(m.g, w, h, m.loop)}</g>`; }); });
  return s + '</svg>';
}
function renderDict() {
  const q = ($('q').value || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  document.querySelectorAll('#dtech button').forEach(b => b.classList.toggle('on', b.dataset.t === DT));
  const list = DICT.filter(e => (DT === 'all' || e.tech === DT || (DT === 'edge' && e.tags.fam === 'edge')) && (!q || norm([e.name, ...e.al, e.en].join(' ')).includes(q)));
  $('cards').innerHTML = list.map(e => `<div class="st"><div class="thumb">${thumb(e)}</div><h4>${esc(e.name)}</h4>
    <div class="al">${e.al.length ? 'También: ' + esc(e.al.join(', ')) + ' · ' : ''}${esc(e.en)}</div>
    <div class="meta"><span class="chip">${e.tech === 'knit' ? 'Dos agujas' : 'Crochet'}</span><span class="chip">${esc(e.mult)}</span><span class="chip">${e.rev ? 'Reversible' : 'No reversible'}</span></div>
    <p>${esc(e.desc)}</p><button class="btn" data-id="${e.id}">Tejer este punto</button></div>`).join('') || '<p class="where">No hay puntos con ese nombre.</p>';
  $('cards').querySelectorAll('button[data-id]').forEach(b => b.onclick = () => loadEntry(b.dataset.id));
}
function loadEntry(id) {
  const e = DICT.find(x => x.id === id); Object.assign(S, { tech: e.tech, text: e.pat, castOn: '', cur: 0, done: 0, name: e.name, amode: 'tejer', prog: { row: 0, done: {}, reps: {} } });
  $('txt').value = e.pat; $('castOn').value = ''; setView('analizar'); renderAll(); window.scrollTo(0, 0);
}

/* ---------- Identificador guiado ---------- */
const W = { tech: null, path: [] };
const WZ = {
  start: { q: '¿Cómo se ve la tela?', help: 'Mira la cara de la tela con buena luz.', opts: [
    { t: 'Columnas de V entrelazadas', s: 'Como un suéter industrial: pequeñas V apiladas en columnas.', go: 'k1', set: 'knit' },
    { t: 'Puntos como postes con un nudo arriba', s: 'El borde de cada hilera parece una cadeneta acostada.', go: 'c0', set: 'cro' }] },
  c0: { q: '¿Es un borde o puntilla que remata una pieza?', opts: [{ t: 'Sí, es un borde decorativo', go: 'cE' }, { t: 'No, es una tela o un motivo', go: 'c1' }] },
  cE: { q: '¿Cómo es el borde?', opts: [
    { t: 'Bolitas pequeñas o piquitos', go: 'r:edge=picot' }, { t: 'Conchas o abanicos', go: 'r:edge=shell' },
    { t: 'Ondas suaves', go: 'r:edge=wave' }, { t: 'Racimos, coronas, hojitas o bolitas colgando', go: 'r:edge=cluster' },
    { t: 'Arcos o triángulos de cadenetas', go: 'r:edge=arch' }] },
  k1: { q: '¿Hay agujeros regulares?', opts: [{ t: 'Sí, agujeros en filas o dibujos', go: 'r:lace' }, { t: 'No', go: 'k2' }] },
  k2: { q: '¿Hay columnas que se cruzan, como trenzas?', opts: [{ t: 'Sí', go: 'v2:Ochos y trenzas llegan en la versión 2.' }, { t: 'No', go: 'k3' }] },
  k3: { q: '¿Hay más de un color en la misma vuelta?', opts: [{ t: 'Sí', go: 'v2:El jacquard y los trabajos de color están fuera del alcance de esta versión.' }, { t: 'No', go: 'k3b' }] },
  k3b: { q: '¿Hay puntos alargados que forman una superficie tupida, como tela tejida?', opts: [{ t: 'Sí', go: 'r:fam=slip' }, { t: 'No', go: 'k4' }] },
  k4: { q: '¿Cómo se reparten los nudos (los puntos revés)?', help: 'Los nudos son las pequeñas bolitas horizontales; las V son los puntos derecho.', opts: [
    { t: 'No hay nudos: solo V', go: 'r:arr=smooth' }, { t: 'Columnas verticales de V y de nudos', go: 'r:arr=columns' },
    { t: 'Franjas horizontales de nudos', go: 'r:arr=rows' }, { t: 'Alternados punto a punto, como un granulado', go: 'r:arr=alt' },
    { t: 'Bloques o cuadros', go: 'r:arr=blocks' }, { t: 'Líneas diagonales', go: 'r:arr=diag' }, { t: 'Solo nudos, sin V', go: 'r:arr=bumps' }] },
  c1: { q: '¿Se trabajó en rondas desde el centro?', opts: [{ t: 'Sí, crece desde el centro', go: 'cR' }, { t: 'No, en hileras', go: 'c2' }] },
  cR: { q: '¿Qué forma tiene el motivo?', help: 'Mira si hay huecos pequeños y regulares entre grupos de puntos.', opts: [
    { t: 'Cuadrado, con grupos de puntos separados por huecos', s: 'Las esquinas tienen un hueco más grande.', go: 'r:shape=square' },
    { t: 'Círculo macizo, sin huecos', go: 'r:shape=circle' }] },
  c2: { q: '¿Hay huecos regulares hechos con cadenetas?', opts: [{ t: 'Sí, una malla o calado', go: 'r:fam=mesh' }, { t: 'No', go: 'c3' }] },
  c3: { q: '¿Hay grupos de puntos en abanico que salen del mismo punto?', opts: [{ t: 'Sí', go: 'r:fam=fans' }, { t: 'No', go: 'c4' }] },
  c4: { q: '¿Hay bolitas o relieves abultados?', opts: [{ t: 'Sí', go: 'cB' }, { t: 'No', go: 'c5' }] },
  cB: { q: '¿Cómo son los relieves?', opts: [{ t: 'Bolitas sueltas sobre un fondo liso', go: 'r:fam=bumps' }, { t: 'Columnas verticales en relieve, como un resorte', go: 'r:fam=relief' }] },
  c5: { q: '¿Hay líneas horizontales marcadas entre las hileras?', opts: [{ t: 'Sí', go: 'r:fam=lines' }, { t: 'No', go: 'c6' }] },
  c6: { q: '¿Qué altura tienen los puntos?', help: 'Compara con el ancho: el punto bajo es casi cuadrado y el alto mide unas tres veces su ancho.', opts: [
    { t: 'Bajos y apretados', go: 'r:h=bajo' }, { t: 'Medianos', go: 'r:h=medio' }, { t: 'Altos y abiertos', go: 'r:h=alto' }, { t: 'Muy altos, con la tela suelta', go: 'r:h=muyalto' }, { t: 'Se alternan altos y bajos', go: 'r:h=mix' }] },
};
function renderWiz(step) {
  step = step || 'start';
  if (step.startsWith('v2:')) { $('wiz').innerHTML = trail() + `<p class="q">Esta familia todavía no está</p><p class="qhelp">${esc(step.slice(3))}</p><button class="btn sec" id="wback">← Volver</button> <button class="btn" id="wre">Empezar de nuevo</button>`; bindWiz(); return; }
  if (step.startsWith('r:')) {
    const crit = step.slice(2); let list;
    if (crit === 'lace') list = DICT.filter(e => e.tech === 'knit' && e.tags.fam === 'lace');
    else { const [k, v] = crit.split('='); list = DICT.filter(e => e.tech === W.tech && e.tags[k] === v); }
    $('wiz').innerHTML = trail() + `<p class="q">${list.length ? 'Puede ser…' : 'No encuentro coincidencias'}</p><p class="qhelp">${list.length ? 'Compara la miniatura con tu tela y ábrela en el analizador para ver cómo tejerla.' : 'El diccionario de esta versión es pequeño. Prueba otra respuesta.'}</p>
      <div class="cards">${list.map(e => `<div class="st"><div class="thumb">${thumb(e)}</div><h4>${esc(e.name)}</h4><div class="al">${esc(e.en)}</div><p>${esc(e.desc)}</p><button class="btn" data-id="${e.id}">Tejer este punto</button></div>`).join('')}</div>
      <p style="margin-top:16px"><button class="btn sec" id="wback">← Volver</button> <button class="btn sec" id="wre">Empezar de nuevo</button></p>`;
    $('wiz').querySelectorAll('button[data-id]').forEach(b => b.onclick = () => loadEntry(b.dataset.id)); bindWiz(); return;
  }
  const Q = WZ[step];
  $('wiz').innerHTML = trail() + `<p class="q">${esc(Q.q)}</p>${Q.help ? `<p class="qhelp">${esc(Q.help)}</p>` : '<p class="qhelp"></p>'}
    <div class="opts">${Q.opts.map((o, i) => `<button class="opt" data-i="${i}"><b>${esc(o.t)}</b>${o.s ? `<span>${esc(o.s)}</span>` : ''}</button>`).join('')}</div>
    ${W.path.length ? '<p style="margin-top:16px"><button class="btn sec" id="wback">← Volver</button></p>' : ''}`;
  $('wiz').querySelectorAll('.opt').forEach(b => b.onclick = () => { const o = Q.opts[+b.dataset.i]; if (o.set) W.tech = o.set; W.path.push({ step, ans: o.t }); renderWiz(o.go); });
  bindWiz();
}
function trail() { return W.path.length ? `<div class="trail">${W.path.map(p => esc(p.ans)).join(' → ')}</div>` : '<div class="trail">Identificador guiado · responde lo que ves</div>'; }
function bindWiz() {
  const b = $('wback'); if (b) b.onclick = () => { const p = W.path.pop(); if (!W.path.length) W.tech = null; renderWiz(p ? p.step : 'start'); };
  const r = $('wre'); if (r) r.onclick = () => { W.path = []; W.tech = null; renderWiz('start'); };
}


/* ---------- Modo tejer ---------- */
function setAMode(m, quiet) {
  S.amode = m; document.querySelectorAll('#amode button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
  $('knitView').style.display = m === 'tejer' ? '' : 'none'; $('editView').style.display = m === 'editar' ? '' : 'none';
  if (!quiet) { save(); renderAll(); window.scrollTo(0, 0); }
}
document.querySelectorAll('#amode button').forEach(b => b.onclick = () => setAMode(b.dataset.m));
function leafPaths(steps, pre) { const o = []; steps.forEach((s, i) => { const p = pre + i; if (s.rep != null) o.push(...leafPaths(s.steps, p + '.').map(x => [x[0], p])); else o.push([p, null]); }); return o; }
function stepDone(s, p) { return s.rep != null ? (S.prog.reps[p] || 0) >= s.rep : !!S.prog.done[p]; }
function stepsHTML(steps, pre, nextP) {
  return steps.map((s, i) => { const p = pre + i;
    if (s.rep != null) { const k = S.prog.reps[p] || 0, dn = k >= s.rep;
      return `<li class="rep ${dn ? 'done' : ''}"><div class="rep-h"><b>Repetir ${s.rep} ${s.rep === 1 ? 'vez' : 'veces'}</b><span class="where">${esc(s.tail)}</span>
        <span class="n">${Math.min(k, s.rep)} / ${s.rep}</span><button class="sec" data-minus="${p}" aria-label="Restar repetición">−</button><button data-plus="${p}" aria-label="Sumar repetición">+</button></div>
        <ol class="steps">${stepsHTML(s.steps, p + '.', dn ? null : nextP)}</ol></li>`; }
    const dn = !!S.prog.done[p];
    return `<li class="step ${dn ? 'done' : ''} ${p === nextP ? 'next' : ''}" data-p="${p}"><span class="ck">${dn ? '✓' : ''}</span><span class="tx">${esc(s.t)}</span></li>`;
  }).join('');
}
function renderKnit() {
  const r = R.rows[S.cur];
  $('kvName').textContent = S.name || 'Mi patrón';
  if (!r) { $('kvRow').textContent = 'Sin patrón'; $('kvSide').textContent = ''; $('kvSteps').innerHTML = ''; $('kvMsg').innerHTML = '<p class="where">Abre un punto del diccionario o pega un patrón en «Editar patrón».</p>'; $('kvChart').innerHTML = ''; return; }
  if (S.prog.row !== S.cur) S.prog = { row: S.cur, done: {}, reps: {}, st: 0 };
  $('kvRow').innerHTML = `${rowName(r)} ${r.n} <small>de ${R.rows.length}</small>`;
  $('kvSide').textContent = sideText(r) + (r.src ? ` · igual que la ${rowName(r).toLowerCase()} ${r.src}` : '');
  if (r.errs.length) { $('kvSteps').innerHTML = ''; $('kvMsg').innerHTML = `<div class="card"><p class="err">${r.errs.map(esc).join('<br>')}</p><button class="btn sec" id="kvFix">Revisar en «Editar patrón»</button></div>`; $('kvFix').onclick = () => setAMode('editar'); }
  else {
    const leaves = leafPaths(r.steps, ''); const reps = {}; r.steps.forEach((s, i) => { if (s.rep != null) reps[i] = s; });
    let nextP = null; for (const [p, parent] of leaves) { const rs = parent != null ? r.steps[+parent] : null; if (rs && (S.prog.reps[parent] || 0) >= rs.rep) continue; if (!S.prog.done[p]) { nextP = p; break; } }
    $('kvSteps').innerHTML = stepsHTML(r.steps, '', nextP);
    $('kvMsg').innerHTML = r.warns.length ? `<p class="wrn">${r.warns.map(esc).join('<br>')}</p>` : '';
  }
  const top = r.steps.length, dn = r.steps.filter((s, i) => stepDone(s, String(i))).length; const all = top && dn === top;
  $('kvBar').style.width = (top ? dn / top * 100 : 0) + '%';
  $('kvNext').innerHTML = all ? 'Terminada · siguiente →' : 'Siguiente <span class="lg">vuelta</span> →';
  $('kvCount').innerHTML = r.errs.length ? '' : `Al terminar: <b style="color:var(--txt)">${r.positions} puntos</b>${r.count != null ? ' · coincide con el patrón ✓' : ''}`;
  $('kvDone').textContent = S.done;
  $('kvChart').innerHTML = $('chart').innerHTML;
  fitKvChart(); requestAnimationFrame(() => centerKvChart(false));
}
/* El gráfico del modo tejer cabe a lo ancho y se centra solo en la vuelta actual */
function fitKvChart() {
  const c = $('kvChart'), svg = c.querySelector('svg'); if (!svg) return;
  const W = +svg.getAttribute('width'), H = +svg.getAttribute('height'); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const avail = c.clientWidth - 20, ch = c.clientHeight - 20; svg.style.maxWidth = 'none'; svg.style.display = 'block';
  if (R.round) { const sc = Math.min(avail / W, ch / H); svg.style.width = W * sc + 'px'; svg.style.height = H * sc + 'px'; svg.style.margin = `${Math.max(0, (ch - H * sc) / 2)}px auto`; return; }
  let sc = avail / W; if (sc < .5) sc = 1; else if (sc > 1) sc = Math.min(sc, 1.7, ch / Math.max(H / Math.max(R.rows.length, 1) * 3, 1));
  svg.style.width = W * sc + 'px'; svg.style.height = H * sc + 'px';
  // espacio arriba y abajo para que cualquier vuelta pueda quedar en el centro
  svg.style.margin = `${Math.max(0, ch / 2 - 10)}px auto`;
}
function centerKvChart(smooth) {
  const c = $('kvChart'), cr = c.querySelector('.currow'); if (!cr) return;
  const rr = cr.getBoundingClientRect(), cc = c.getBoundingClientRect();
  c.scrollTo({ top: c.scrollTop + (rr.top + rr.height / 2) - (cc.top + cc.height / 2), left: c.scrollLeft + (rr.left + rr.width / 2) - (cc.left + cc.width / 2), behavior: smooth ? 'smooth' : 'auto' });
}
window.addEventListener('resize', () => { if (S.amode === 'tejer') { fitKvChart(); centerKvChart(false); } });
window.addEventListener('orientationchange', () => setTimeout(() => { fitKvChart(); centerKvChart(false); }, 250));
let swiped = false;
$('kvSteps').onclick = e => {
  if (swiped) { swiped = false; return; }
  const plus = e.target.closest('[data-plus]'), minus = e.target.closest('[data-minus]'), st = e.target.closest('.step');
  if (plus) { const p = plus.dataset.plus; S.prog.reps[p] = (S.prog.reps[p] || 0) + 1; Object.keys(S.prog.done).forEach(k => { if (k.startsWith(p + '.')) delete S.prog.done[k]; }); }
  else if (minus) { const p = minus.dataset.minus; S.prog.reps[p] = Math.max(0, (S.prog.reps[p] || 0) - 1); }
  else if (st) { const p = st.dataset.p; S.prog.done[p] = !S.prog.done[p];
    // al completar el último paso de una repetición, suma una vuelta de esa repetición
    const parent = p.includes('.') ? p.split('.')[0] : null; const r = R.rows[S.cur];
    if (parent != null && S.prog.done[p]) { const rs = r.steps[+parent]; const kids = rs.steps.map((_, i) => parent + '.' + i).filter(q => rs.steps[+q.split('.')[1]].rep == null);
      if (kids.every(q => S.prog.done[q])) { S.prog.reps[parent] = (S.prog.reps[parent] || 0) + 1; kids.forEach(q => delete S.prog.done[q]); } } }
  else return;
  save(); renderKnit();
};
{ let sx = 0, sy = 0; const el = document.querySelector('.kv-main');
  el.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  el.addEventListener('pointerup', e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) > 90 && Math.abs(dy) < 60 && !e.target.closest('.kv-chart')) { swiped = true; go(dx < 0 ? 1 : -1); setTimeout(() => { swiped = false; }, 400); } }); }
$('kvPrev').onclick = () => go(-1); $('kvNext').onclick = () => go(1);
let tapLock = false;
$('kvChart').addEventListener('click', () => {
  if (tapLock || !R.rows.length) return; tapLock = true;
  if (navigator.vibrate) try { navigator.vibrate(20); } catch (e) {}
  $('kvChart').classList.add('tapped'); setTimeout(() => { $('kvChart').classList.remove('tapped'); go(1); tapLock = false; }, 160);
});
$('kvMinus').onclick = () => { S.done = Math.max(0, S.done - 1); save(); renderKnit(); };
$('kvPlus').onclick = () => { S.done++; save(); renderKnit(); };
{ let wl = null; const btn = $('wake');
  const set = (on, txt) => { btn.textContent = txt || (on ? 'Pantalla encendida: sí' : 'Pantalla encendida: no'); btn.setAttribute('aria-pressed', on); btn.style.borderColor = on ? 'var(--acc)' : ''; };
  const req = async () => { try { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { if (wl) set(false); }); set(true); } catch (e) { wl = null; set(false, 'No disponible aquí'); } };
  btn.onclick = async () => { if (wl) { const w = wl; wl = null; await w.release(); set(false); } else await req(); };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && btn.getAttribute('aria-pressed') === 'true' && !wl) req(); });
  if (!('wakeLock' in navigator)) set(false, 'Pantalla: no disponible'); }

/* ---------- Vistas y eventos ---------- */
function setView(v) {
  S.view = v; document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  document.querySelectorAll('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + v)); save();
  if (v === 'diccionario') renderDict(); if (v === 'identificar') renderWiz(W.path.length ? null : 'start');
}
document.querySelectorAll('nav button').forEach(b => b.onclick = () => { setView(b.dataset.v); window.scrollTo(0, 0); });
document.querySelectorAll('#tech button').forEach(b => b.onclick = () => { S.tech = b.dataset.t; S.cur = 0; renderAll(); });
document.querySelectorAll('#dtech button').forEach(b => b.onclick = () => { DT = b.dataset.t; renderDict(); });
$('q').oninput = renderDict;
$('theme').onclick = () => { S.theme = S.theme === 'dark' ? 'light' : 'dark'; renderAll(); if (S.view === 'diccionario') renderDict(); };
let tmr; $('txt').oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => { S.text = $('txt').value; S.name = ''; renderAll(); }, 250); };
$('castOn').oninput = () => { S.castOn = $('castOn').value; renderAll(); };
$('terms').onchange = () => { S.terms = $('terms').value; renderAll(); };
$('turn').onchange = () => { S.turn = $('turn').value; renderAll(); };
$('print').onclick = () => window.print();
const projJSON = () => JSON.stringify({ app: 'puntada', v: 1, tech: S.tech, castOn: S.castOn, terms: S.terms, turn: S.turn, text: S.text, cur: S.cur, done: S.done }, null, 2);
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(projJSON()); $('copy').textContent = 'Copiado'; } catch (e) { $('copy').textContent = 'No se pudo copiar'; } setTimeout(() => { $('copy').textContent = 'Copiar proyecto'; }, 1800); };
$('save').onclick = () => {
  const blob = new Blob([projJSON()], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'proyecto-puntada.json'; a.click(); URL.revokeObjectURL(a.href);
};
$('open').onchange = ev => {
  const f = ev.target.files[0]; if (!f) return; const rd = new FileReader();
  rd.onload = () => { try { const d = JSON.parse(rd.result); ['tech', 'castOn', 'terms', 'turn', 'text', 'cur', 'done'].forEach(k => { if (d[k] != null) S[k] = d[k]; }); syncInputs(); renderAll(); } catch (e) { $('summary').insertAdjacentHTML('afterbegin', '<span class="chip bad">No se pudo leer el proyecto</span>'); } };
  rd.readAsText(f);
};
document.addEventListener('keydown', e => { if (S.view !== 'analizar' || /TEXTAREA|INPUT|SELECT/.test(document.activeElement.tagName)) return; if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
function syncInputs() { $('txt').value = S.text; $('castOn').value = S.castOn; $('terms').value = S.terms; $('turn').value = S.turn; }
let framed = false; try { framed = window.self !== window.top; } catch (e) { framed = true; }
if (framed) { $('save').style.display = 'none'; $('print').style.display = 'none'; $('open').closest('label').title = 'Abre un proyecto guardado'; }
syncInputs(); renderAll(); setView(S.view || 'analizar');
