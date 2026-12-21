// Each pair tests the same construction in two distinct contexts.
const taller11 = {
it:[
['Destinos','Con ciudades usá a y con países, in.','Vivo ___ Roma.','a','Abito ___ Italia.','in'],
['Movimiento en pasado','Andare y tornare usan essere. El participio concuerda con el sujeto.','Ieri Giulia è ___ a casa. (tornare)','tornata','Le ragazze sono ___ al cinema. (andare)','andate'],
['Hipótesis','Con se y un imperfecto de subjuntivo, expresá la consecuencia con el condicional presente.','Se avessi tempo, ___ di più. (leggere, io)','leggerei','Se fossimo liberi, ___ con voi. (partire, noi)','partiremmo'],
['Concesión','Benché y sebbene introducen una concesión con subjuntivo. Usá el presente.','Benché ___ tardi, resto. (essere)','sia','Sebbene ___ poco tempo, ci aiutano. (avere, loro)','abbiano'],
['Anterioridad','Una duda en pasado sobre un hecho anterior pide el trapassato congiuntivo.','Dubitavo che Lea ___ già partita. (essere)','fosse','Temevo che loro ___ già firmato. (avere)','avessero'],
['Concesión hipotética','En el registro formal, usá pure tras el subjuntivo para admitir una hipótesis sin aceptar su conclusión.','Fosse ___ vero, non cambierebbe nulla. (pure / però)','pure','Ammettiamo ___ che sia così, resta il problema dei costi. (pure / bensì)','pure']],
fr:[
['Artículos','En singular usá le o la según el género y elidí ante vocal.','Voici ___ gare. (le / la)','la','Voici ___ musée. (le / la)','le'],
['Pasado compuesto','Con aller y partir usá être y hacé concordar el participio.','Elles sont ___ hier. (partir)','parties','Léa est ___ au marché. (aller)','allée'],
['Relativos','Qui funciona como sujeto y que como objeto directo.','Le train ___ arrive est plein.','qui','Le livre ___ tu lis est rare.','que'],
['Concesión','Bien que se construye con subjuntivo. Usá el presente.','Bien que je ___ fatigué, je reste. (être)','sois','Bien qu’ils ___ raison, on hésite. (avoir)','aient'],
['Hipótesis pasada','Con si y plus-que-parfait, formá la consecuencia pasada con el auxiliar en condicional y el participio.','Si tu avais appelé, je ___ plus tôt. (venir, hablante femenina)','serais venue','Si nous avions su, nous ___ autrement. (agir)','aurions agi'],
['Restricción formal','Ne… que restringe. En ne serait-ce que y ne fût-ce que se admite un mínimo como motivo suficiente.','Venez, ne serait-ce ___ pour écouter. (que / pas)','que','Il faut répondre, ne ___-ce que par politesse. (être, subjonctif imparfait)','fût']],
en:[
['Presente de be','Usá am con I y are con you, we o they.','I ___ at home. (be, sin contraer)','am','We ___ ready. (be)','are'],
['Pasado irregular','En una afirmación usá el pasado. Después de did recuperá la forma base.','I ___ home yesterday. (go)','went','Did you ___ home? (go)','go'],
['Duración','Usá since para el punto de inicio y for para el intervalo.','I have lived here ___ May.','since','She has worked here ___ six years.','for'],
['Hipótesis pasada','Para imaginar un resultado pasado usá would have y el participio.','If I had known, I would have ___ earlier. (leave)','left','We would have ___ if you had asked. (come)','come'],
['Inversión enfática','Tras un adverbio negativo inicial, anteponé el auxiliar al sujeto.','Never ___ I seen such chaos. (present perfect)','have','Rarely ___ she speak in public. (present simple)','does'],
['Correlación formal','Con anterioridad inmediata, no sooner se combina con than y scarcely con when o before.','No sooner had we agreed ___ the terms changed.','than','Scarcely had she spoken ___ the room fell silent.','when|before']],
de:[
['Presente','Con ich usá la terminación -e y con wir el infinitivo en estos verbos regulares.','Ich ___ in Berlin. (wohnen)','wohne','Wir ___ Deutsch. (lernen)','lernen'],
['Ubicación y destino','Con in, la ubicación lleva dativo y el destino acusativo. Usá artículo definido.','Ich bin in ___ Schule.','der','Ich gehe in ___ Schule.','die'],
['Subordinadas','Después de weil o obwohl colocá el verbo conjugado al final.','Ich bleibe, weil ich Zeit ___. (haben)','habe','Sie kommt, obwohl sie müde ___. (sein)','ist'],
['Deseo irreal','El Konjunktiv II expresa situaciones imaginadas.','Wenn ich mehr Zeit ___, würde ich lesen. (haben)','hätte','Wenn sie hier ___, würde sie helfen. (sein, singular)','wäre'],
['Discurso indirecto','El Konjunktiv I permite atribuir una afirmación sin respaldarla.','Er sagt, er ___ krank. (sein, Konjunktiv I)','sei','Sie erklärt, sie ___ Beweise. (haben, Konjunktiv I)','habe'],
['Pasiva hipotética','En la pasiva irreal de pasado usá wäre más participio y worden. Con un modal usá el doble infinitivo.','Der Schaden wäre vermieden ___. (werden)','worden','Man hätte den Schaden vermeiden ___. (können)','können']],
pt:[
['Ser y estar','Usá ser para el origen y estar para una ubicación temporal.','Eu ___ de Lisboa. (ser)','sou','Agora eu ___ em casa. (estar)','estou'],
['Contracciones','Combiná em con el artículo definido o o a.','Estou ___ mercado. (em + o)','no','Estamos ___ praia. (em + a)','na'],
['Futuro do conjuntivo','Después de quando, para una acción futura usá el futuro do conjuntivo.','Quando eu ___ tempo, vou ligar. (ter)','tiver','Quando nós ___ a Lisboa, vamos visitar a Ana. (ir)','formos'],
['Infinitivo personal','Cuando el infinitivo tiene sujeto explícito propio, marcá la persona.','É melhor nós ___ cedo. (sair)','sairmos','Antes de eles ___, avisa-me. (chegar)','chegarem'],
['Hipótesis pasada','Para una condición que ya no se cumplió usá el compuesto con tivesse y el participio.','Se eu tivesse ___, teria ficado. (saber)','sabido','Se eles tivessem ___ antes, teriam entrado. (vir)','vindo'],
['Concesión formal','Por mais que admite un obstáculo sin cambiar la conclusión. Completá con el presente do conjuntivo.','Por mais que se ___ o prazo, o problema persiste. (alargar)','alargue','Por mais que os dados ___ o contrário, a tese resiste. (sugerir)','sugiram']]
}
