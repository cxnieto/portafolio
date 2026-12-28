const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-NMITp0Zd.js","./main-C3HRtDBX.css"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,n)=>{let r=Object.setPrototypeOf({},null);for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n&1||t(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},c=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},l=(n,r,o)=>(o=n==null?{}:e(i(n)),c(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var u='# Hola, aldea\nUn programa de C++ empieza en `int main()`. Lo que va entre sus llaves se ejecuta en orden, y cada instrucción termina en `;`.\n`std::cout << "texto"` escribe en la pantalla y `"\\n"` salta de línea. Para usarlo hace falta `#include <iostream>`.\nC++ se **compila**: primero se traduce entero, y si algo está mal escrito no llega a correr.\n```example\n#include <iostream>\n\nint main() {\n    std::cout << "Bienvenido al Gremio\\n";\n    std::cout << "Hoy reparamos la campana\\n";\n}\n```\n\n## predict El salto de línea\n```code\n#include <iostream>\n\nint main() {\n    std::cout << "Ding";\n    std::cout << "Dong\\n";\n    std::cout << "Fin\\n";\n}\n```\n```why\nSin `\\n`, lo siguiente sale pegado: `DingDong`. Después sí hay salto.\n```\n## complete La campana muda\n```code\n#include <[[iostream]]>\n\nint main() {\n    std::[[cout]] << "Ding\\n"[[;]]\n}\n```\n## write Tu primer saludo\nHaz que el programa escriba dos líneas, exactamente así:\n`Hola, aldea`\n`Soy aprendiz`\n```starter\n#include <iostream>\n\nint main() {\n    \n}\n```\n```solution\n#include <iostream>\n\nint main() {\n    std::cout << "Hola, aldea\\n";\n    std::cout << "Soy aprendiz\\n";\n}\n```\n```tests\n> => Hola, aldea\\nSoy aprendiz\n```\n```hints\n- Lo que escribe en la pantalla es `std::cout`, con dos flechas `<<`.\n- Una instrucción por línea, y `"\\n"` al final de cada texto.\n- `std::cout << "Hola, ...\\n";`\n```\n```mistakes\nerr~expected .;|expected .}. | Falta un punto y coma | C++ no usa el final de la línea para saber dónde termina una instrucción. | Pon `;` al final de cada una.\nerr~cout. was not declared | Falta std:: | `cout` vive dentro de `std`. | Escribe `std::cout`.\n* | Las líneas salieron pegadas | `std::cout` no salta de línea por su cuenta. | Termina cada texto con `\\n`.\n```\n```why\nEl compilador revisó todo antes de ejecutar la primera línea.\n```\n\n# Cofres con nombre\nEn C++ cada variable tiene un **tipo** fijo: `int` para enteros, `double` para decimales, `bool` para verdadero o falso y `std::string` para textos.\nSe declara así: `int oro = 50;`. Después puede cambiar de valor, pero no de tipo.\n```example\n#include <iostream>\n#include <string>\n\nint main() {\n    int oro = 50;\n    std::string heroe = "Lía";\n    oro = 80;\n    std::cout << heroe << " tiene " << oro << "\\n";\n}\n```\n\n## predict El cofre reemplazado\n```code\n#include <iostream>\n\nint main() {\n    int vidas = 3;\n    int pociones = 2;\n    vidas = 5;\n    std::cout << vidas << " " << pociones << "\\n";\n}\n```\n```why\n`vidas = 5` reemplaza el 3. El tipo solo se escribe la primera vez.\n```\n## parsons Ordena el inventario\nOrdena las líneas para que escriba `12` y luego `7`.\n```code\n#include <iostream>\nint main() {\n    int flechas = 12;\n    std::cout << flechas << "\\n";\n    flechas = 7;\n    std::cout << flechas << "\\n";\n}\n```\n## write El cartel del héroe\nCrea `nombre` con `"Lía"` y `nivel` con `4`, cada uno con su tipo.\nDespués escribe `Lía, nivel 4` usando las variables.\n```starter\n#include <iostream>\n#include <string>\n\nint main() {\n    \n}\n```\n```solution\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre = "Lía";\n    int nivel = 4;\n    std::cout << nombre << ", nivel " << nivel << "\\n";\n}\n```\n```tests\n> => Lía, nivel 4\n```\n```rules\nrequire std::string \\w+ :: Guarda el nombre en un `std::string`.\nrequire int nivel :: Guarda el nivel en un `int`.\n```\n```hints\n- El tipo va delante del nombre: texto o entero.\n- `<<` encadena textos y variables en la misma línea.\n- `std::cout << nombre << ", nivel " << ...`\n```\n```mistakes\nerr~was not declared | El nombre no existe | Una variable sin tipo no está declarada. | Escribe `int nivel = 4;`.\ncode~"nombre"|"nivel" | Con comillas es otra cosa | Entre comillas es la palabra, no lo que hay en el cofre. | Quita las comillas.\n```\n```why\nEl compilador sabe el tipo de cada variable y avisa antes de correr si la usas mal.\n```\n\n# ¡Golpe al slime!\n`+`, `-`, `*` y `/` calculan. Entre dos `int`, `/` corta los decimales: `7 / 2` es 3. `%` da lo que sobra.\nPara tener decimales, uno de los dos debe ser `double`: `7.0 / 2`.\n```example\n#include <iostream>\n\nint main() {\n    int ataque = 10, defensa = 4;\n    std::cout << ataque - defensa << "\\n";\n    std::cout << 17 / 5 << " y sobran " << 17 % 5 << "\\n";\n    std::cout << 17.0 / 5 << "\\n";\n}\n```\n\n## predict División entera\n```code\n#include <iostream>\n\nint main() {\n    std::cout << 9 / 2 * 2 << "\\n";\n    std::cout << 9 / 2.0 << "\\n";\n}\n```\n```why\n`9 / 2` es 4, y por 2 da 8. Con `2.0` la división ya es decimal: 4.5.\n```\n## complete Reparte las monedas\nHay 23 monedas para 4 aventureros.\n```code\n#include <iostream>\n\nint main() {\n    int monedas = 23;\n    std::cout << monedas [[/]] 4 << "\\n";\n    std::cout << monedas [[%]] 4 << "\\n";\n}\n```\n## fix La media que miente\nLa media de 3 y 4 debe ser `3.5`, pero el programa escribe `3`. Arréglalo sin cambiar los tipos de `a` y `b`.\n```starter\n#include <iostream>\n\nint main() {\n    int a = 3, b = 4;\n    double media = (a + b) / 2;\n    std::cout << media << "\\n";\n}\n```\n```solution\n#include <iostream>\n\nint main() {\n    int a = 3, b = 4;\n    double media = (a + b) / 2.0;\n    std::cout << media << "\\n";\n}\n```\n```tests\n> => 3.5\n```\n```rules\nrequire int a = 3, b = 4 :: Deja `a` y `b` como están.\nforbid = 3\\.5 :: Calcula la media, no la escribas.\n```\n```hints\n- `media` es `double`, pero ¿cuándo se cortan los decimales?\n- La división ocurre entre dos enteros antes de guardarse.\n- Divide entre `2.0`.\n```\n```mistakes\ncode~a \\+ b / 2\\.0 | El orden de las cuentas | Sin paréntesis primero se divide `b`. | Escribe `(a + b) / 2.0`.\ncode~double\\)?\\(?\\(a \\+ b\\) / 2\\) | Convertiste tarde | El resultado ya perdió los decimales. | Convierte uno de los dos lados antes de dividir.\n```\n```why\nBasta con que un lado sea `double` para que toda la división lo sea.\n```\n\n# Pociones en la balanza\n`const` marca lo que no debe cambiar: el compilador no te deja modificarlo.\n`auto` deja que el compilador ponga el tipo según el valor.\nConvertir se escribe `static_cast<int>(3.9)`, que da 3.\n```example\n#include <iostream>\n\nint main() {\n    const int maximo = 100;\n    auto peso = 2.5;\n    std::cout << maximo * peso << "\\n";\n    std::cout << static_cast<int>(peso) << "\\n";\n}\n```\n\n## predict Tipos escondidos\n```code\n#include <iostream>\n\nint main() {\n    auto a = 7;\n    auto b = 7.0;\n    std::cout << a / 2 << " " << b / 2 << "\\n";\n}\n```\n```why\n`a` es `int`, así que su división corta. `b` es `double` y conserva el .5.\n```\n## complete El límite del frasco\n```code\n#include <iostream>\n\nint main() {\n    [[const]] int limite = 50;\n    [[auto]] gotas = 49.9;\n    std::cout << static_cast<[[int]]>(gotas) << " de " << limite << "\\n";\n}\n```\n## write Porcentaje de vida\nCon las variables dadas, escribe el porcentaje de vida como entero: `37%`.\n```starter\n#include <iostream>\n\nint main() {\n    const int vida = 45;\n    const int maximo = 120;\n}\n```\n```solution\n#include <iostream>\n\nint main() {\n    const int vida = 45;\n    const int maximo = 120;\n    std::cout << vida * 100 / maximo << "%\\n";\n}\n```\n```tests\n> => 37%\n```\n```rules\nforbid << 37|"37 :: Calcula el porcentaje con las variables.\n```\n```hints\n- Un porcentaje es la parte entre el total, por 100.\n- Con enteros, el orden importa: `45 / 120` ya es 0.\n- Multiplica antes de dividir.\n```\n```mistakes\ncode~vida / maximo \\* 100 | Dividiste primero | `45 / 120` entre enteros es 0, y 0 por 100 sigue siendo 0. | Escribe `vida * 100 / maximo`.\nerr~read-only|const | Intentaste cambiar una constante | `const` lo prohíbe. | Usa el resultado directamente, sin guardarlo en `vida`.\n```\n```why\nMultiplicar primero conserva la precisión sin usar decimales.\n```\n\n# La taberna | respiro\n`std::string` guarda textos. `+` los une, `.size()` cuenta y `std::to_string(5)` convierte un número en texto.\n`std::stoi("5")` hace lo contrario.\n```example\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string cliente = "Bruno";\n    std::string cuenta = cliente + " paga " + std::to_string(2 * 5);\n    std::cout << cuenta << "\\n";\n}\n```\n\n## predict Texto o número\n```code\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string a = "5";\n    std::cout << a + a << "\\n";\n    std::cout << std::stoi(a) + 5 << "\\n";\n}\n```\n```why\nEntre textos, `+` los pega. `stoi` convierte el texto en número, y entonces suma.\n```\n## complete El menú del día\n```code\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string plato = "guiso";\n    int precio = 9;\n    std::string cartel = plato [[+]] ": " + std::[[to_string]](precio);\n    std::cout << cartel << "\\n";\n}\n```\n## write El recibo\nCon las variables dadas, escribe exactamente: `Lía compró 3 pociones por 36 monedas`.\n```starter\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre = "Lía";\n    int pociones = 3;\n    int precio = 12;\n}\n```\n```solution\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre = "Lía";\n    int pociones = 3;\n    int precio = 12;\n    std::cout << nombre << " compró " << pociones << " pociones por " << pociones * precio << " monedas\\n";\n}\n```\n```tests\n> => Lía compró 3 pociones por 36 monedas\n```\n```rules\nforbid 36 :: Calcula el total con `pociones * precio`.\n```\n```hints\n- `<<` acepta textos, variables y cuentas.\n- Pon los espacios dentro de los textos.\n- `<< " compró " << pociones << ...`\n```\n```mistakes\nerr~no match for .operator+|invalid operands | No se puede sumar así | `+` entre un texto y un número no existe. | Encadena con `<<`, o convierte con `std::to_string`.\n* | Revisa los espacios | `std::cout` no agrega espacios por su cuenta. | Escríbelos dentro de las comillas.\n```\n```why\nEncadenar con `<<` evita convertir los números a mano.\n```\n\n# El herrero pregunta\n`std::cin >> variable` lee lo que se escribe y lo convierte al tipo de la variable.\nSe detiene en cada espacio o salto de línea. Para una línea entera se usa `std::getline(std::cin, texto)`.\n```example\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre;\n    int filo;\n    std::cin >> nombre >> filo;\n    std::cout << nombre << ": " << filo + 5 << "\\n";\n}\n```\n```stdin\nLía 20\n```\n\n## predict Hasta el espacio\nSe recibe `Lía la Valiente`.\n```code\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre;\n    std::cin >> nombre;\n    std::cout << nombre << "\\n";\n}\n```\n```stdin\nLía la Valiente\n```\n```why\n`>>` se detiene en el primer espacio. `getline` habría leído la línea completa.\n```\n## parsons El encargo\nSe reciben un material y una cantidad.\n```code\n#include <iostream>\n#include <string>\nint main() {\n    std::string material;\n    int cantidad;\n    std::cin >> material >> cantidad;\n    std::cout << material << ": " << cantidad * 4 << "\\n";\n}\n```\n```stdin\nhierro 5\n```\n## write Precio de la armadura\nLee dos enteros: el peso y el precio por kilo. Escribe el precio total.\n```starter\n#include <iostream>\n\nint main() {\n    \n}\n```\n```solution\n#include <iostream>\n\nint main() {\n    int peso, precio;\n    std::cin >> peso >> precio;\n    std::cout << peso * precio << "\\n";\n}\n```\n```tests\n> 10\\n3 => 30\n> 7 8 => 56\n> 0\\n50 => 0\n```\n```hints\n- Declara las dos variables antes de leerlas.\n- Una sola línea puede leer las dos.\n- `std::cin >> peso >> precio;`\n```\n```mistakes\ncode~cin << | Las flechas al revés | `>>` va desde la entrada hacia la variable. | Escribe `std::cin >> peso`.\nerr~was not declared | Falta declararla | `cin` necesita un cofre que ya exista. | Escribe antes `int peso, precio;`.\n```\n```why\n`>>` ya convierte a `int`, y por eso no hace falta `stoi`.\n```\n\n# Ensayo: piezas del daño\n`<algorithm>` trae `std::max(a, b)` y `std::min(a, b)`. Los dos valores deben tener el mismo tipo.\n`<cmath>` trae `std::round`, `std::sqrt` y `std::abs`.\n```example\n#include <algorithm>\n#include <cmath>\n#include <iostream>\n\nint main() {\n    std::cout << std::max(1, 4 - 9) << "\\n";\n    std::cout << std::round(7.86) << "\\n";\n}\n```\n\n## predict Límites\n```code\n#include <algorithm>\n#include <iostream>\n\nint main() {\n    int vida = 5 - 12;\n    std::cout << std::max(0, vida) << "\\n";\n    std::cout << std::min(100, 80 + 35) << "\\n";\n}\n```\n```why\nLa vida no baja de 0 y la energía no pasa de 100.\n```\n## complete Golpe crítico\n```code\n#include <iostream>\n\nint main() {\n    int ataque = 15;\n    int critico = static_cast<[[int]]>(ataque * [[1.5]]);\n    std::cout << "Crítico: " << critico << "\\n";\n}\n```\n## write Daño mínimo\nLee ataque y defensa. El daño es ataque menos defensa, pero **siempre es al menos 1**. Escríbelo.\n```starter\n#include <iostream>\n\nint main() {\n    int ataque, defensa;\n    std::cin >> ataque >> defensa;\n}\n```\n```solution\n#include <algorithm>\n#include <iostream>\n\nint main() {\n    int ataque, defensa;\n    std::cin >> ataque >> defensa;\n    std::cout << std::max(1, ataque - defensa) << "\\n";\n}\n```\n```tests\n> 10 4 => 6\n> 5 5 => 1\n> 3 20 => 1\n```\n```hints\n- Hay una función que se queda con el mayor de dos números.\n- El daño es el mayor entre 1 y la resta. Recuerda su `#include`.\n- `std::max(1, ...)`\n```\n```mistakes\ncode~std::min | min hace lo contrario | `min(1, 6)` se queda con el menor. | Usa `std::max`.\nfail=2 | El golpe no hizo nada | La resta es 0, y el daño debe ser al menos 1. | Compárala con 1 usando `std::max`.\n```\n```why\n`std::max` devuelve el mayor de los dos sin escribir ningún `if`.\n```\n\n# Jefe: Calculadora de daño | jefe\nLa máquina que calcula el daño del Gremio dejó de funcionar.\n\n## boss Calculadora de daño\nLee: nombre, ataque, defensa del enemigo y vida del enemigo.\nEl daño es `ataque * 2 - defensa`, y es al menos 1. La vida que queda no baja de 0.\nEscribe dos líneas:\n`Lía hace 14 de daño`\n`Vida restante: 6`\n```starter\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre;\n}\n```\n```solution\n#include <algorithm>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string nombre;\n    int ataque, defensa, vida;\n    std::cin >> nombre >> ataque >> defensa >> vida;\n    const int dano = std::max(1, ataque * 2 - defensa);\n    std::cout << nombre << " hace " << dano << " de daño\\n";\n    std::cout << "Vida restante: " << std::max(0, vida - dano) << "\\n";\n}\n```\n```tests\n> Lía\\n10\\n6\\n20 => Lía hace 14 de daño\\nVida restante: 6\n> Bruno\\n3\\n50\\n10 => Bruno hace 1 de daño\\nVida restante: 9\n> Tomo\\n30\\n0\\n25 => Tomo hace 60 de daño\\nVida restante: 0\n```\n```hints\n- Lee los cuatro datos antes de calcular.\n- Guarda el daño en una constante: lo usas dos veces.\n- `const int dano = std::max(1, ataque * 2 - defensa);`\n```\n```mistakes\nfail=3 && code~Vida | La vida bajó de cero | 25 menos 60 es −35. | Limítala con `std::max(0, ...)`.\nfail=2 | Falta el daño mínimo | Con mucha defensa la cuenta da negativo. | Usa `std::max(1, ...)`.\n```\n```why\n`const` deja claro que el daño se calcula una vez y no cambia.\n```\n',d='# El desvío\n`if (condición) { ... }` ejecuta el bloque solo si la condición es cierta. Los paréntesis son obligatorios, y las llaves marcan el bloque.\nPara comparar: `==`, `!=`, `<`, `>`, `<=`, `>=`. Cuidado: `=` guarda, `==` compara.\n```example\n#include <iostream>\n\nint main() {\n    int vida = 20;\n    if (vida < 30) {\n        std::cout << "¡Toma una poción!\\n";\n    }\n    std::cout << "Sigues caminando\\n";\n}\n```\n\n## predict Sin llaves\n```code\n#include <iostream>\n\nint main() {\n    int oro = 5;\n    if (oro > 10)\n        std::cout << "rico\\n";\n        std::cout << "sales\\n";\n}\n```\n```why\nSin llaves, el `if` solo abarca la primera instrucción. La sangría no cuenta en C++.\n```\n## complete El guardia\n```code\n#include <iostream>\n\nint main() {\n    int nivel = 5;\n    if [[(]]nivel [[>=]] 5) {\n        std::cout << "Puedes pasar\\n";\n    }\n}\n```\n## write Alarma de vida\nLee la vida. Si es menor que 10 escribe `¡Peligro!`. Después, siempre, `Fin del turno`.\n```starter\n#include <iostream>\n\nint main() {\n    int vida;\n    std::cin >> vida;\n}\n```\n```solution\n#include <iostream>\n\nint main() {\n    int vida;\n    std::cin >> vida;\n    if (vida < 10) {\n        std::cout << "¡Peligro!\\n";\n    }\n    std::cout << "Fin del turno\\n";\n}\n```\n```tests\n> 5 => ¡Peligro!\\nFin del turno\n> 50 => Fin del turno\n> 10 => Fin del turno\n```\n```hints\n- Solo una de las dos líneas depende de la vida.\n- La otra va después de la llave de cierre.\n- `if (vida < 10) {`\n```\n```mistakes\ncode~if \\([^)]*\\); | Un punto y coma traicionero | `if (...);` termina ahí mismo, y el bloque corre siempre. | Quita el `;` después del paréntesis.\nfail=3 | El límite no entra | "Menor que 10" no incluye el 10. | Usa `<`.\n```\n```why\nCon llaves siempre queda claro qué pertenece al `if`.\n```\n\n# Dos caminos\n`else` corre cuando la condición es falsa, y `else if` prueba otra. Solo se ejecuta la primera rama cierta.\n```example\n#include <iostream>\n\nint main() {\n    int puntos = 75;\n    if (puntos >= 90) {\n        std::cout << "Oro\\n";\n    } else if (puntos >= 70) {\n        std::cout << "Plata\\n";\n    } else {\n        std::cout << "Bronce\\n";\n    }\n}\n```\n\n## predict La primera que acierta\n```code\n#include <iostream>\n\nint main() {\n    int frio = 12;\n    if (frio > 5) std::cout << "capa\\n";\n    else if (frio > 10) std::cout << "abrigo\\n";\n    else std::cout << "nada\\n";\n}\n```\n```why\n12 también es mayor que 10, pero la primera condición ya acertó.\n```\n## parsons La puerta mágica\n```code\n#include <iostream>\n#include <string>\nint main() {\n    std::string palabra;\n    std::cin >> palabra;\n    if (palabra == "luna") {\n        std::cout << "Se abre\\n";\n    } else {\n        std::cout << "Sigue cerrada\\n";\n    }\n}\n```\n```stdin\nluna\n```\n## write ¿Alcanza el oro?\nLee el oro y el precio. Si alcanza: `Comprado. Te quedan N`. Si no: `Te faltan N`.\n```starter\n#include <iostream>\n\nint main() {\n    int oro, precio;\n    std::cin >> oro >> precio;\n}\n```\n```solution\n#include <iostream>\n\nint main() {\n    int oro, precio;\n    std::cin >> oro >> precio;\n    if (oro >= precio) {\n        std::cout << "Comprado. Te quedan " << oro - precio << "\\n";\n    } else {\n        std::cout << "Te faltan " << precio - oro << "\\n";\n    }\n}\n```\n```tests\n> 50 30 => Comprado. Te quedan 20\n> 10 25 => Te faltan 15\n> 40 40 => Comprado. Te quedan 0\n```\n```hints\n- Hay dos finales y siempre ocurre uno.\n- Resta en el orden que toca en cada rama.\n- `if (oro >= precio) {`\n```\n```mistakes\nfail=3 | Con el dinero exacto también compras | `>` deja fuera el empate. | Usa `>=`.\nfail=2 | La resta salió al revés | Lo que falta es el precio menos el oro. | Usa `precio - oro`.\n```\n```why\n`>=` incluye el caso exacto.\n```\n\n# El árbol que habla\n`switch` compara un entero o un `char` con varios casos. Cada `case` necesita su `break`: sin él, sigue con el siguiente.\n`default` es lo que pasa si no coincide ninguno.\n```example\n#include <iostream>\n\nint main() {\n    char orden = \'n\';\n    switch (orden) {\n        case \'n\': std::cout << "Norte\\n"; break;\n        case \'s\': std::cout << "Sur\\n"; break;\n        default: std::cout << "No entiendo\\n";\n    }\n}\n```\n\n## predict El break olvidado\n```code\n#include <iostream>\n\nint main() {\n    int piso = 1;\n    switch (piso) {\n        case 1: std::cout << "uno\\n";\n        case 2: std::cout << "dos\\n"; break;\n        case 3: std::cout << "tres\\n";\n    }\n}\n```\n```why\nEl caso 1 no tiene `break`, así que cae en el 2 y también lo ejecuta.\n```\n## complete Un switch seguro\n```code\n#include <iostream>\n\nint main() {\n    int runa = 9;\n    switch (runa) {\n        case 1: std::cout << "fuego\\n"; [[break]];\n        case 2: std::cout << "hielo\\n"; break;\n        [[default]]: std::cout << "desconocida\\n";\n    }\n}\n```\n## write Órdenes del explorador\nLee un carácter: `n` escribe `Norte`, `s` escribe `Sur`, `e` y `o` escriben `Camino cerrado`. Con otro, `No entiendo`. Usa `switch`.\n```starter\n#include <iostream>\n\nint main() {\n    char orden;\n    std::cin >> orden;\n}\n```\n```solution\n#include <iostream>\n\nint main() {\n    char orden;\n    std::cin >> orden;\n    switch (orden) {\n        case \'n\': std::cout << "Norte\\n"; break;\n        case \'s\': std::cout << "Sur\\n"; break;\n        case \'e\':\n        case \'o\': std::cout << "Camino cerrado\\n"; break;\n        default: std::cout << "No entiendo\\n";\n    }\n}\n```\n```tests\n> n => Norte\n> s => Sur\n> e => Camino cerrado\n> o => Camino cerrado\n> x => No entiendo\n```\n```rules\nrequire \\bswitch\\b :: Esta vez practica `switch`.\n```\n```hints\n- Un `char` va entre comillas simples.\n- Dos casos con el mismo resultado se escriben uno debajo del otro, sin `break` en medio.\n- `case \'e\': case \'o\': ...`\n```\n```mistakes\nerr~could not convert|duplicate case|narrowing | Comillas dobles | `"n"` es un texto y `\'n\'` es un carácter. | Usa comillas simples.\nfail=1 | Se ejecutó de más | Sin `break`, cae en los casos siguientes. | Termina cada caso con `break;`.\n```\n```why\nDejar caer un caso en otro solo es útil cuando los dos hacen lo mismo.\n```\n\n# La hoguera | respiro\n`&&` pide las dos cosas, `||` pide al menos una y `!` da la vuelta.\nEl operador ternario elige un valor: `condición ? si : no`.\n```example\n#include <iostream>\n#include <string>\n\nint main() {\n    bool lena = true, lluvia = false;\n    std::string estado = (lena && !lluvia) ? "arde" : "apagada";\n    std::cout << estado << "\\n";\n}\n```\n\n## predict Rangos\n```code\n#include <iostream>\n\nint main() {\n    int x = 50;\n    std::cout << (x > 10 && x < 20) << "\\n";\n    std::cout << (x < 10 || x > 20) << "\\n";\n}\n```\n```why\nUn `bool` se escribe como 0 o 1. La primera es falsa, la segunda cierta.\n```\n## complete Cabe en el puente\n```code\n#include <iostream>\n\nint main() {\n    int peso = 80;\n    bool pasa = peso >= 10 [[&&]] peso <= 80;\n    std::cout << (pasa [[?]] "cruzas" [[:]] "no") << "\\n";\n}\n```\n## fix El puente que deja pasar a todos\nDebe escribir `cruza` solo si el peso está entre 10 y 80, incluidos. Con 200 también escribe `cruza`. Arréglalo.\n```starter\n#include <iostream>\n\nint main() {\n    int peso;\n    std::cin >> peso;\n    if (10 <= peso <= 80) {\n        std::cout << "cruza\\n";\n    } else {\n        std::cout << "no\\n";\n    }\n}\n```\n```solution\n#include <iostream>\n\nint main() {\n    int peso;\n    std::cin >> peso;\n    if (10 <= peso && peso <= 80) {\n        std::cout << "cruza\\n";\n    } else {\n        std::cout << "no\\n";\n    }\n}\n```\n```tests\n> 200 => no\n> 80 => cruza\n> 9 => no\n> 10 => cruza\n```\n```hints\n- `10 <= peso` da un `bool`, que vale 0 o 1. ¿Con qué se compara después?\n- C++ no entiende rangos: hacen falta dos comparaciones.\n- Únelas con `&&`.\n```\n```mistakes\ncode~\\|\\| | Con || pasa cualquiera | Todo número es mayor que 10 o menor que 80. | Usa `&&`.\nfail=1 | 1 siempre es menor que 80 | `10 <= 200` da 1, y `1 <= 80` es cierto. | Escribe dos comparaciones unidas con `&&`.\n```\n```why\nA diferencia de Python, cada comparación de C++ da un `bool` y ahí termina.\n```\n\n# Lo que falta por mirar\nLos textos se comparan con `==` y por orden alfabético con `<`.\n`&&` y `||` se detienen en cuanto saben la respuesta. Por eso `b != 0 && a / b > 2` nunca divide entre 0.\n```example\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string a = "arco", b = "bota";\n    std::cout << (a < b ? a : b) << " va primero\\n";\n    int personas = 0;\n    std::cout << (personas != 0 && 10 / personas > 2) << "\\n";\n}\n```\n\n## predict No llega a mirar\n```code\n#include <iostream>\n\nbool mira(int n) {\n    std::cout << "miro " << n << "\\n";\n    return n > 2;\n}\n\nint main() {\n    if (mira(1) && mira(5)) std::cout << "los dos\\n";\n    std::cout << "fin\\n";\n}\n```\n```why\n`mira(1)` es falso, así que `&&` ya sabe la respuesta y no llama a `mira(5)`.\n```\n## parsons El mayor de tres\n```code\n#include <iostream>\nint main() {\n    int a, b, c;\n    std::cin >> a >> b >> c;\n    int mayor = a > b ? a : b;\n    mayor = c > mayor ? c : mayor;\n    std::cout << mayor << "\\n";\n}\n```\n```stdin\n4 9 6\n```\n## write ¿Qué triángulo?\nLee tres lados. Si dos lados juntos no superan al tercero: `Imposible`. Si no: `Equilátero`, `Isósceles` o `Escaleno`.\n```starter\n#include <iostream>\n\nint main() {\n    int a, b, c;\n    std::cin >> a >> b >> c;\n}\n```\n```solution\n#include <iostream>\n\nint main() {\n    int a, b, c;\n    std::cin >> a >> b >> c;\n    if (a + b <= c || a + c <= b || b + c <= a) {\n        std::cout << "Imposible\\n";\n    } else if (a == b && b == c) {\n        std::cout << "Equilátero\\n";\n    } else if (a == b || b == c || a == c) {\n        std::cout << "Isósceles\\n";\n    } else {\n        std::cout << "Escaleno\\n";\n    }\n}\n```\n```tests\n> 3 3 3 => Equilátero\n> 5 5 8 => Isósceles\n> 3 4 5 => Escaleno\n> 1 2 9 => Imposible\n> 5 8 5 => Isósceles\n> 1 2 3 => Imposible\n```\n```hints\n- Descarta primero los imposibles.\n- Los tres iguales también tienen dos iguales: pregunta antes por los tres.\n- `if (a + b <= c || ...)`\n```\n```mistakes\ncode~a == b == c | Eso no compara tres | `a == b` da 0 o 1, y luego se compara con `c`. | Escribe `a == b && b == c`.\nfail=5 | Falta una pareja | Los lados iguales pueden ser el primero y el último. | Agrega `a == c`.\n```\n```why\nLos casos más estrictos van primero, igual que en una escalera de rangos.\n```\n\n# Jefe: Piedra, papel o tijera | jefe\nEl guardián del bosque solo deja pasar a quien le gane.\n\n## boss El guardián del bosque\nLee tu jugada y la del guardián: `piedra`, `papel` o `tijera`.\nEscribe `Empate`, `Ganas` o `Pierdes`. Si alguna no existe, `Jugada inválida`.\n```starter\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string tu, guardian;\n    std::cin >> tu >> guardian;\n}\n```\n```solution\n#include <iostream>\n#include <string>\n\nint numero(const std::string& jugada) {\n    if (jugada == "piedra") return 0;\n    if (jugada == "papel") return 1;\n    if (jugada == "tijera") return 2;\n    return -1;\n}\n\nint main() {\n    std::string tu, guardian;\n    std::cin >> tu >> guardian;\n    const int a = numero(tu), b = numero(guardian);\n    if (a < 0 || b < 0) {\n        std::cout << "Jugada inválida\\n";\n    } else if (a == b) {\n        std::cout << "Empate\\n";\n    } else {\n        std::cout << ((a - b + 3) % 3 == 1 ? "Ganas" : "Pierdes") << "\\n";\n    }\n}\n```\n```tests\n> piedra tijera => Ganas\n> papel papel => Empate\n> tijera piedra => Pierdes\n> papel piedra => Ganas\n> tijera papel => Ganas\n> lagarto lagarto => Jugada inválida\n> piedra papel => Pierdes\n```\n```hints\n- Descarta las jugadas que no existen y luego el empate.\n- Solo hay tres formas de ganar. Todo lo demás es perder.\n- `(tu == "piedra" && guardian == "tijera") || ...`\n```\n```mistakes\nfail=6 | Dos lagartos no empatan | La comparación de empate va antes que la de jugada válida. | Revisa primero que las dos existan.\nfail=4,5 | Faltan formas de ganar | El papel gana a la piedra y la tijera gana al papel. | Une las tres con `||`.\n```\n```why\nLa solución usa un truco: con números 0, 1 y 2, cada jugada gana a la anterior. Tres `||` también están bien.\n```\n',f=`# El remo
\`while (condición) { ... }\` repite mientras sea cierta. \`x++\` suma 1 y \`x--\` resta 1.
Algo dentro del bucle debe cambiar la condición.
\`\`\`example
#include <iostream>

int main() {
    int metros = 3;
    while (metros > 0) {
        std::cout << "Faltan " << metros << "\\n";
        metros--;
    }
}
\`\`\`

## predict Remadas
\`\`\`code
#include <iostream>

int main() {
    int fuerza = 10;
    while (fuerza > 4) fuerza -= 3;
    std::cout << fuerza << "\\n";
}
\`\`\`
\`\`\`why
10 baja a 7 y a 4. Con 4 la condición ya es falsa.
\`\`\`
## complete Al menos una vez
\`do { } while (...)\` revisa la condición al final.
\`\`\`code
#include <iostream>

int main() {
    int intentos = 0;
    [[do]] {
        intentos++;
    } [[while]] (intentos < 0);
    std::cout << intentos << "\\n";
}
\`\`\`
## write Cuenta regresiva del cohete
Lee \`n\`. Escribe de \`n\` a 1, uno por línea, y luego \`DESPEGUE!\`.
\`\`\`starter
#include <iostream>

int main() {
    int n;
    std::cin >> n;
}
\`\`\`
\`\`\`solution
#include <iostream>

int main() {
    int n;
    std::cin >> n;
    while (n > 0) {
        std::cout << n << "\\n";
        n--;
    }
    std::cout << "DESPEGUE!\\n";
}
\`\`\`
\`\`\`tests
> 3 => 3\\n2\\n1\\nDESPEGUE!
> 1 => 1\\nDESPEGUE!
> 0 => DESPEGUE!
\`\`\`
\`\`\`hints
- El número baja en cada vuelta.
- Escribe, resta y vuelve a preguntar.
- \`while (n > 0) {\`
\`\`\`
\`\`\`mistakes
code~unsigned|size_t | Un unsigned nunca es negativo | Al restar 1 a cero da la vuelta y vale más de cuatro mil millones. | Usa \`int\`.
code~>= 0 | Se coló el cero | Con \`>= 0\` hay una vuelta de más. | Usa \`n > 0\`.
\`\`\`
\`\`\`why
Con 0 el bucle no empieza, y solo sale el despegue.
\`\`\`

# Piedras en fila
\`for (inicio; condición; paso)\` junta en una línea todo lo que controla el bucle.
\`for (int i = 0; i < 5; i++)\` da 5 vueltas: 0, 1, 2, 3, 4.
\`\`\`example
#include <iostream>

int main() {
    for (int piedra = 1; piedra <= 3; piedra++) {
        std::cout << "Piedra " << piedra << "\\n";
    }
}
\`\`\`

## predict De tres en tres
\`\`\`code
#include <iostream>

int main() {
    for (int i = 2; i < 9; i += 3) std::cout << i << " ";
    std::cout << "\\n";
}
\`\`\`
\`\`\`why
2, 5, 8. El siguiente sería 11, que ya no es menor que 9.
\`\`\`
## parsons Saltos dobles
\`\`\`code
#include <iostream>
int main() {
    int total = 0;
    for (int salto = 2; salto <= 6; salto += 2) {
        total += salto;
    }
    std::cout << total << "\\n";
}
\`\`\`
## write La tabla del barquero
Lee \`n\` y escribe su tabla del 1 al 5: \`4 x 1 = 4\`.
\`\`\`starter
#include <iostream>

int main() {
    int n;
    std::cin >> n;
}
\`\`\`
\`\`\`solution
#include <iostream>

int main() {
    int n;
    std::cin >> n;
    for (int i = 1; i <= 5; i++) {
        std::cout << n << " x " << i << " = " << n * i << "\\n";
    }
}
\`\`\`
\`\`\`tests
> 4 => 4 x 1 = 4\\n4 x 2 = 8\\n4 x 3 = 12\\n4 x 4 = 16\\n4 x 5 = 20
> 0 => 0 x 1 = 0\\n0 x 2 = 0\\n0 x 3 = 0\\n0 x 4 = 0\\n0 x 5 = 0
> 1 => 1 x 1 = 1\\n1 x 2 = 2\\n1 x 3 = 3\\n1 x 4 = 4\\n1 x 5 = 5
\`\`\`
\`\`\`hints
- Cinco líneas casi iguales: solo cambia un número.
- Recorre del 1 al 5, los dos incluidos.
- \`for (int i = 1; i <= 5; i++)\`
\`\`\`
\`\`\`mistakes
code~i < 5 | Falta la última fila | \`i < 5\` se detiene en el 4. | Usa \`i <= 5\`.
code~int i = 0 | Empezaste en cero | Sobra la fila del 0. | Empieza en 1.
\`\`\`
\`\`\`why
Aquí \`<= 5\` se lee mejor que \`< 6\`, porque la tabla llega al 5.
\`\`\`

# El tesoro acumulado
Un **acumulador** se crea antes del bucle y crece dentro.
En C++ una variable sin valor inicial contiene basura: escribe siempre \`int total = 0;\`.
\`\`\`example
#include <iostream>

int main() {
    int n, x, total = 0;
    std::cin >> n;
    for (int i = 0; i < n; i++) {
        std::cin >> x;
        total += x;
    }
    std::cout << total << "\\n";
}
\`\`\`
\`\`\`stdin
3
5 8 2
\`\`\`

## predict El mayor pez
Se recibe \`4 9 6\`.
\`\`\`code
#include <iostream>

int main() {
    int pez, mayor = 0;
    while (std::cin >> pez) {
        if (pez > mayor) mayor = pez;
    }
    std::cout << mayor << "\\n";
}
\`\`\`
\`\`\`stdin
4 9 6
\`\`\`
\`\`\`why
\`std::cin >> pez\` es falso cuando ya no quedan datos, y ahí termina el bucle.
\`\`\`
## complete Contar los grandes
\`\`\`code
#include <iostream>

int main() {
    int grandes [[= 0]];
    for (int pez : {12, 3, 15, 8}) {
        if (pez > 10) grandes[[++]];
    }
    std::cout << grandes << "\\n";
}
\`\`\`
## fix El menor que siempre es cero
Lee \`n\` y \`n\` números, y debe escribir el menor. Siempre escribe 0. Arréglalo. \`n\` es al menos 1.
\`\`\`starter
#include <iostream>

int main() {
    int n, x, menor = 0;
    std::cin >> n;
    for (int i = 0; i < n; i++) {
        std::cin >> x;
        if (x < menor) menor = x;
    }
    std::cout << menor << "\\n";
}
\`\`\`
\`\`\`solution
#include <iostream>

int main() {
    int n, x, menor;
    std::cin >> n >> menor;
    for (int i = 1; i < n; i++) {
        std::cin >> x;
        if (x < menor) menor = x;
    }
    std::cout << menor << "\\n";
}
\`\`\`
\`\`\`tests
> 3\\n5 2 9 => 2
> 1\\n7 => 7
> 2\\n-3 4 => -3
\`\`\`
\`\`\`hints
- Ningún número positivo es menor que 0.
- El primer candidato debe salir de los datos.
- Lee el primero en \`menor\` y recorre los demás.
\`\`\`
\`\`\`mistakes
code~menor = \\d{3,} | Un número grande no basta | Siempre puede llegar uno mayor. | Usa el primer dato, o \`std::numeric_limits<int>::max()\`.
fail=2 | Con un solo dato | El menor es ese mismo. | Empieza con el primero que leas.
\`\`\`
\`\`\`why
Empezar con un valor de los datos funciona para cualquier rango.
\`\`\`

# La corriente tranquila | respiro
\`break\` sale del bucle y \`continue\` salta a la vuelta siguiente.
Un bucle dentro de otro repite el de dentro completo por cada vuelta del de fuera.
\`\`\`example
#include <iostream>

int main() {
    for (int fila = 0; fila < 2; fila++) {
        for (int col = 0; col < 3; col++) std::cout << "~";
        std::cout << "\\n";
    }
}
\`\`\`

## predict Salta y para
\`\`\`code
#include <iostream>

int main() {
    for (int n = 0; n < 6; n++) {
        if (n % 2 == 1) continue;
        if (n == 4) break;
        std::cout << n << " ";
    }
    std::cout << "\\n";
}
\`\`\`
\`\`\`why
Los impares se saltan, y al llegar a 4 termina: quedan 0 y 2.
\`\`\`
## parsons El muelle
\`\`\`code
#include <iostream>
int main() {
    for (int fila = 0; fila < 2; fila++) {
        for (int tabla = 0; tabla < 5; tabla++) {
            std::cout << "=";
        }
        std::cout << "\\n";
    }
}
\`\`\`
## write La cascada
Lee \`n\` y dibuja una escalera de \`#\`: una en la primera línea, dos en la segunda, hasta \`n\`.
\`\`\`starter
#include <iostream>

int main() {
    int n;
    std::cin >> n;
}
\`\`\`
\`\`\`solution
#include <iostream>
#include <string>

int main() {
    int n;
    std::cin >> n;
    for (int fila = 1; fila <= n; fila++) {
        std::cout << std::string(fila, '#') << "\\n";
    }
}
\`\`\`
\`\`\`tests
> 3 => #\\n##\\n###
> 1 => #
> 4 => #\\n##\\n###\\n####
\`\`\`
\`\`\`hints
- La cantidad de \`#\` es el número de la línea.
- Un bucle para las filas y otro, dentro, para los \`#\`.
- \`for (int col = 0; col < fila; col++)\`
\`\`\`
\`\`\`mistakes
code~col < n | Todas iguales | El bucle de dentro debe depender de la fila. | Usa \`col < fila\`.
fail=1 | Revisa el salto de línea | Va después del bucle de dentro, no en cada \`#\`. | Saca el \`"\\n"\` del bucle interior.
\`\`\`
\`\`\`why
\`std::string(fila, '#')\` crea el texto repetido y ahorra el bucle de dentro.
\`\`\`

# El remolino sin fin
Los enteros tienen límite. Un \`int\` llega a unos 2 147 millones. Para más, usa \`long long\`.
Un \`unsigned\` no tiene negativos: \`0u - 1\` da un número enorme. Es la causa clásica de bucles que no terminan.
\`\`\`example
#include <iostream>

int main() {
    unsigned a = 0;
    a--;
    std::cout << a << "\\n";
    long long grande = 3'000'000'000;
    std::cout << grande * 2 << "\\n";
}
\`\`\`

## predict La resta sorpresa
\`\`\`code
#include <iostream>

int main() {
    unsigned int flechas = 2, disparos = 3;
    if (flechas - disparos > 0) std::cout << "sobran\\n";
    else std::cout << "faltan\\n";
}
\`\`\`
\`\`\`why
Entre \`unsigned\`, 2 − 3 no es −1: da la vuelta y vale más de cuatro mil millones.
\`\`\`
## complete Sumar sin desbordar
\`\`\`code
#include <iostream>

int main() {
    [[long long]] total = 0;
    for (int i = 0; i < 3; i++) total += 2'000'000'000;
    std::cout << total << "\\n";
}
\`\`\`
## fix El cohete que nunca despega
Lee \`n\` y escribe de \`n\` a 0. Ahora no termina nunca. Arréglalo.
\`\`\`starter
#include <iostream>

int main() {
    unsigned int n;
    std::cin >> n;
    for (unsigned int i = n; i >= 0; i--) {
        std::cout << i << "\\n";
    }
}
\`\`\`
\`\`\`solution
#include <iostream>

int main() {
    int n;
    std::cin >> n;
    for (int i = n; i >= 0; i--) {
        std::cout << i << "\\n";
    }
}
\`\`\`
\`\`\`tests
> 2 => 2\\n1\\n0
> 0 => 0
> 4 => 4\\n3\\n2\\n1\\n0
\`\`\`
\`\`\`hints
- ¿Cuándo es falso \`i >= 0\` si \`i\` no puede ser negativo?
- Usa un tipo que sí tenga negativos.
- \`for (int i = n; i >= 0; i--)\`
\`\`\`
\`\`\`mistakes
code~i > 0 | Falta el cero | Ahora termina, pero se queda en el 1. | Cambia el tipo y conserva \`>= 0\`.
code~unsigned int i | El contador sigue sin signo | \`i >= 0\` siempre es cierto para un \`unsigned\`. | Usa \`int i\`.
\`\`\`
\`\`\`why
Usa \`int\` para contar hacia atrás. Compilar con \`-Wall -Wextra\` avisa de esta comparación.
\`\`\`

# Jefe: Batalla en el río | jefe
El monstruo del río y tú se golpean por turnos.

## boss Batalla por turnos
Lee: tu vida, tu ataque, la vida del monstruo y su ataque. Golpeas primero.
Tras cada golpe tuyo escribe \`Monstruo: V\`, y tras cada suyo \`Tu vida: V\`. Nada baja de 0.
Cuando alguien llega a 0 termina: escribe \`Ganas\` o \`Pierdes\`.
\`\`\`starter
#include <iostream>

int main() {
    int vida, ataque, monstruo, garra;
    std::cin >> vida >> ataque >> monstruo >> garra;
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <iostream>

int main() {
    int vida, ataque, monstruo, garra;
    std::cin >> vida >> ataque >> monstruo >> garra;
    while (true) {
        monstruo = std::max(0, monstruo - ataque);
        std::cout << "Monstruo: " << monstruo << "\\n";
        if (monstruo == 0) {
            std::cout << "Ganas\\n";
            break;
        }
        vida = std::max(0, vida - garra);
        std::cout << "Tu vida: " << vida << "\\n";
        if (vida == 0) {
            std::cout << "Pierdes\\n";
            break;
        }
    }
}
\`\`\`
\`\`\`tests
> 20 6 15 5 => Monstruo: 9\\nTu vida: 15\\nMonstruo: 3\\nTu vida: 10\\nMonstruo: 0\\nGanas
> 5 1 10 3 => Monstruo: 9\\nTu vida: 2\\nMonstruo: 8\\nTu vida: 0\\nPierdes
> 1 50 50 99 => Monstruo: 0\\nGanas
\`\`\`
\`\`\`hints
- No sabes cuántos turnos habrá: repite hasta que alguien caiga.
- En cada vuelta: golpeas, revisas, te golpean, revisas.
- \`monstruo = std::max(0, monstruo - ataque);\`
\`\`\`
\`\`\`mistakes
fail=3 | Un monstruo vencido no golpea | Al llegar a 0 el combate ya terminó. | Usa \`break\` antes de su turno.
fail=1,2 | Revisa los turnos | La vida se limita a 0 y se escribe tras cada golpe. | Usa \`std::max(0, ...)\`.
\`\`\`
\`\`\`why
Revisar después de cada golpe evita que ataque alguien que ya cayó.
\`\`\`
`,p=`# El primer molde
Una **función** recibe datos y devuelve un resultado: \`int doble(int n) { return n * 2; }\`.
El tipo de delante es el que devuelve. Si no devuelve nada, es \`void\`.
Debe estar escrita antes de usarla, porque el compilador lee de arriba abajo.
\`\`\`example
#include <iostream>

int doble(int n) {
    return n * 2;
}

int main() {
    std::cout << doble(4) + 1 << "\\n";
}
\`\`\`

## predict Llamar y esperar
\`\`\`code
#include <iostream>

int medir(int n) {
    std::cout << "mido\\n";
    return n * 10;
}

int main() {
    std::cout << "empiezo\\n";
    int r = medir(3);
    std::cout << r << "\\n";
}
\`\`\`
\`\`\`why
El código de \`medir\` corre cuando se la llama, no donde está escrita.
\`\`\`
## complete El área del escudo
\`\`\`code
#include <iostream>

[[int]] area(int ancho, int alto) {
    [[return]] ancho * alto;
}

int main() {
    std::cout << area(3, 5) << "\\n";
}
\`\`\`
## write Golpe mínimo
Completa \`calcDamage\`: devuelve ataque menos defensa, pero siempre al menos 1.
\`\`\`starter
int calcDamage(int attack, int defense) {
    return 0;
}
\`\`\`
\`\`\`solution
#include <algorithm>

int calcDamage(int attack, int defense) {
    return std::max(1, attack - defense);
}
\`\`\`
\`\`\`tests
calcDamage(10, 4) => 6
calcDamage(5, 5) => 1
calcDamage(3, 20) => 1
\`\`\`
\`\`\`hints
- Es el mayor de dos números.
- Compara 1 con la resta.
- \`return std::max(1, ...);\`
\`\`\`
\`\`\`mistakes
code~std::cout | Escribir no es devolver | Quien llama necesita el número, no verlo en la pantalla. | Usa \`return\`.
fail=3 | El golpe curó al slime | La resta es −17, y restar −17 a la vida la aumenta. | Limita con \`std::max\`.
\`\`\`
\`\`\`why
Aquí no escribes \`main\`: la prueba llama a tu función por ti.
\`\`\`

# Copia o el original
Un parámetro normal recibe una **copia**: cambiarlo no afecta a quien llamó.
Con \`&\` recibe una **referencia**: es el original con otro nombre.
Para leer algo grande sin copiarlo se usa \`const std::string&\`.
\`\`\`example
#include <iostream>

void curar(int& vida) {
    vida += 10;
}

int main() {
    int vida = 5;
    curar(vida);
    std::cout << vida << "\\n";
}
\`\`\`

## predict Dos formas de recibir
\`\`\`code
#include <iostream>

void a(int n) { n = 100; }
void b(int& n) { n = 100; }

int main() {
    int x = 1, y = 1;
    a(x);
    b(y);
    std::cout << x << " " << y << "\\n";
}
\`\`\`
\`\`\`why
\`a\` cambia su copia. \`b\` cambia la variable de quien llamó.
\`\`\`
## complete Leer sin copiar
\`\`\`code
#include <iostream>
#include <string>

int largo([[const]] std::string[[&]] texto) {
    return static_cast<int>(texto.size());
}

int main() {
    std::cout << largo("espada") << "\\n";
}
\`\`\`
## fix El intercambio que no cambia nada
\`cambiar(a, b)\` debe intercambiar los dos valores, pero quien la llama no ve ningún cambio. Arréglala.
\`\`\`starter
#include <utility>

void cambiar(int a, int b) {
    int t = a;
    a = b;
    b = t;
}

std::pair<int, int> prueba(int x, int y) {
    cambiar(x, y);
    return {x, y};
}
\`\`\`
\`\`\`solution
#include <utility>

void cambiar(int& a, int& b) {
    int t = a;
    a = b;
    b = t;
}

std::pair<int, int> prueba(int x, int y) {
    cambiar(x, y);
    return {x, y};
}
\`\`\`
\`\`\`tests
prueba(1, 2) => 2: 1
prueba(5, 5) => 5: 5
prueba(-3, 0) => 0: -3
\`\`\`
\`\`\`hints
- La función trabaja con copias.
- Los parámetros deben ser los originales con otro nombre.
- \`void cambiar(int& a, int& b)\`
\`\`\`
\`\`\`mistakes
code~int& a, int b | Falta una referencia | Solo uno de los dos es el original. | Pon \`&\` en los dos.
code~a = b;\\s*b = a; | Se perdió un valor | Al guardar \`b\` en \`a\`, el valor viejo de \`a\` desaparece. | Usa una variable temporal, o \`std::swap\`.
\`\`\`
\`\`\`why
\`std::swap(a, b)\` ya existe en la biblioteca estándar y recibe referencias igual que esta.
\`\`\`

# Mismo nombre, otros datos
C++ permite varias funciones con el mismo nombre si reciben tipos o cantidades distintas: es la **sobrecarga**.
Los parámetros pueden tener un valor de costumbre, y siempre van al final: \`int curar(int vida, int puntos = 10)\`.
\`\`\`example
#include <iostream>
#include <string>

void mostrar(int n) { std::cout << "número " << n << "\\n"; }
void mostrar(const std::string& t) { std::cout << "texto " << t << "\\n"; }

int main() {
    mostrar(5);
    mostrar("cinco");
}
\`\`\`

## predict Quién contesta
\`\`\`code
#include <iostream>

int f(int) { return 1; }
int f(double) { return 2; }
int f(int, int) { return 3; }

int main() {
    std::cout << f(4) << f(4.0) << f(4, 4) << "\\n";
}
\`\`\`
\`\`\`why
El compilador elige por los tipos y la cantidad de argumentos.
\`\`\`
## parsons Costo con descuento
\`\`\`code
#include <iostream>
int precio(int piezas, int descuento = 0) {
    int total = piezas * 10;
    return total - descuento;
}
int main() {
    std::cout << precio(3) << " " << precio(3, 5) << "\\n";
}
\`\`\`
## write Áreas
Escribe tres funciones \`area\`: un entero (cuadrado), dos enteros (rectángulo) y un \`double\` (círculo de ese radio, con \`3.14\`).
\`\`\`starter
int area(int lado) {
    return lado;
}
\`\`\`
\`\`\`solution
int area(int lado) {
    return lado * lado;
}

int area(int ancho, int alto) {
    return ancho * alto;
}

double area(double radio) {
    return 3.14 * radio * radio;
}
\`\`\`
\`\`\`tests
area(4) => 16
area(3, 5) => 15
area(2.0) => 12.56
\`\`\`
\`\`\`hints
- Tres funciones, un solo nombre y distintos parámetros.
- La del círculo recibe y devuelve \`double\`.
- \`double area(double radio)\`
\`\`\`
\`\`\`mistakes
err~redefinition | Cambiar lo que devuelve no basta | El compilador distingue por los parámetros. | Cambia el tipo o la cantidad de parámetros.
code~int area\\(double | Se perdieron los decimales | Si devuelve \`int\`, corta el resultado. | Haz que devuelva \`double\`.
\`\`\`
\`\`\`why
La sobrecarga vale cuando todas hacen lo mismo con datos distintos.
\`\`\`

# El banco de herramientas | respiro
Una variable creada dentro de unas llaves vive solo ahí. Al cerrar la llave, desaparece.
El azar moderno está en \`<random>\`: un motor y una distribución. Con la misma semilla, siempre salen los mismos números.
\`\`\`example
#include <iostream>
#include <random>

int main() {
    std::mt19937 motor(7), igual(7);
    std::cout << (motor() == igual()) << "\\n";
}
\`\`\`

## predict Dos con el mismo nombre
\`\`\`code
#include <iostream>

int main() {
    int oro = 1;
    {
        int oro = 50;
        oro++;
    }
    std::cout << oro << "\\n";
}
\`\`\`
\`\`\`why
El \`oro\` de dentro es otro y desaparece al cerrar la llave.
\`\`\`
## complete Recordar entre llamadas
Una variable \`static\` se crea una vez y conserva su valor.
\`\`\`code
#include <iostream>

int turno() {
    [[static]] int n = 0;
    return [[++]]n;
}

int main() {
    turno();
    turno();
    std::cout << turno() << "\\n";
}
\`\`\`
## write Dado con motor propio
El motor \`Lcg\` da el siguiente número al llamarlo. Escribe \`tirar(motor, caras)\`: un número de 1 a \`caras\`, usando \`motor() % caras\`.
Debe avanzar el motor de quien llama.
\`\`\`starter
struct Lcg {
    unsigned estado;
    unsigned operator()() { return estado = estado * 1103515245u + 12345u; }
};

int tirar(Lcg motor, int caras) {
    return 0;
}

int suma(unsigned semilla, int veces, int caras) {
    Lcg motor{semilla};
    int total = 0;
    for (int i = 0; i < veces; i++) total = total * 10 + tirar(motor, caras);
    return total;
}
\`\`\`
\`\`\`solution
struct Lcg {
    unsigned estado;
    unsigned operator()() { return estado = estado * 1103515245u + 12345u; }
};

int tirar(Lcg& motor, int caras) {
    return static_cast<int>(motor() % static_cast<unsigned>(caras)) + 1;
}

int suma(unsigned semilla, int veces, int caras) {
    Lcg motor{semilla};
    int total = 0;
    for (int i = 0; i < veces; i++) total = total * 10 + tirar(motor, caras);
    return total;
}
\`\`\`
\`\`\`tests
suma(1, 1, 6) => 1
suma(1, 4, 6) => 1654
suma(9, 3, 1) => 111
\`\`\`
\`\`\`hints
- El resto va de 0 a \`caras - 1\`. Los dados empiezan en 1.
- Si recibes una copia del motor, siempre sale el mismo número.
- \`int tirar(Lcg& motor, int caras)\`
\`\`\`
\`\`\`mistakes
code~Lcg motor, | Una copia del motor | Cada tirada parte del mismo estado y repite el número. | Recíbelo con \`&\`.
fail=3 && code~^(?![\\s\\S]*\\+ 1) | El dado con cero | El resto puede ser 0. | Suma 1.
\`\`\`
\`\`\`why
Pasar el motor por referencia permite repetir una partida entera con la misma semilla.
\`\`\`

# Piezas que encajan
Funciones pequeñas con buen nombre se prueban y se entienden por separado.
\`constexpr\` permite que el compilador calcule el resultado antes de correr, y \`static_assert\` lo comprueba al compilar.
\`\`\`example
#include <iostream>

constexpr bool esPar(int n) { return n % 2 == 0; }
static_assert(esPar(8));

int main() {
    std::cout << (esPar(7) ? "par" : "impar") << "\\n";
}
\`\`\`

## predict De dentro hacia fuera
\`\`\`code
#include <iostream>

int suma(int a, int b) { return a + b; }
int doble(int n) { return suma(n, n); }

int main() {
    std::cout << doble(suma(1, 2)) << "\\n";
}
\`\`\`
\`\`\`why
Primero \`suma(1, 2)\` da 3, y luego \`doble(3)\` da 6.
\`\`\`
## complete Comprobado al compilar
\`\`\`code
#include <iostream>

[[constexpr]] int cubo(int n) { return n * n * n; }
[[static_assert]](cubo(3) == 27);

int main() {
    std::cout << cubo(2) << "\\n";
}
\`\`\`
## write Año bisiesto
\`esBisiesto(year)\`: se divide entre 4, salvo los que se dividen entre 100, que solo lo son si se dividen entre 400. \`dias(year)\` da 366 o 365.
\`\`\`starter
bool esBisiesto(int year) {
    return false;
}

int dias(int year) {
    return 365;
}
\`\`\`
\`\`\`solution
constexpr bool esBisiesto(int year) {
    return year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);
}

constexpr int dias(int year) {
    return esBisiesto(year) ? 366 : 365;
}
\`\`\`
\`\`\`tests
esBisiesto(2024) => true
esBisiesto(1900) => false
esBisiesto(2000) => true
dias(2023) => 365
dias(2024) => 366
\`\`\`
\`\`\`hints
- "Se divide entre 4" es \`year % 4 == 0\`.
- Dos condiciones: múltiplo de 4 y, además, no ser siglo o ser múltiplo de 400.
- \`year % 4 == 0 && (year % 100 != 0 || ...)\`
\`\`\`
\`\`\`mistakes
fail=2 | 1900 no fue bisiesto | Es múltiplo de 100 y no de 400. | Agrega la excepción de los siglos.
fail=3 | 2000 sí lo fue | Los múltiplos de 400 son la excepción de la excepción. | Agrega \`|| year % 400 == 0\`.
\`\`\`
\`\`\`why
\`dias\` no repite la regla: se la pregunta a \`esBisiesto\`.
\`\`\`

# Jefe: Generador de monstruos | jefe
La máquina que bautiza monstruos necesita tres piezas que trabajen juntas.

## boss Nombres de monstruo
\`inicial(texto)\` devuelve el texto con la primera letra en mayúscula (\`std::toupper\` cambia una). El texto puede estar vacío.
\`nombre(inicio, final)\` los une y usa \`inicial\`.
\`titulo(inicio, final, nivel = 1)\`: \`Grumok\` hasta el nivel 9, \`Grumok el Feroz\` desde 10 y \`Grumok el Eterno\` desde 50.
\`\`\`starter
#include <string>

std::string inicial(std::string texto) {
    return texto;
}
\`\`\`
\`\`\`solution
#include <cctype>
#include <string>

std::string inicial(std::string texto) {
    if (!texto.empty()) {
        texto[0] = static_cast<char>(std::toupper(static_cast<unsigned char>(texto[0])));
    }
    return texto;
}

std::string nombre(const std::string& inicio, const std::string& final) {
    return inicial(inicio + final);
}

std::string titulo(const std::string& inicio, const std::string& final, int nivel = 1) {
    const std::string base = nombre(inicio, final);
    if (nivel >= 50) return base + " el Eterno";
    if (nivel >= 10) return base + " el Feroz";
    return base;
}
\`\`\`
\`\`\`tests
inicial("slime") => "Slime"
inicial("") => ""
nombre("gru", "mok") => "Grumok"
titulo("gru", "mok") => "Grumok"
titulo("za", "rith", 10) => "Zarith el Feroz"
titulo("za", "rith", 50) => "Zarith el Eterno"
\`\`\`
\`\`\`hints
- Empieza por la pieza más pequeña.
- \`texto[0]\` es la primera letra, si existe.
- \`if (nivel >= 50)\` va antes que \`if (nivel >= 10)\`
\`\`\`
\`\`\`mistakes
err~was not declared | Falta una pieza | Una prueba llama a una función que no existe. | Escribe \`inicial\`, \`nombre\` y \`titulo\`.
fail=6 | El Eterno se quedó en Feroz | 50 también es mayor que 10. | Pregunta primero por 50.
\`\`\`
\`\`\`why
\`inicial\` recibe una copia a propósito: la cambia y la devuelve sin tocar el original.
\`\`\`
`,m=`# Una fila de puestos
\`std::vector<int>\` es una lista que crece. \`push_back\` agrega, \`size()\` cuenta, y las posiciones empiezan en 0.
\`v[i]\` no comprueba nada: fuera de rango es un error grave. \`v.at(i)\` avisa con una excepción.
\`\`\`example
#include <iostream>
#include <vector>

int main() {
    std::vector<int> precios{3, 10};
    precios.push_back(6);
    for (int p : precios) std::cout << p << " ";
    std::cout << "\\n" << precios.size() << " " << precios.back() << "\\n";
}
\`\`\`

## predict Contar desde cero
\`\`\`code
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{5, 6, 7};
    v[1] = 60;
    v.pop_back();
    std::cout << v.size() << " " << v[1] << "\\n";
}
\`\`\`
\`\`\`why
\`pop_back\` quita el último, el 7. Quedan dos, y el segundo es 60.
\`\`\`
## complete Cambiar todos
\`\`\`code
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{1, 2, 3};
    for (int[[&]] x : v) x *= 10;
    std::cout << v.[[front]]() << " " << v[2] << "\\n";
}
\`\`\`
## write Los más caros
\`caros(precios, limite)\`: devuelve un vector nuevo con los precios mayores que \`limite\`, en el mismo orden.
\`\`\`starter
#include <vector>

std::vector<int> caros(const std::vector<int>& precios, int limite) {
    return precios;
}
\`\`\`
\`\`\`solution
#include <vector>

std::vector<int> caros(const std::vector<int>& precios, int limite) {
    std::vector<int> resultado;
    for (int precio : precios) {
        if (precio > limite) resultado.push_back(precio);
    }
    return resultado;
}
\`\`\`
\`\`\`tests
caros({5, 20, 12, 3}, 10) => {20, 12}
caros({1, 2}, 10) => {}
caros({}, 5) => {}
caros({10, 11}, 10) => {11}
\`\`\`
\`\`\`hints
- Hace falta un vector vacío que se va llenando.
- Recorre los precios y agrega los que pasan el límite.
- \`resultado.push_back(precio);\`
\`\`\`
\`\`\`mistakes
code~resultado\\[ | Escribiste donde no hay sitio | Un vector vacío no tiene posición 0. | Usa \`push_back\`.
fail=4 | El límite no entra | "Mayores que" no incluye el igual. | Usa \`>\`.
\`\`\`
\`\`\`why
\`const std::vector<int>&\` evita copiar la lista entera solo para leerla.
\`\`\`

# Un mapa de precios
\`std::map<std::string, int>\` une claves con valores, ordenadas por clave. \`std::unordered_map\` es más rápido y no tiene orden.
\`mapa[clave]\` **crea** la clave con 0 si no existe. Para preguntar sin crear: \`mapa.contains(clave)\`.
\`\`\`example
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> precios{{"pan", 3}, {"miel", 8}};
    precios["queso"] = 5;
    for (const auto& [nombre, precio] : precios) {
        std::cout << nombre << " " << precio << "\\n";
    }
}
\`\`\`

## predict La clave fantasma
\`\`\`code
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> bolsa{{"oro", 5}};
    if (bolsa["plata"] > 0) std::cout << "hay plata\\n";
    std::cout << bolsa.size() << "\\n";
}
\`\`\`
\`\`\`why
Leer \`bolsa["plata"]\` creó esa clave con valor 0. Ahora hay dos.
\`\`\`
## parsons Buscar sin crear
\`\`\`code
#include <iostream>
#include <map>
int main() {
    std::map<int, int> pisos{{1, 20}, {2, 35}};
    auto it = pisos.find(2);
    if (it != pisos.end()) {
        std::cout << it->second << "\\n";
    }
}
\`\`\`
## write La mochila del aventurero
\`contarBotin(drops)\`: devuelve un \`std::map\` con cuántas veces aparece cada objeto.
\`\`\`starter
#include <map>
#include <string>
#include <vector>

std::map<std::string, int> contarBotin(const std::vector<std::string>& drops) {
    return {};
}
\`\`\`
\`\`\`solution
#include <map>
#include <string>
#include <vector>

std::map<std::string, int> contarBotin(const std::vector<std::string>& drops) {
    std::map<std::string, int> cuenta;
    for (const auto& objeto : drops) cuenta[objeto]++;
    return cuenta;
}
\`\`\`
\`\`\`tests
contarBotin({"pocion", "gema", "pocion"}) => {"gema": 1, "pocion": 2}
contarBotin({}) => {}
contarBotin({"a", "a", "a"}) => {"a": 3}
\`\`\`
\`\`\`hints
- La clave es el objeto y el valor, cuántos llevas.
- Aquí sí conviene que \`[]\` cree la clave con 0.
- \`cuenta[objeto]++;\`
\`\`\`
\`\`\`mistakes
code~= 1; && fail=1 | Siempre vale uno | Reemplazas la cuenta en vez de aumentarla. | Usa \`cuenta[objeto]++\`.
code~for \\(auto objeto|for \\(std::string objeto | Una copia por vuelta | Funciona, pero copia cada texto. | Usa \`const auto&\`.
\`\`\`
\`\`\`why
\`cuenta[objeto]++\` crea la clave con 0 la primera vez y le suma 1.
\`\`\`

# La caja de herramientas
\`<algorithm>\` trae trabajos ya hechos, y casi todos reciben el principio y el fin: \`std::sort(v.begin(), v.end())\`.
Una **lambda** es una función sin nombre: \`[](int a, int b) { return a > b; }\`.
\`\`\`example
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 9, 4};
    std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
    for (int x : v) std::cout << x << " ";
    std::cout << std::count_if(v.begin(), v.end(), [](int x) { return x > 3; }) << "\\n";
}
\`\`\`

## predict Capturar
\`\`\`code
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{1, 5, 8};
    int limite = 4;
    auto n = std::count_if(v.begin(), v.end(), [limite](int x) { return x > limite; });
    std::cout << n << "\\n";
}
\`\`\`
\`\`\`why
\`[limite]\` lleva una copia de esa variable dentro de la lambda. Pasan el 5 y el 8.
\`\`\`
## complete El mayor y la suma
\`\`\`code
#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

int main() {
    std::vector<int> v{4, 9, 2};
    std::cout << *std::[[max_element]](v.begin(), v.end()) << "\\n";
    std::cout << std::[[accumulate]](v.begin(), v.end(), 0) << "\\n";
}
\`\`\`
## write Tabla de posiciones
\`posiciones(jugadores)\`: recibe parejas \`{nombre, puntos}\` y devuelve los nombres ordenados por más puntos. En empate, por nombre.
\`\`\`starter
#include <string>
#include <utility>
#include <vector>

using Jugador = std::pair<std::string, int>;

std::vector<std::string> posiciones(std::vector<Jugador> jugadores) {
    return {};
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <string>
#include <utility>
#include <vector>

using Jugador = std::pair<std::string, int>;

std::vector<std::string> posiciones(std::vector<Jugador> jugadores) {
    std::sort(jugadores.begin(), jugadores.end(), [](const Jugador& a, const Jugador& b) {
        return a.second != b.second ? a.second > b.second : a.first < b.first;
    });
    std::vector<std::string> nombres;
    for (const auto& j : jugadores) nombres.push_back(j.first);
    return nombres;
}
\`\`\`
\`\`\`tests
posiciones({{"Bo", 3}, {"Ana", 9}, {"Leo", 5}}) => {"Ana", "Leo", "Bo"}
posiciones({{"Zoe", 5}, {"Al", 5}}) => {"Al", "Zoe"}
posiciones({}) => {}
\`\`\`
\`\`\`hints
- \`std::sort\` acepta una función que dice quién va antes.
- Si los puntos son distintos, compáralos. Si no, compara los nombres.
- \`return a.second != b.second ? a.second > b.second : ...\`
\`\`\`
\`\`\`mistakes
fail=2 | Falta el empate | Con los mismos puntos decide el nombre. | Compara \`first\` cuando \`second\` sea igual.
code~>= b\\.second|<= b\\.first | Un orden imposible | La función debe decir "va estrictamente antes". Con \`>=\`, \`std::sort\` puede fallar. | Usa \`>\` y \`<\`.
\`\`\`
\`\`\`why
Recibir el vector por copia permite ordenarlo sin tocar el original.
\`\`\`

# El trueque | respiro
\`std::set\` guarda valores sin repetir y ordenados. \`std::array<int, 3>\` tiene un tamaño fijo, que se conoce al compilar.
\`insert\` en un set dice si el valor era nuevo.
\`\`\`example
#include <iostream>
#include <set>

int main() {
    std::set<int> s{3, 1, 3, 2};
    std::cout << s.size() << " " << *s.begin() << "\\n";
    std::cout << s.insert(1).second << s.insert(9).second << "\\n";
}
\`\`\`

## predict Sin repetidos
\`\`\`code
#include <iostream>
#include <set>
#include <string>

int main() {
    std::string palabra = "banana";
    std::set<char> letras(palabra.begin(), palabra.end());
    for (char c : letras) std::cout << c;
    std::cout << "\\n";
}
\`\`\`
\`\`\`why
Quedan a, b y n, una vez cada una y en orden.
\`\`\`
## complete Tamaño fijo
\`\`\`code
#include <[[array]]>
#include <iostream>

int main() {
    std::array<int, [[3]]> dados{6, 2, 4};
    std::cout << dados.size() << " " << dados[0] << "\\n";
}
\`\`\`
## write Cartas repetidas
\`tieneRepetidas(cartas)\`: dice si alguna carta aparece más de una vez.
\`\`\`starter
#include <string>
#include <vector>

bool tieneRepetidas(const std::vector<std::string>& cartas) {
    return false;
}
\`\`\`
\`\`\`solution
#include <set>
#include <string>
#include <vector>

bool tieneRepetidas(const std::vector<std::string>& cartas) {
    return std::set<std::string>(cartas.begin(), cartas.end()).size() != cartas.size();
}
\`\`\`
\`\`\`tests
tieneRepetidas({"sol", "luna", "sol"}) => true
tieneRepetidas({"sol", "luna"}) => false
tieneRepetidas({}) => false
\`\`\`
\`\`\`hints
- Un set tira lo repetido.
- Compara su tamaño con el del vector.
- \`std::set<std::string>(cartas.begin(), cartas.end())\`
\`\`\`
\`\`\`mistakes
fail=2 | Sin repetidas es false | Si los tamaños coinciden no se perdió nada. | Usa \`!=\`.
err~no match|no matching | Se construye con dos puntas | Un set se llena con el principio y el fin del vector. | Pasa \`begin()\` y \`end()\`.
\`\`\`
\`\`\`why
Si el set es más pequeño, algo estaba repetido.
\`\`\`

# Borrar sin tropezar
Borrar elementos mientras recorres un vector es la trampa más común. La forma moderna es \`std::erase_if(v, condición)\`.
Cuando un vector crece puede mudarse: las referencias y los iteradores viejos dejan de valer.
\`\`\`example
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{1, 8, 3, 9};
    std::erase_if(v, [](int x) { return x > 5; });
    std::cout << v.size() << " " << v[1] << "\\n";
}
\`\`\`

## predict El vecino saltado
\`\`\`code
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{2, 2, 5};
    for (std::size_t i = 0; i < v.size(); i++) {
        if (v[i] == 2) v.erase(v.begin() + static_cast<long>(i));
    }
    std::cout << v.size() << "\\n";
}
\`\`\`
\`\`\`why
Al borrar el primero, el segundo 2 pasa a la posición 0, pero \`i\` ya va por la 1. Quedan 2 y 5.
\`\`\`
## parsons Borrar bien
\`\`\`code
#include <iostream>
#include <vector>
int main() {
    std::vector<int> v{2, 2, 5};
    auto borrados = std::erase(v, 2);
    std::cout << borrados << " " << v.size() << "\\n";
}
\`\`\`
## write Limpiar el campo
\`limpiar(enemigos)\`: cada enemigo es \`{vida, x}\`. Quita los que tienen vida 0 o menos y devuelve las \`x\` de los que quedan, de menor a mayor.
\`\`\`starter
#include <utility>
#include <vector>

std::vector<int> limpiar(std::vector<std::pair<int, int>> enemigos) {
    return {};
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <utility>
#include <vector>

std::vector<int> limpiar(std::vector<std::pair<int, int>> enemigos) {
    std::erase_if(enemigos, [](const auto& e) { return e.first <= 0; });
    std::vector<int> xs;
    for (const auto& [vida, x] : enemigos) xs.push_back(x);
    std::sort(xs.begin(), xs.end());
    return xs;
}
\`\`\`
\`\`\`tests
limpiar({{5, 9}, {0, 1}, {3, 2}}) => {2, 9}
limpiar({{0, 1}, {-4, 2}}) => {}
limpiar({}) => {}
limpiar({{1, 7}, {1, 7}}) => {7, 7}
\`\`\`
\`\`\`hints
- Primero quita, después recoge y al final ordena.
- \`std::erase_if\` recibe el vector y la condición para borrar.
- \`[](const auto& e) { return e.first <= 0; }\`
\`\`\`
\`\`\`mistakes
fail=2 && code~== 0 | La vida puede ser negativa | Un golpe fuerte la deja en −4. | Compara con \`<= 0\`.
code~std::set | Un set junta los iguales | Dos enemigos pueden estar en el mismo lugar. | Usa un vector y ordénalo.
\`\`\`
\`\`\`why
\`std::erase_if\` hace una sola pasada, y no hay índices que se puedan descuadrar.
\`\`\`

# Jefe: El inventario | jefe
El mercado cierra y hay que dejar las cuentas claras.

## boss Inventario de aventurero
Lee \`n\` y luego \`n\` movimientos: \`+ pocion 3\`, \`- pocion 1\`.
No se puede quitar más de lo que hay: no cambies nada y escribe \`No hay suficiente pocion\`.
Al final escribe cada objeto con más de 0, en orden alfabético: \`pocion: 2\`. Si no queda nada, \`Vacio\`.
\`\`\`starter
#include <iostream>
#include <map>
#include <string>

int main() {
    int n;
    std::cin >> n;
}
\`\`\`
\`\`\`solution
#include <iostream>
#include <map>
#include <string>

int main() {
    int n;
    std::cin >> n;
    std::map<std::string, int> bolsa;
    for (int i = 0; i < n; i++) {
        char signo;
        std::string objeto;
        int cantidad;
        std::cin >> signo >> objeto >> cantidad;
        int& tengo = bolsa[objeto];
        if (signo == '+') {
            tengo += cantidad;
        } else if (cantidad > tengo) {
            std::cout << "No hay suficiente " << objeto << "\\n";
        } else {
            tengo -= cantidad;
        }
    }
    std::erase_if(bolsa, [](const auto& par) { return par.second == 0; });
    if (bolsa.empty()) std::cout << "Vacio\\n";
    for (const auto& [objeto, cantidad] : bolsa) std::cout << objeto << ": " << cantidad << "\\n";
}
\`\`\`
\`\`\`tests
> 3\\n+ pocion 3\\n- pocion 1\\n+ arco 1 => arco: 1\\npocion: 2
> 2\\n+ gema 1\\n- gema 2 => No hay suficiente gema\\ngema: 1
> 2\\n+ gema 1\\n- gema 1 => Vacio
> 1\\n- oro 5 => No hay suficiente oro\\nVacio
\`\`\`
\`\`\`hints
- \`std::cin >> signo >> objeto >> cantidad\` lee un movimiento.
- Un \`std::map\` ya sale en orden alfabético.
- \`int& tengo = bolsa[objeto];\` evita buscar la clave varias veces.
\`\`\`
\`\`\`mistakes
fail=3 | Quedó un objeto en cero | La clave sigue en el mapa con valor 0. | Quita los que valen 0 antes de escribir.
fail=4 | Una clave que creaste al preguntar | \`bolsa["oro"]\` la crea con 0. | No la muestres si vale 0.
\`\`\`
\`\`\`why
La referencia \`tengo\` apunta al valor dentro del mapa: cambiarla cambia el mapa.
\`\`\`
`,h=`# Limpiar el pergamino
Un \`std::string\` se recorre como un vector de \`char\`. \`substr(inicio, largo)\` corta, y \`find\` busca y devuelve \`std::string::npos\` si no está.
\`<cctype>\` trae \`std::tolower\`, \`std::isdigit\` e \`std::isspace\`, que trabajan letra por letra.
\`\`\`example
#include <iostream>
#include <string>

int main() {
    std::string runa = "clave=luna";
    auto igual = runa.find('=');
    std::cout << runa.substr(0, igual) << " / " << runa.substr(igual + 1) << "\\n";
}
\`\`\`

## predict Cortar
\`\`\`code
#include <iostream>
#include <string>

int main() {
    std::string s = "dragones";
    std::cout << s.substr(1, 3) << " " << s.substr(6) << "\\n";
}
\`\`\`
\`\`\`why
Desde la posición 1, tres letras: \`rag\`. Desde la 6 hasta el final: \`es\`.
\`\`\`
## complete ¿Está o no está?
\`\`\`code
#include <iostream>
#include <string>

int main() {
    std::string mapa = "bosque";
    if (mapa.[[find]]("mar") == std::string::[[npos]]) {
        std::cout << "no aparece\\n";
    }
}
\`\`\`
## write Nombre de archivo
\`slug(titulo)\`: en minúsculas, con un solo \`-\` entre palabras y sin espacios en los bordes. Solo letras sin tilde.
\`\`\`starter
#include <string>

std::string slug(const std::string& titulo) {
    return titulo;
}
\`\`\`
\`\`\`solution
#include <cctype>
#include <sstream>
#include <string>

std::string slug(const std::string& titulo) {
    std::istringstream entrada(titulo);
    std::string palabra, salida;
    while (entrada >> palabra) {
        if (!salida.empty()) salida += '-';
        for (char c : palabra) {
            salida += static_cast<char>(std::tolower(static_cast<unsigned char>(c)));
        }
    }
    return salida;
}
\`\`\`
\`\`\`tests
slug("El Mapa Perdido") => "el-mapa-perdido"
slug("  Runas  ") => "runas"
slug("") => ""
slug("uno   dos") => "uno-dos"
\`\`\`
\`\`\`hints
- Es más fácil trabajar palabra por palabra que letra por letra.
- \`std::istringstream\` permite leer un texto con \`>>\`, y salta los espacios.
- \`while (entrada >> palabra)\`
\`\`\`
\`\`\`mistakes
fail=4 | Varios espacios seguidos | Cambiar cada espacio por \`-\` deja tres guiones. | Lee palabras con \`>>\`.
fail=2 | Un guion en el borde | El guion solo va entre palabras. | Agrégalo cuando ya haya algo escrito.
\`\`\`
\`\`\`why
\`>>\` ya sabe ignorar los espacios de más.
\`\`\`

# Leer por trozos
\`std::istringstream\` convierte un texto en una entrada como \`std::cin\`. \`std::ostringstream\` junta trozos en un texto.
\`std::getline(entrada, trozo, ',')\` lee hasta la próxima coma.
\`\`\`example
#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::istringstream linea("espada,escudo,pocion");
    std::string objeto;
    while (std::getline(linea, objeto, ',')) std::cout << objeto << "\\n";
}
\`\`\`

## predict Mezclar tipos
\`\`\`code
#include <iostream>
#include <sstream>
#include <string>

int main() {
    std::istringstream e("arco 3 7");
    std::string s;
    int a, b;
    e >> s >> a >> b;
    std::cout << s << a * b << "\\n";
}
\`\`\`
\`\`\`why
\`>>\` separa por espacios y convierte cada trozo a su tipo.
\`\`\`
## parsons Unir con comas
\`\`\`code
#include <iostream>
#include <sstream>
int main() {
    std::ostringstream salida;
    for (int i = 1; i <= 3; i++) {
        if (i > 1) salida << ", ";
        salida << i;
    }
    std::cout << salida.str() << "\\n";
}
\`\`\`
## write Partir y unir
\`partir(texto, separador)\` devuelve los trozos, y \`unir(trozos, separador)\` hace lo contrario. Los trozos vacíos cuentan: \`"a,,b"\` son tres.
\`\`\`starter
#include <string>
#include <vector>

std::vector<std::string> partir(const std::string& texto, char separador) {
    return {texto};
}

std::string unir(const std::vector<std::string>& trozos, const std::string& separador) {
    return "";
}
\`\`\`
\`\`\`solution
#include <string>
#include <vector>

std::vector<std::string> partir(const std::string& texto, char separador) {
    std::vector<std::string> trozos{""};
    for (char c : texto) {
        if (c == separador) trozos.emplace_back();
        else trozos.back() += c;
    }
    return trozos;
}

std::string unir(const std::vector<std::string>& trozos, const std::string& separador) {
    std::string salida;
    for (std::size_t i = 0; i < trozos.size(); i++) {
        if (i > 0) salida += separador;
        salida += trozos[i];
    }
    return salida;
}
\`\`\`
\`\`\`tests
partir("a,b,c", ',') => {"a", "b", "c"}
partir("a,,b", ',') => {"a", "", "b"}
partir("a,", ',') => {"a", ""}
unir({"x", "y"}, " y ") => "x y y"
unir({}, ",") => ""
\`\`\`
\`\`\`hints
- Recorre las letras: o es el separador, o va al trozo actual.
- Al unir, el separador va delante de todos menos del primero.
- \`if (i > 0) salida += separador;\`
\`\`\`
\`\`\`mistakes
fail=3 | El último trozo vacío | \`getline\` no entrega un trozo vacío al final. | Recorre letra por letra, o agrégalo a mano.
fail=4 | Sobra un separador | Ponerlo después de cada trozo deja uno al final. | Ponlo antes, salvo en el primero.
\`\`\`
\`\`\`why
Empezar con un trozo vacío hace que cada separador simplemente abra otro.
\`\`\`

# Guardar en el estante
\`std::ofstream\` escribe un archivo y \`std::ifstream\` lo lee. Se cierran solos al salir de su bloque.
Comprueba siempre si se abrió: \`if (!archivo)\`.
\`\`\`example
#include <fstream>
#include <iostream>
#include <string>

int main() {
    { std::ofstream("diario.txt") << "Dia 1\\nDia 2\\n"; }
    std::ifstream diario("diario.txt");
    std::string linea;
    while (std::getline(diario, linea)) std::cout << "> " << linea << "\\n";
}
\`\`\`

## predict Escribir dos veces
\`\`\`code
#include <fstream>
#include <iostream>
#include <string>

int main() {
    { std::ofstream f("n.txt"); f << "uno"; }
    { std::ofstream f("n.txt"); f << "dos"; }
    { std::ofstream f("n.txt", std::ios::app); f << "tres"; }
    std::ifstream f("n.txt");
    std::string s;
    f >> s;
    std::cout << s << "\\n";
}
\`\`\`
\`\`\`why
Abrir para escribir borra lo anterior. Con \`std::ios::app\` se agrega al final.
\`\`\`
## complete El archivo que no existe
\`\`\`code
#include <fstream>
#include <iostream>

int main() {
    std::[[ifstream]] f("fantasma.txt");
    if ([[!]]f) std::cout << "no se pudo abrir\\n";
}
\`\`\`
## write Las líneas que importan
\`importantes(nombre)\`: devuelve las líneas del archivo que no están vacías ni empiezan con \`#\`. Si no existe, un vector vacío.
\`\`\`starter
#include <fstream>
#include <string>
#include <vector>

std::vector<std::string> importantes(const std::string& nombre) {
    return {};
}

std::string preparar(const std::string& texto) {
    std::ofstream("prueba.txt") << texto;
    return "prueba.txt";
}
\`\`\`
\`\`\`solution
#include <fstream>
#include <string>
#include <vector>

std::vector<std::string> importantes(const std::string& nombre) {
    std::vector<std::string> salida;
    std::ifstream archivo(nombre);
    std::string linea;
    while (std::getline(archivo, linea)) {
        if (!linea.empty() && linea[0] != '#') salida.push_back(linea);
    }
    return salida;
}

std::string preparar(const std::string& texto) {
    std::ofstream("prueba.txt") << texto;
    return "prueba.txt";
}
\`\`\`
\`\`\`tests
importantes(preparar("oro=5\\n# nota\\n\\nvida=9\\n")) => {"oro=5", "vida=9"}
importantes(preparar("")) => {}
importantes("no-existe.txt") => {}
\`\`\`
\`\`\`hints
- Se lee línea por línea hasta que no quede nada.
- Mira si está vacía antes de mirar su primera letra.
- \`while (std::getline(archivo, linea))\`
\`\`\`
\`\`\`mistakes
code~eof\\(\\) | eof llega tarde | Solo es cierto después de intentar leer de más, así que la última vuelta repite una línea. | Usa \`getline\` como condición.
code~linea\\[0\\] != '#' && !linea\\.empty | El orden importa | Una línea vacía no tiene primera letra. | Pregunta antes por \`empty()\`.
\`\`\`
\`\`\`why
Un archivo que no se abrió hace que \`getline\` falle enseguida, y el bucle no corre.
\`\`\`

# Sala de lectura | respiro
\`std::string_view\` mira un texto sin copiarlo: es rápido y barato. No es dueño del texto, así que no debe vivir más que él.
\`<charconv>\` trae \`std::from_chars\`, que convierte en número y dice si pudo.
\`\`\`example
#include <iostream>
#include <string_view>

int main() {
    std::string_view v = "nivel:42";
    v.remove_prefix(6);
    std::cout << v << " " << v.size() << "\\n";
}
\`\`\`

## predict Mirar sin copiar
\`\`\`code
#include <iostream>
#include <string>
#include <string_view>

int main() {
    std::string s = "arco";
    std::string_view v = s;
    s[0] = 'b';
    std::cout << v << "\\n";
}
\`\`\`
\`\`\`why
\`v\` mira la misma memoria que \`s\`, así que ve el cambio.
\`\`\`
## complete Empieza con
\`\`\`code
#include <iostream>
#include <string_view>

bool esComentario(std::string_view linea) {
    return linea.[[starts_with]]("#");
}

int main() {
    std::cout << esComentario("# nota") << esComentario("oro") << "\\n";
}
\`\`\`
## write Leer un número con cuidado
\`leerNumero(texto)\`: devuelve el entero si **todo** el texto es un número, o \`std::nullopt\` si no.
\`\`\`starter
#include <optional>
#include <string_view>

std::optional<int> leerNumero(std::string_view texto) {
    return 0;
}
\`\`\`
\`\`\`solution
#include <charconv>
#include <optional>
#include <string_view>

std::optional<int> leerNumero(std::string_view texto) {
    int valor = 0;
    const char* fin = texto.data() + texto.size();
    const auto [hasta, error] = std::from_chars(texto.data(), fin, valor);
    if (error != std::errc{} || hasta != fin) return std::nullopt;
    return valor;
}
\`\`\`
\`\`\`tests
leerNumero("42") => 42
leerNumero("-7") => -7
leerNumero("12a") => nullopt
leerNumero("") => nullopt
leerNumero("99999999999") => nullopt
\`\`\`
\`\`\`hints
- \`std::from_chars\` no lanza excepciones: devuelve hasta dónde leyó y si hubo error.
- Es válido si no hay error y llegó hasta el final.
- \`if (error != std::errc{} || hasta != fin) return std::nullopt;\`
\`\`\`
\`\`\`mistakes
fail=3 | Se quedó a medias | Leyó el 12 y se detuvo en la \`a\`. | Comprueba que llegó al final.
code~stoi | stoi acepta de más | \`std::stoi("12a")\` da 12, y con \`""\` lanza una excepción. | Usa \`std::from_chars\`.
\`\`\`
\`\`\`why
\`std::optional\` obliga a quien llama a pensar en el caso de que no haya número.
\`\`\`

# Descifrar runas
**Parsear** es convertir texto con forma conocida en datos. Conviene separar: una función limpia, otra parte y otra convierte.
Decide qué haces con lo que está mal: saltarlo, avisar o detenerte.
\`\`\`example
#include <iostream>
#include <string>

std::string limpiar(const std::string& s) {
    const auto a = s.find_first_not_of(" \\t");
    if (a == std::string::npos) return "";
    return s.substr(a, s.find_last_not_of(" \\t") - a + 1);
}

int main() {
    std::cout << "[" << limpiar("  luna ") << "]\\n";
}
\`\`\`

## predict Solo espacios
\`\`\`code
#include <iostream>
#include <string>

int main() {
    std::string s = "   ";
    std::cout << (s.find_first_not_of(' ') == std::string::npos) << "\\n";
}
\`\`\`
\`\`\`why
No hay ninguna letra que no sea espacio, así que la búsqueda devuelve \`npos\`.
\`\`\`
## parsons Sumar los valores
\`\`\`code
#include <iostream>
#include <sstream>
#include <string>
int main() {
    std::istringstream entrada("oro:5;plata:7");
    std::string par;
    int total = 0;
    while (std::getline(entrada, par, ';')) {
        total += std::stoi(par.substr(par.find(':') + 1));
    }
    std::cout << total << "\\n";
}
\`\`\`
## write Leer una configuración
\`leer(texto)\`: cada línea es \`clave = valor\`. Devuelve un mapa de textos con los espacios limpios. Salta las líneas sin \`=\`. Solo cuenta el primer \`=\`.
\`\`\`starter
#include <map>
#include <string>

std::map<std::string, std::string> leer(const std::string& texto) {
    return {};
}
\`\`\`
\`\`\`solution
#include <map>
#include <sstream>
#include <string>

std::string limpiar(const std::string& s) {
    const auto a = s.find_first_not_of(" \\t");
    if (a == std::string::npos) return "";
    return s.substr(a, s.find_last_not_of(" \\t") - a + 1);
}

std::map<std::string, std::string> leer(const std::string& texto) {
    std::map<std::string, std::string> datos;
    std::istringstream entrada(texto);
    std::string linea;
    while (std::getline(entrada, linea)) {
        const auto igual = linea.find('=');
        if (igual == std::string::npos) continue;
        datos[limpiar(linea.substr(0, igual))] = limpiar(linea.substr(igual + 1));
    }
    return datos;
}
\`\`\`
\`\`\`tests
leer("vida = 30\\nnombre = Lia") => {"nombre": "Lia", "vida": "30"}
leer("sin igual\\na=1") => {"a": "1"}
leer("ruta = x=y") => {"ruta": "x=y"}
leer("vacia =") => {"vacia": ""}
\`\`\`
\`\`\`hints
- Línea por línea, y en cada una busca el primer \`=\`.
- Una función aparte para quitar espacios se usa dos veces.
- \`if (igual == std::string::npos) continue;\`
\`\`\`
\`\`\`mistakes
err~out_of_range|terminate | npos no es una posición | \`substr(npos)\` lanza una excepción. | Comprueba antes si encontró el \`=\`.
fail=4 | El valor puede estar vacío | Limpiar un texto sin letras necesita un caso aparte. | Devuelve \`""\` si no hay nada que conservar.
\`\`\`
\`\`\`why
\`find\` da el primer \`=\`, así que el resto de la línea queda intacto en el valor.
\`\`\`

# Jefe: Partida guardada | jefe
Una partida antigua está en un formato que nadie recuerda.

## boss Lector de partidas
\`cargar(texto)\`: \`[heroe]\` abre una sección y \`clave=valor\` pertenece a la última abierta. Devuelve un mapa de secciones, cada una un mapa de textos.
Se ignoran las líneas vacías, las que empiezan con \`;\` y lo que venga antes de la primera sección. Una sección repetida continúa la anterior.
\`\`\`starter
#include <map>
#include <string>

using Seccion = std::map<std::string, std::string>;

std::map<std::string, Seccion> cargar(const std::string& texto) {
    return {};
}
\`\`\`
\`\`\`solution
#include <map>
#include <sstream>
#include <string>

using Seccion = std::map<std::string, std::string>;

std::string limpiar(const std::string& s) {
    const auto a = s.find_first_not_of(" \\t");
    if (a == std::string::npos) return "";
    return s.substr(a, s.find_last_not_of(" \\t") - a + 1);
}

std::map<std::string, Seccion> cargar(const std::string& texto) {
    std::map<std::string, Seccion> partida;
    Seccion* actual = nullptr;
    std::istringstream entrada(texto);
    std::string linea;
    while (std::getline(entrada, linea)) {
        linea = limpiar(linea);
        if (linea.empty() || linea[0] == ';') continue;
        if (linea.front() == '[' && linea.back() == ']') {
            actual = &partida[linea.substr(1, linea.size() - 2)];
        } else if (const auto igual = linea.find('='); actual && igual != std::string::npos) {
            (*actual)[limpiar(linea.substr(0, igual))] = limpiar(linea.substr(igual + 1));
        }
    }
    return partida;
}
\`\`\`
\`\`\`tests
cargar("[heroe]\\nnombre=Lia\\nnivel = 4") => {"heroe": {"nivel": "4", "nombre": "Lia"}}
cargar("[a]\\nx=1\\n; nota=9\\n[b]\\n[a]\\ny=2") => {"a": {"x": "1", "y": "2"}, "b": {}}
cargar("perdido=1\\n[a]") => {"a": {}}
cargar("") => {}
\`\`\`
\`\`\`hints
- Recuerda cuál es la sección abierta mientras lees.
- Puede ser su nombre o un puntero al mapa de esa sección.
- \`actual = &partida[nombre];\`
\`\`\`
\`\`\`mistakes
fail=3 | Un dato sin sección | Al principio no hay ninguna abierta. | Empieza sin sección y comprueba antes de guardar.
fail=2 | Los comentarios | \`; nota=9\` también tiene un \`=\`. | Descarta las líneas que empiezan con \`;\`.
\`\`\`
\`\`\`why
Los nodos de un \`std::map\` no se mudan al crecer, y por eso el puntero sigue siendo válido.
\`\`\`
`,g=`# La pila y el montón
Las variables locales viven en la **pila**: nacen y mueren solas al entrar y salir del bloque.
Lo que se pide con \`new\` vive en el **montón** hasta que alguien lo libere. Olvidarlo es una **fuga**.
Un **puntero** guarda una dirección: \`&x\` la da y \`*p\` sigue la flecha.
\`\`\`example
#include <iostream>

int main() {
    int oro = 5;
    int* p = &oro;
    *p = 9;
    std::cout << oro << " " << (p == &oro) << "\\n";
}
\`\`\`

## predict Seguir la flecha
\`\`\`code
#include <iostream>

int main() {
    int a = 1, b = 2;
    int* p = &a;
    *p = 10;
    p = &b;
    *p = 20;
    std::cout << a << " " << b << "\\n";
}
\`\`\`
\`\`\`why
Primero \`p\` señala a \`a\` y la cambia. Luego señala a \`b\`. Mover la flecha no copia nada.
\`\`\`
## complete La flecha vacía
\`\`\`code
#include <iostream>

void mirar(const int* p) {
    if (p == [[nullptr]]) std::cout << "nada\\n";
    else std::cout << [[*]]p << "\\n";
}

int main() {
    int gema = 7;
    mirar(&gema);
    mirar(nullptr);
}
\`\`\`
## write El mayor, por dirección
\`mayor(a, b)\`: recibe dos punteros a \`int\` y devuelve el puntero al mayor. Cualquiera puede ser \`nullptr\`: entonces devuelve el otro.
\`\`\`starter
int* mayor(int* a, int* b) {
    return a;
}

int prueba(int x, int y, bool sinA, bool sinB) {
    int* r = mayor(sinA ? nullptr : &x, sinB ? nullptr : &y);
    if (!r) return -1;
    *r += 100;
    return x * 1000 + y;
}
\`\`\`
\`\`\`solution
int* mayor(int* a, int* b) {
    if (!a) return b;
    if (!b) return a;
    return *a >= *b ? a : b;
}

int prueba(int x, int y, bool sinA, bool sinB) {
    int* r = mayor(sinA ? nullptr : &x, sinB ? nullptr : &y);
    if (!r) return -1;
    *r += 100;
    return x * 1000 + y;
}
\`\`\`
\`\`\`tests
prueba(3, 8, false, false) => 3108
prueba(9, 8, false, false) => 109008
prueba(9, 8, true, false) => 9108
prueba(9, 8, false, true) => 109008
prueba(9, 8, true, true) => -1
\`\`\`
\`\`\`hints
- Antes de seguir una flecha, comprueba que apunta a algo.
- Compara lo apuntado, pero devuelve el puntero.
- \`return *a >= *b ? a : b;\`
\`\`\`
\`\`\`mistakes
err~Segmentation | Seguiste una flecha vacía | \`*a\` con \`a\` igual a \`nullptr\` detiene el programa. | Revisa los dos punteros antes.
code~return a > b|a >= b | Comparaste direcciones | \`a > b\` compara dónde están, no cuánto valen. | Usa \`*a\` y \`*b\`.
\`\`\`
\`\`\`why
Devolver el puntero permite que quien llama cambie la variable original.
\`\`\`

# El guardián del cofre
**RAII**: un objeto toma un recurso al nacer y lo suelta al morir, en su **destructor** \`~Clase()\`.
Así no hay que acordarse: ocurre siempre, también si hay un error. Es la idea más importante de C++.
\`\`\`example
#include <iostream>

struct Puerta {
    Puerta() { std::cout << "abre\\n"; }
    ~Puerta() { std::cout << "cierra\\n"; }
};

int main() {
    {
        Puerta p;
        std::cout << "dentro\\n";
    }
    std::cout << "fuera\\n";
}
\`\`\`

## predict El orden de los adioses
\`\`\`code
#include <iostream>

struct Vela {
    char n;
    ~Vela() { std::cout << n; }
};

int main() {
    Vela a{'a'};
    Vela b{'b'};
    { Vela c{'c'}; }
    std::cout << "-";
}
\`\`\`
\`\`\`why
\`c\` muere al cerrar su bloque. Al final, lo último en nacer es lo primero en morir: \`b\` y luego \`a\`.
\`\`\`
## parsons Un contador honesto
\`\`\`code
#include <iostream>
int vivos = 0;
struct Slime {
    Slime() { vivos++; }
    ~Slime() { vivos--; }
};
int main() {
    { Slime a, b; std::cout << vivos; }
    std::cout << vivos << "\\n";
}
\`\`\`
## write Restaurar al salir
Completa \`Guardar\`: al crearse recuerda el valor de una variable, y al destruirse lo devuelve.
\`\`\`starter
struct Guardar {
    explicit Guardar(int& variable) {}
};

int volumen = 5;

int prueba(int nuevo, bool salir) {
    int dentro = 0;
    [&] {
        Guardar g(volumen);
        volumen = nuevo;
        dentro = volumen;
        if (salir) return;
        volumen = -1;
    }();
    return dentro * 100 + volumen;
}
\`\`\`
\`\`\`solution
struct Guardar {
    explicit Guardar(int& variable) : variable_(variable), antes_(variable) {}
    ~Guardar() { variable_ = antes_; }
    Guardar(const Guardar&) = delete;
    Guardar& operator=(const Guardar&) = delete;

private:
    int& variable_;
    int antes_;
};

int volumen = 5;

int prueba(int nuevo, bool salir) {
    int dentro = 0;
    [&] {
        Guardar g(volumen);
        volumen = nuevo;
        dentro = volumen;
        if (salir) return;
        volumen = -1;
    }();
    return dentro * 100 + volumen;
}
\`\`\`
\`\`\`tests
prueba(9, true) => 905
prueba(9, false) => 905
prueba(3, false) => 305
\`\`\`
\`\`\`hints
- Necesita dos datos: cuál es la variable y cuánto valía.
- Guarda una referencia a la variable y una copia del valor. El destructor los une.
- \`~Guardar() { variable_ = antes_; }\`
\`\`\`
\`\`\`mistakes
code~int variable_; | Guardaste una copia | Cambiar la copia no toca la variable original. | Guarda una referencia: \`int& variable_\`.
err~uninitialized reference|must be initialized | Las referencias nacen apuntando | No se pueden asignar después. | Usa la lista: \`: variable_(variable), antes_(variable)\`.
\`\`\`
\`\`\`why
Funciona con cualquier salida: un \`return\`, el final del bloque o una excepción.
\`\`\`

# Un solo dueño
\`std::unique_ptr\` es un puntero con dueño único: al morir, libera. Se crea con \`std::make_unique<T>(...)\`.
No se copia. Se **mueve** con \`std::move\`, y el anterior queda vacío.
\`\`\`example
#include <iostream>
#include <memory>

int main() {
    auto gema = std::make_unique<int>(7);
    auto otra = std::move(gema);
    std::cout << *otra << " " << (gema == nullptr) << "\\n";
}
\`\`\`

## predict La mudanza
\`\`\`code
#include <iostream>
#include <memory>
#include <string>
#include <utility>

int main() {
    auto a = std::make_unique<std::string>("mapa");
    auto b = std::make_unique<std::string>("soga");
    a = std::move(b);
    std::cout << *a << " " << (b ? "lleno" : "vacio") << "\\n";
}
\`\`\`
\`\`\`why
\`a\` libera \`mapa\` y se queda con \`soga\`. \`b\` ya no tiene nada.
\`\`\`
## complete Entregar la propiedad
\`\`\`code
#include <iostream>
#include <memory>

void guardar(std::unique_ptr<int> p) { std::cout << "guardo " << *p << "\\n"; }

int main() {
    auto oro = std::[[make_unique]]<int>(50);
    guardar(std::[[move]](oro));
    std::cout << (oro ? "sigue" : "se fue") << "\\n";
}
\`\`\`
## fix Fuga de partículas
\`explosion(n)\` crea partículas con \`new\` y nunca las libera. Usa un contenedor que se encargue, sin \`new\` ni \`delete\`.
\`\`\`starter
#include <vector>

struct Particle {
    static inline int vivas = 0;
    Particle() { vivas++; }
    Particle(const Particle&) { vivas++; }
    ~Particle() { vivas--; }
};

int explosion(int n) {
    Particle* burst = new Particle[n];
    return burst ? Particle::vivas : 0;
}

int prueba(int n) {
    int durante = explosion(n);
    return durante * 1000 + Particle::vivas;
}
\`\`\`
\`\`\`solution
#include <vector>

struct Particle {
    static inline int vivas = 0;
    Particle() { vivas++; }
    Particle(const Particle&) { vivas++; }
    ~Particle() { vivas--; }
};

int explosion(int n) {
    std::vector<Particle> burst(n);
    return Particle::vivas;
}

int prueba(int n) {
    int durante = explosion(n);
    return durante * 1000 + Particle::vivas;
}
\`\`\`
\`\`\`tests
prueba(100) => 100000
prueba(1) => 1000
prueba(0) => 0
\`\`\`
\`\`\`rules
forbid \\bnew\\b :: Sin \`new\`: deja que un contenedor sea el dueño.
forbid \\bdelete\\b :: Sin \`delete\`: el dueño libera solo.
\`\`\`
\`\`\`hints
- ¿Quién ya sabe pedir y soltar memoria para muchos elementos?
- Al salir de la función, un contenedor local se destruye con todo lo que tiene.
- \`std::vector<Particle> burst(n);\`
\`\`\`
\`\`\`mistakes
code~push_back|emplace_back | Se copian al crecer | Cada mudanza del vector copia las partículas. | Dale el tamaño al crearlo: \`burst(n)\`.
fail=1 | Siguen vivas | Algo de lo que creaste no se destruyó. | Usa un \`std::vector\` local.
\`\`\`
\`\`\`why
Si nadie escribe \`new\`, nadie puede olvidar el \`delete\`.
\`\`\`

# El descanso del sepulturero | respiro
\`std::shared_ptr\` permite varios dueños: lleva la cuenta y libera cuando se va el último.
Dos que se apuntan entre sí no se liberan nunca. Para romper el círculo está \`std::weak_ptr\`, que mira sin contar.
Úsalo solo cuando de verdad haya varios dueños.
\`\`\`example
#include <iostream>
#include <memory>

int main() {
    auto a = std::make_shared<int>(3);
    {
        auto b = a;
        std::cout << a.use_count() << "\\n";
    }
    std::cout << a.use_count() << "\\n";
}
\`\`\`

## predict Mirar sin sostener
\`\`\`code
#include <iostream>
#include <memory>

int main() {
    std::weak_ptr<int> mirada;
    {
        auto vela = std::make_shared<int>(1);
        mirada = vela;
        std::cout << mirada.expired();
    }
    std::cout << mirada.expired() << "\\n";
}
\`\`\`
\`\`\`why
Mientras \`vela\` vive, \`expired\` es falso. Al salir del bloque se apaga, porque \`weak_ptr\` no la sostiene.
\`\`\`
## complete Pedir prestado
\`\`\`code
#include <iostream>
#include <memory>

int main() {
    auto dueno = std::make_shared<int>(8);
    std::[[weak_ptr]]<int> mirada = dueno;
    if (auto p = mirada.[[lock]]()) std::cout << *p << "\\n";
}
\`\`\`
## fix El círculo que no muere
Un padre y su hijo se señalan entre sí, y nunca se destruyen. Arréglalo cambiando solo el tipo de un miembro.
\`\`\`starter
#include <memory>

int vivos = 0;

struct Nodo {
    std::shared_ptr<Nodo> hijo;
    std::shared_ptr<Nodo> padre;
    Nodo() { vivos++; }
    ~Nodo() { vivos--; }
};

int prueba(int familias) {
    for (int i = 0; i < familias; i++) {
        auto p = std::make_shared<Nodo>();
        p->hijo = std::make_shared<Nodo>();
        p->hijo->padre = p;
    }
    return vivos;
}
\`\`\`
\`\`\`solution
#include <memory>

int vivos = 0;

struct Nodo {
    std::shared_ptr<Nodo> hijo;
    std::weak_ptr<Nodo> padre;
    Nodo() { vivos++; }
    ~Nodo() { vivos--; }
};

int prueba(int familias) {
    for (int i = 0; i < familias; i++) {
        auto p = std::make_shared<Nodo>();
        p->hijo = std::make_shared<Nodo>();
        p->hijo->padre = p;
    }
    return vivos;
}
\`\`\`
\`\`\`tests
prueba(1) => 0
prueba(50) => 0
prueba(0) => 0
\`\`\`
\`\`\`hints
- Cada uno espera a que el otro lo suelte.
- El padre es dueño del hijo, pero el hijo solo necesita mirar al padre.
- \`std::weak_ptr<Nodo> padre;\`
\`\`\`
\`\`\`mistakes
code~weak_ptr<Nodo> hijo | El hijo se quedó sin dueño | Con \`weak_ptr\` en \`hijo\`, muere nada más nacer. | Cambia \`padre\`, no \`hijo\`.
err~unique_ptr | No puede haber un solo dueño | \`p\` ya es dueño del padre. | Usa \`std::weak_ptr\`.
\`\`\`
\`\`\`why
La propiedad va en una sola dirección: de arriba abajo.
\`\`\`

# Lo que ya no existe
Una referencia o puntero **colgante** señala algo que ya murió. Leerlo es **comportamiento indefinido**: puede fallar, o parecer que funciona.
Nunca devuelvas la dirección de una variable local. Devuelve el valor: C++ evita la copia.
\`\`\`example
#include <iostream>
#include <string>
#include <vector>

std::vector<std::string> crear() {
    std::vector<std::string> v{"uno", "dos"};
    return v;
}

int main() {
    std::cout << crear().size() << "\\n";
}
\`\`\`

## predict Copiar el dueño
\`\`\`code
#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{1, 2, 3};
    std::vector<int> b = a;
    b[0] = 99;
    std::cout << a[0] << " " << b[0] << "\\n";
}
\`\`\`
\`\`\`why
En C++, asignar un vector copia todo su contenido. Son dos independientes, al revés que en Python.
\`\`\`
## parsons Mover en vez de copiar
\`\`\`code
#include <iostream>
#include <string>
#include <utility>
#include <vector>
int main() {
    std::string carta(1000, 'x');
    std::vector<std::string> buzon;
    buzon.push_back(std::move(carta));
    std::cout << buzon[0].size() << "\\n";
}
\`\`\`
## fix La respuesta colgante
\`masLarga(a, b)\` devuelve una referencia a algo que ya murió. Arréglala.
\`\`\`starter
#include <string>

const std::string& masLarga(std::string a, std::string b) {
    return a.size() >= b.size() ? a : b;
}
\`\`\`
\`\`\`solution
#include <string>

std::string masLarga(const std::string& a, const std::string& b) {
    return a.size() >= b.size() ? a : b;
}
\`\`\`
\`\`\`tests
masLarga("sol", "eclipse de luna llena sobre el mar") => "eclipse de luna llena sobre el mar"
masLarga("aa", "bb") => "aa"
masLarga("", "") => ""
\`\`\`
\`\`\`rules
forbid const std::string& masLarga :: Devuelve el texto por valor, no una referencia.
\`\`\`
\`\`\`hints
- ¿Dónde viven \`a\` y \`b\`, y cuándo desaparecen?
- Los parámetros por copia mueren al terminar la función.
- Recibe por \`const&\` y devuelve por valor.
\`\`\`
\`\`\`mistakes
code~masLarga\\(std::string a | Funciona, con copias de más | Devolver por valor ya lo arregla. | Recibe con \`const std::string&\`.
fail=2 | En empate, el primero | Los dos miden lo mismo. | Usa \`>=\`.
\`\`\`
\`\`\`why
Devolver por valor nunca deja algo colgando, y el compilador suele ahorrarse la copia.
\`\`\`

# Jefe: El gestor de partículas | jefe
La cripta pierde memoria con cada explosión. Escribe un gestor que nunca lo haga.

## boss Reserva de partículas
\`Reserva(capacidad)\` crea todas sus partículas al principio y las reutiliza.
\`tomar()\` devuelve un \`Prestada\`, un objeto que se puede mover pero no copiar, o uno vacío si no quedan. \`libres()\` dice cuántas hay. Un \`Prestada\` devuelve su partícula al destruirse, y convertido a \`bool\` dice si tiene una.
Sin \`new\` ni \`delete\`.
\`\`\`starter
#include <memory>
#include <utility>
#include <vector>

struct Particula {
    static inline int creadas = 0;
    Particula() { creadas++; }
};

class Reserva;

int prueba(int caso) {
    Particula::creadas = 0;
    Reserva r(3);
    if (caso == 1) {
        auto a = r.tomar();
        { auto b = r.tomar(); }
        return r.libres();
    }
    if (caso == 2) {
        for (int i = 0; i < 100; i++) auto p = r.tomar();
        return Particula::creadas * 10 + r.libres();
    }
    if (caso == 3) {
        auto a = r.tomar(), b = r.tomar(), c = r.tomar(), d = r.tomar();
        return (a ? 1000 : 0) + (c ? 100 : 0) + (d ? 10 : 0) + r.libres();
    }
    auto a = r.tomar();
    auto b = std::move(a);
    a = r.tomar();
    a = std::move(b);
    return (a ? 100 : 0) + (b ? 10 : 0) + r.libres();
}
\`\`\`
\`\`\`solution
#include <utility>
#include <vector>

struct Particula {
    static inline int creadas = 0;
    Particula() { creadas++; }
};

class Reserva {
public:
    class Prestada {
    public:
        Prestada() = default;
        Prestada(Reserva* r, Particula* p) : reserva_(r), particula_(p) {}
        Prestada(Prestada&& o) noexcept
            : reserva_(std::exchange(o.reserva_, nullptr)),
              particula_(std::exchange(o.particula_, nullptr)) {}
        Prestada& operator=(Prestada&& o) noexcept {
            std::swap(reserva_, o.reserva_);
            std::swap(particula_, o.particula_);
            o.soltar();
            return *this;
        }
        ~Prestada() { soltar(); }
        explicit operator bool() const { return particula_ != nullptr; }

    private:
        void soltar() {
            if (particula_) reserva_->libres_.push_back(std::exchange(particula_, nullptr));
        }
        Reserva* reserva_ = nullptr;
        Particula* particula_ = nullptr;
    };

    explicit Reserva(int capacidad) : todas_(capacidad) {
        for (auto& p : todas_) libres_.push_back(&p);
    }

    Prestada tomar() {
        if (libres_.empty()) return {};
        Particula* p = libres_.back();
        libres_.pop_back();
        return {this, p};
    }

    int libres() const { return static_cast<int>(libres_.size()); }

private:
    std::vector<Particula> todas_;
    std::vector<Particula*> libres_;
};

int prueba(int caso) {
    Particula::creadas = 0;
    Reserva r(3);
    if (caso == 1) {
        auto a = r.tomar();
        { auto b = r.tomar(); }
        return r.libres();
    }
    if (caso == 2) {
        for (int i = 0; i < 100; i++) auto p = r.tomar();
        return Particula::creadas * 10 + r.libres();
    }
    if (caso == 3) {
        auto a = r.tomar(), b = r.tomar(), c = r.tomar(), d = r.tomar();
        return (a ? 1000 : 0) + (c ? 100 : 0) + (d ? 10 : 0) + r.libres();
    }
    auto a = r.tomar();
    auto b = std::move(a);
    a = r.tomar();
    a = std::move(b);
    return (a ? 100 : 0) + (b ? 10 : 0) + r.libres();
}
\`\`\`
\`\`\`tests
prueba(1) => 2
prueba(2) => 33
prueba(3) => 1100
prueba(4) => 102
\`\`\`
\`\`\`rules
forbid \\bnew\\b|\\bdelete\\s+\\w|delete\\[ :: Sin \`new\` ni \`delete\`: un vector guarda las partículas.
\`\`\`
\`\`\`hints
- La reserva es dueña de todo. \`Prestada\` solo sabe devolver.
- Un vector con las partículas y otro con punteros a las libres. El destructor de \`Prestada\` agrega el suyo.
- Al mover, el origen debe quedar vacío: \`std::exchange(o.particula_, nullptr)\`.
\`\`\`
\`\`\`mistakes
err~incomplete type|has no member | Falta la clase | \`Reserva\` solo está anunciada. | Escríbela completa, con \`tomar\` y \`libres\`.
fail=4 | Al mover se devolvió de más, o de menos | Asignar encima de una prestada debe soltar la que tenía. | Vacía el origen y libera la anterior.
\`\`\`
\`\`\`why
Es la misma idea que \`unique_ptr\`, pero en vez de liberar memoria devuelve la partícula.
\`\`\`
`,_=`# El plano y la torre
Una **clase** junta datos y funciones. \`private\` esconde los datos y \`public\` muestra lo que se puede usar.
El **constructor** se llama igual que la clase. La lista \`: pisos_(pisos)\` da valor a los datos al nacer.
Un método \`const\` promete no cambiar nada.
\`\`\`example
#include <iostream>

class Torre {
public:
    explicit Torre(int pisos) : pisos_(pisos) {}
    void crecer() { pisos_++; }
    int pisos() const { return pisos_; }

private:
    int pisos_;
};

int main() {
    Torre t(3);
    t.crecer();
    std::cout << t.pisos() << "\\n";
}
\`\`\`

## predict Dos torres
\`\`\`code
#include <iostream>

struct Torre {
    int pisos;
    void crecer() { pisos++; }
};

int main() {
    Torre a{2};
    Torre b = a;
    a.crecer();
    std::cout << a.pisos << b.pisos << "\\n";
}
\`\`\`
\`\`\`why
\`b\` es una copia. Crecer \`a\` no la toca.
\`\`\`
## complete El guardia
\`\`\`code
#include <iostream>
#include <string>

class Guardia {
[[public]]:
    explicit Guardia(std::string n) : nombre_(n) {}
    std::string saludar() [[const]] { return "Alto, soy " + nombre_; }

private:
    std::string nombre_;
};

int main() {
    const Guardia g("Bo");
    std::cout << g.saludar() << "\\n";
}
\`\`\`
## write El cofre con límite
Crea \`Cofre\`, con constructor \`Cofre(int limite)\`, \`int guardar(int oro)\` y \`int oro() const\`.
\`guardar\` suma sin pasar del límite y devuelve lo que no cupo. Los datos son privados.
\`\`\`starter
class Cofre {
};

int prueba(int limite, int a, int b) {
    Cofre c(limite);
    int sobra = c.guardar(a);
    sobra += c.guardar(b);
    const Cofre& leer = c;
    return sobra * 1000 + leer.oro();
}
\`\`\`
\`\`\`solution
#include <algorithm>

class Cofre {
public:
    explicit Cofre(int limite) : limite_(limite) {}

    int guardar(int oro) {
        const int cabe = std::min(oro, limite_ - oro_);
        oro_ += cabe;
        return oro - cabe;
    }

    int oro() const { return oro_; }

private:
    int limite_;
    int oro_ = 0;
};

int prueba(int limite, int a, int b) {
    Cofre c(limite);
    int sobra = c.guardar(a);
    sobra += c.guardar(b);
    const Cofre& leer = c;
    return sobra * 1000 + leer.oro();
}
\`\`\`
\`\`\`tests
prueba(100, 30, 50) => 80
prueba(100, 80, 50) => 30100
prueba(10, 25, 5) => 20010
\`\`\`
\`\`\`hints
- Hacen falta dos datos: el límite y el oro.
- Calcula cuánto cabe antes de sumar.
- \`const int cabe = std::min(oro, limite_ - oro_);\`
\`\`\`
\`\`\`mistakes
err~discards qualifiers|passing .const | Falta const | Un \`Cofre\` constante solo deja usar métodos que prometen no cambiarlo. | Escribe \`int oro() const\`.
err~is private | Todo quedó privado | En una \`class\`, lo que no se marca es privado. | Pon \`public:\` antes del constructor y los métodos.
\`\`\`
\`\`\`why
\`oro_ = 0\` en la declaración vale para todos los constructores.
\`\`\`

# Linajes
Una clase puede heredar de otra: \`class Mago : public Unidad\`.
Para que cada una responda a su manera, el método es \`virtual\`, y al cambiarlo se escribe \`override\`.
Un método \`= 0\` es **abstracto**: obliga a los hijos a escribirlo.
\`\`\`example
#include <iostream>
#include <memory>
#include <vector>

struct Unidad {
    virtual ~Unidad() = default;
    virtual int dano() const { return 1; }
};

struct Mago : Unidad {
    int dano() const override { return 8; }
};

int main() {
    std::vector<std::unique_ptr<Unidad>> tropa;
    tropa.push_back(std::make_unique<Unidad>());
    tropa.push_back(std::make_unique<Mago>());
    for (const auto& u : tropa) std::cout << u->dano() << "\\n";
}
\`\`\`

## predict Sin virtual
\`\`\`code
#include <iostream>

struct Animal {
    void a() const { std::cout << "..."; }
    virtual void b() const { std::cout << "???"; }
    virtual ~Animal() = default;
};

struct Lobo : Animal {
    void a() const { std::cout << "auu"; }
    void b() const override { std::cout << "grr"; }
};

int main() {
    Lobo l;
    const Animal& x = l;
    x.a();
    x.b();
    std::cout << "\\n";
}
\`\`\`
\`\`\`why
Sin \`virtual\`, decide el tipo de la referencia: Animal. Con \`virtual\`, decide el objeto real: Lobo.
\`\`\`
## complete Una figura abstracta
\`\`\`code
#include <iostream>

struct Figura {
    virtual ~Figura() = default;
    virtual int area() const [[= 0]];
};

struct Cuadrado : Figura {
    int lado = 4;
    int area() const [[override]] { return lado * lado; }
};

int main() {
    Cuadrado c;
    const Figura& f = c;
    std::cout << f.area() << "\\n";
}
\`\`\`
## write Tropas distintas
\`Unidad(int fuerza)\` tiene \`virtual int dano() const\`, que devuelve su fuerza. Crea \`Caballero\`, con el doble, y \`Curandero\`, con 0.
Completa \`danoTotal(tropa)\`, sin preguntar el tipo de nadie.
\`\`\`starter
#include <memory>
#include <vector>

struct Unidad {
    explicit Unidad(int f) : fuerza(f) {}
    virtual ~Unidad() = default;
    virtual int dano() const { return fuerza; }
    int fuerza;
};

int danoTotal(const std::vector<std::unique_ptr<Unidad>>& tropa) {
    return 0;
}

int prueba(int u, int c, int h) {
    std::vector<std::unique_ptr<Unidad>> t;
    t.push_back(std::make_unique<Unidad>(u));
    t.push_back(std::make_unique<Caballero>(c));
    t.push_back(std::make_unique<Curandero>(h));
    return danoTotal(t);
}
\`\`\`
\`\`\`solution
#include <memory>
#include <vector>

struct Unidad {
    explicit Unidad(int f) : fuerza(f) {}
    virtual ~Unidad() = default;
    virtual int dano() const { return fuerza; }
    int fuerza;
};

struct Caballero : Unidad {
    using Unidad::Unidad;
    int dano() const override { return Unidad::dano() * 2; }
};

struct Curandero : Unidad {
    using Unidad::Unidad;
    int dano() const override { return 0; }
};

int danoTotal(const std::vector<std::unique_ptr<Unidad>>& tropa) {
    int total = 0;
    for (const auto& u : tropa) total += u->dano();
    return total;
}

int prueba(int u, int c, int h) {
    std::vector<std::unique_ptr<Unidad>> t;
    t.push_back(std::make_unique<Unidad>(u));
    t.push_back(std::make_unique<Caballero>(c));
    t.push_back(std::make_unique<Curandero>(h));
    return danoTotal(t);
}
\`\`\`
\`\`\`tests
prueba(3, 5, 9) => 13
prueba(0, 1, 100) => 2
danoTotal({}) => 0
\`\`\`
\`\`\`hints
- Las dos clases heredan y solo cambian \`dano\`.
- \`using Unidad::Unidad;\` hereda el constructor.
- \`int dano() const override { return Unidad::dano() * 2; }\`
\`\`\`
\`\`\`mistakes
code~dynamic_cast|typeid | No preguntes el tipo | Con un \`if\` por clase, cada tropa nueva te obliga a volver aquí. | Llama a \`u->dano()\`.
code~int dano\\(\\) \\{|int dano\\(\\) override | Falta const | Sin \`const\` es otro método y no reemplaza al del padre. | Escribe \`int dano() const override\`.
\`\`\`
\`\`\`why
\`override\` hace que el compilador avise si el método no reemplaza a ninguno.
\`\`\`

# Copiar, mover o nada
**Regla del cero**: si tus datos ya saben cuidarse (\`vector\`, \`string\`, \`unique_ptr\`), no escribas destructor ni copias.
**Regla de los cinco**: si escribes uno de estos, piensa en todos: destructor, copia, asignación de copia, movimiento y asignación de movimiento.
\`\`\`example
#include <iostream>
#include <string>
#include <vector>

struct Mochila {
    std::string dueno;
    std::vector<std::string> cosas;
};

int main() {
    Mochila a{"Lia", {"soga"}};
    Mochila b = a;
    b.cosas.push_back("pan");
    std::cout << a.cosas.size() << b.cosas.size() << "\\n";
}
\`\`\`

## predict Copia o movimiento
\`\`\`code
#include <iostream>
#include <utility>

struct R {
    R() = default;
    R(const R&) { std::cout << "copia "; }
    R(R&&) noexcept { std::cout << "mueve "; }
};

int main() {
    R a;
    R b = a;
    R c = std::move(a);
    std::cout << "\\n";
}
\`\`\`
\`\`\`why
\`a\` tiene nombre, así que se copia. \`std::move\` avisa que ya no la necesitas, y se mueve.
\`\`\`
## parsons Prohibido copiar
\`\`\`code
#include <iostream>
#include <type_traits>
struct Llave {
    Llave() = default;
    Llave(const Llave&) = delete;
    Llave& operator=(const Llave&) = delete;
};
int main() {
    std::cout << std::is_copy_constructible_v<Llave> << "\\n";
}
\`\`\`
## fix El mapa compartido
Copiar un \`Mapa\` hace que los dos compartan la misma memoria, y la liberan dos veces. Aplica la regla del cero.
\`\`\`starter
#include <cstddef>
#include <vector>

class Mapa {
public:
    explicit Mapa(std::size_t n) : n_(n), casillas_(new int[n]()) {}
    ~Mapa() { delete[] casillas_; }
    int& en(std::size_t i) { return casillas_[i]; }
    std::size_t largo() const { return n_; }

private:
    std::size_t n_;
    int* casillas_;
};

int prueba(int n) {
    Mapa a(n);
    a.en(0) = 1;
    Mapa b = a;
    b.en(0) = 5;
    Mapa c(1);
    c = b;
    c.en(0) = 9;
    return a.en(0) * 100 + b.en(0) * 10 + c.en(0);
}
\`\`\`
\`\`\`solution
#include <cstddef>
#include <vector>

class Mapa {
public:
    explicit Mapa(std::size_t n) : casillas_(n) {}
    int& en(std::size_t i) { return casillas_[i]; }
    std::size_t largo() const { return casillas_.size(); }

private:
    std::vector<int> casillas_;
};

int prueba(int n) {
    Mapa a(n);
    a.en(0) = 1;
    Mapa b = a;
    b.en(0) = 5;
    Mapa c(1);
    c = b;
    c.en(0) = 9;
    return a.en(0) * 100 + b.en(0) * 10 + c.en(0);
}
\`\`\`
\`\`\`tests
prueba(4) => 159
prueba(1) => 159
prueba(1000) => 159
\`\`\`
\`\`\`rules
forbid \\bnew\\b|\\bdelete\\b :: Aplica la regla del cero: un contenedor que se cuide solo.
\`\`\`
\`\`\`hints
- La copia automática copia el puntero, no lo que señala.
- Cambia el puntero por algo que sepa copiarse.
- \`std::vector<int> casillas_;\`
\`\`\`
\`\`\`mistakes
code~shared_ptr | Siguen compartiendo | \`shared_ptr\` libera una sola vez, pero los dos ven los mismos datos. | Usa \`std::vector\`.
err~double free|abort | Se liberó dos veces | Los dos destructores sueltan la misma memoria. | Quita el destructor y usa un vector.
\`\`\`
\`\`\`why
Se borró código y desaparecieron tres errores a la vez.
\`\`\`

# El patio de armas | respiro
Los operadores también son funciones: \`operator+\`, \`operator==\`, \`operator<<\`.
En C++20, \`auto operator<=>(const T&) const = default;\` escribe todas las comparaciones por ti.
\`\`\`example
#include <compare>
#include <iostream>

struct Version {
    int mayor, menor;
    auto operator<=>(const Version&) const = default;
};

int main() {
    std::cout << (Version{1, 9} < Version{1, 10}) << "\\n";
    std::cout << (Version{2, 0} == Version{2, 0}) << "\\n";
}
\`\`\`

## predict Escribirse solo
\`\`\`code
#include <iostream>

struct Oro {
    int n;
};

std::ostream& operator<<(std::ostream& s, const Oro& o) { return s << o.n << " monedas"; }

int main() {
    std::cout << Oro{5} << " y " << Oro{7} << "\\n";
}
\`\`\`
\`\`\`why
\`operator<<\` devuelve el mismo flujo, y por eso se puede encadenar.
\`\`\`
## complete Sumar bolsas
\`\`\`code
#include <iostream>

struct Bolsa {
    int oro;
    Bolsa [[operator+]](const Bolsa& otra) const { return {oro + otra.oro}; }
};

int main() {
    std::cout << (Bolsa{3} [[+]] Bolsa{4}).oro << "\\n";
}
\`\`\`
## write Vectores
Completa \`Vec\` con \`+\`, \`*\` por un entero, \`==\` y \`<<\`, que escribe \`(1, 2)\`.
\`\`\`starter
#include <iostream>
#include <sstream>
#include <string>

struct Vec {
    int x, y;
};

std::string texto(const Vec& v) {
    std::ostringstream s;
    s << v;
    return s.str();
}
\`\`\`
\`\`\`solution
#include <iostream>
#include <sstream>
#include <string>

struct Vec {
    int x, y;
    bool operator==(const Vec&) const = default;
};

Vec operator+(Vec a, Vec b) { return {a.x + b.x, a.y + b.y}; }
Vec operator*(Vec v, int n) { return {v.x * n, v.y * n}; }
std::ostream& operator<<(std::ostream& s, Vec v) { return s << '(' << v.x << ", " << v.y << ')'; }

std::string texto(const Vec& v) {
    std::ostringstream s;
    s << v;
    return s.str();
}
\`\`\`
\`\`\`tests
texto(Vec{1, 2} + Vec{3, 4}) => "(4, 6)"
texto(Vec{1, 2} * 3) => "(3, 6)"
(Vec{1, 2} == Vec{1, 2}) => true
(Vec{1, 2} == Vec{1, 3}) => false
\`\`\`
\`\`\`hints
- Cada operador es una función con ese nombre.
- \`+\` y \`*\` devuelven un \`Vec\` nuevo. \`<<\` devuelve el flujo que recibió.
- \`return s << '(' << v.x << ", " << v.y << ')';\`
\`\`\`
\`\`\`mistakes
err~no match for .operator<<|invalid operands to binary expression .* .<< | Falta operator<< | El flujo no sabe escribir un \`Vec\`. | Escribe la función fuera de la clase.
err~void value|return-statement with no value | Devuelve el flujo | Sin él no se puede encadenar. | Termina con \`return s\`.
\`\`\`
\`\`\`why
Con \`= default\`, el compilador compara todos los campos, también los que agregues mañana.
\`\`\`

# Partes, no parientes
Hereda solo cuando algo **es** otra cosa. Si algo **tiene** otra cosa, guárdala dentro: es **composición**.
Un personaje tiene un arma. Cambiar el arma no debería cambiar qué clase de personaje es.
\`\`\`example
#include <functional>
#include <iostream>
#include <utility>

struct Heroe {
    std::function<int()> arma;
    int golpear() const { return arma ? arma() : 1; }
};

int main() {
    Heroe h;
    std::cout << h.golpear();
    h.arma = [] { return 7; };
    std::cout << h.golpear() << "\\n";
}
\`\`\`

## predict El corte
\`\`\`code
#include <iostream>

struct Base {
    virtual ~Base() = default;
    virtual int n() const { return 1; }
};

struct Hija : Base {
    int n() const override { return 2; }
};

int porCopia(Base b) { return b.n(); }
int porReferencia(const Base& b) { return b.n(); }

int main() {
    Hija h;
    std::cout << porCopia(h) << porReferencia(h) << "\\n";
}
\`\`\`
\`\`\`why
Al copiar una \`Hija\` en una \`Base\` se pierde lo de la hija. Por eso los objetos con \`virtual\` se pasan por referencia o puntero.
\`\`\`
## parsons Un motor intercambiable
\`\`\`code
#include <iostream>
struct Motor {
    int fuerza;
};
struct Barco {
    Motor motor;
    int velocidad() const { return motor.fuerza * 2; }
};
int main() {
    Barco b{Motor{5}};
    b.motor = Motor{9};
    std::cout << b.velocidad() << "\\n";
}
\`\`\`
## write Efectos que se suman
Un \`Heroe\` tiene ataque base y una lista de efectos, que son funciones \`int -> int\`. \`agregar(efecto)\` añade uno y devuelve el héroe, para encadenar. \`ataque()\` aplica todos en orden.
\`\`\`starter
#include <functional>
#include <vector>

class Heroe {
public:
    explicit Heroe(int base) {}
};

int prueba(int base, bool doble) {
    Heroe h(base);
    h.agregar([](int a) { return a + 3; });
    if (doble) h.agregar([](int a) { return a * 2; }).agregar([](int a) { return a - 1; });
    return h.ataque();
}
\`\`\`
\`\`\`solution
#include <functional>
#include <utility>
#include <vector>

class Heroe {
public:
    explicit Heroe(int base) : base_(base) {}

    Heroe& agregar(std::function<int(int)> efecto) {
        efectos_.push_back(std::move(efecto));
        return *this;
    }

    int ataque() const {
        int total = base_;
        for (const auto& efecto : efectos_) total = efecto(total);
        return total;
    }

private:
    int base_;
    std::vector<std::function<int(int)>> efectos_;
};

int prueba(int base, bool doble) {
    Heroe h(base);
    h.agregar([](int a) { return a + 3; });
    if (doble) h.agregar([](int a) { return a * 2; }).agregar([](int a) { return a - 1; });
    return h.ataque();
}
\`\`\`
\`\`\`tests
prueba(5, false) => 8
prueba(5, true) => 15
Heroe(4).ataque() => 4
\`\`\`
\`\`\`hints
- \`std::function<int(int)>\` guarda cualquier función con esa forma.
- Cada efecto recibe lo que dejó el anterior.
- Para encadenar, devuelve \`*this\` por referencia.
\`\`\`
\`\`\`mistakes
code~Heroe agregar\\( | Encadenaste copias | Al devolver una copia, el segundo efecto se agrega a otro héroe. | Devuelve \`Heroe&\`.
fail=2 | El orden de los efectos | (5 + 3) × 2 − 1 es 15. | Recorre la lista desde el primero.
\`\`\`
\`\`\`why
Con herencia harían falta clases como \`HeroeConDobleYMenosUno\`. Con composición, los efectos se combinan solos.
\`\`\`

# Jefe: Sistema de entidades | jefe
La ciudadela necesita un motor pequeño donde convivan criaturas distintas.

## boss El mundo vivo
\`Entidad(nombre, vida)\` tiene \`virtual void actuar(Mundo&)\`, que no hace nada.
\`Veneno\` quita 2 de vida a todas las demás. \`Curador\` suma 3 a la que tenga menos vida (en empate, la primera).
\`Mundo\` tiene \`agregar(std::unique_ptr<Entidad>)\` y \`turno()\`: actúan en orden las que siguen vivas, y al final se retiran las muertas. \`estado()\` da un mapa de nombre a vida.
\`\`\`starter
#include <map>
#include <memory>
#include <string>
#include <vector>

class Mundo;

struct Entidad {
    Entidad(std::string n, int v) : nombre(n), vida(v) {}
    virtual ~Entidad() = default;
    std::string nombre;
    int vida;
};

std::map<std::string, int> simular(const std::string& tipos, std::vector<int> vidas, int turnos) {
    Mundo m;
    for (std::size_t i = 0; i < tipos.size(); i++) {
        const std::string n(1, static_cast<char>('a' + i));
        if (tipos[i] == 'v') m.agregar(std::make_unique<Veneno>(n, vidas[i]));
        else if (tipos[i] == 'c') m.agregar(std::make_unique<Curador>(n, vidas[i]));
        else m.agregar(std::make_unique<Entidad>(n, vidas[i]));
    }
    for (int t = 0; t < turnos; t++) m.turno();
    return m.estado();
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <map>
#include <memory>
#include <string>
#include <utility>
#include <vector>

class Mundo;

struct Entidad {
    Entidad(std::string n, int v) : nombre(std::move(n)), vida(v) {}
    virtual ~Entidad() = default;
    virtual void actuar(Mundo&) {}
    std::string nombre;
    int vida;
};

class Mundo {
public:
    void agregar(std::unique_ptr<Entidad> e) { entidades.push_back(std::move(e)); }

    void turno() {
        for (std::size_t i = 0; i < entidades.size(); i++) {
            if (entidades[i]->vida > 0) entidades[i]->actuar(*this);
        }
        std::erase_if(entidades, [](const auto& e) { return e->vida <= 0; });
    }

    std::map<std::string, int> estado() const {
        std::map<std::string, int> m;
        for (const auto& e : entidades) m[e->nombre] = e->vida;
        return m;
    }

    std::vector<std::unique_ptr<Entidad>> entidades;
};

struct Veneno : Entidad {
    using Entidad::Entidad;
    void actuar(Mundo& m) override {
        for (const auto& e : m.entidades) {
            if (e.get() != this) e->vida -= 2;
        }
    }
};

struct Curador : Entidad {
    using Entidad::Entidad;
    void actuar(Mundo& m) override {
        const auto menor = std::min_element(
            m.entidades.begin(), m.entidades.end(),
            [](const auto& a, const auto& b) { return a->vida < b->vida; });
        (*menor)->vida += 3;
    }
};

std::map<std::string, int> simular(const std::string& tipos, std::vector<int> vidas, int turnos) {
    Mundo m;
    for (std::size_t i = 0; i < tipos.size(); i++) {
        const std::string n(1, static_cast<char>('a' + i));
        if (tipos[i] == 'v') m.agregar(std::make_unique<Veneno>(n, vidas[i]));
        else if (tipos[i] == 'c') m.agregar(std::make_unique<Curador>(n, vidas[i]));
        else m.agregar(std::make_unique<Entidad>(n, vidas[i]));
    }
    for (int t = 0; t < turnos; t++) m.turno();
    return m.estado();
}
\`\`\`
\`\`\`tests
simular("e", {5}, 3) => {"a": 5}
simular("ve", {4, 5}, 2) => {"a": 4, "b": 1}
simular("ve", {4, 5}, 3) => {"a": 4}
simular("ce", {6, 1}, 1) => {"a": 6, "b": 4}
simular("vv", {9, 2}, 1) => {"a": 9}
\`\`\`
\`\`\`hints
- \`Mundo\` debe estar completo antes de escribir \`actuar\` en las hijas.
- Primero \`Entidad\`, luego \`Mundo\`, y después \`Veneno\` y \`Curador\`.
- Para saltarse a sí misma: \`e.get() != this\`.
\`\`\`
\`\`\`mistakes
err~incomplete type|aggregate .* has incomplete | Mundo solo está anunciado | Con \`class Mundo;\` se puede usar \`Mundo&\`, pero no sus métodos. | Escribe la clase antes que las hijas.
fail=5 | Una muerta actuó | \`b\` queda en 0 por el veneno de \`a\`. | Comprueba la vida antes de cada turno.
\`\`\`
\`\`\`why
El mundo es el único dueño de las entidades, y las criaturas nuevas no lo obligan a cambiar.
\`\`\`
`,v=`# El frasco que explota
Una **excepción** interrumpe el camino normal: se lanza con \`throw\` y se atrapa con \`catch\`, siempre por referencia constante.
Al salir, los destructores de todo lo creado se ejecutan. Por eso RAII y excepciones se llevan bien.
\`\`\`example
#include <iostream>
#include <stdexcept>

int dividir(int a, int b) {
    if (b == 0) throw std::invalid_argument("entre cero no");
    return a / b;
}

int main() {
    try {
        std::cout << dividir(8, 2) << "\\n" << dividir(1, 0);
    } catch (const std::exception& e) {
        std::cout << e.what() << "\\n";
    }
}
\`\`\`

## predict Lo que se limpia
\`\`\`code
#include <iostream>
#include <stdexcept>

struct Vela {
    ~Vela() { std::cout << "apaga "; }
};

int main() {
    try {
        Vela v;
        throw std::runtime_error("x");
        std::cout << "nunca ";
    } catch (const std::runtime_error&) {
        std::cout << "atrapa\\n";
    }
}
\`\`\`
\`\`\`why
Primero se destruye la vela y después entra el \`catch\`.
\`\`\`
## complete La posición segura
\`\`\`code
#include <iostream>
#include <stdexcept>
#include <vector>

int main() {
    std::vector<int> v{1, 2};
    [[try]] {
        std::cout << v.[[at]](5);
    } catch (const std::out_of_range&) {
        std::cout << "no existe\\n";
    }
}
\`\`\`
## write Retirar del banco
Crea \`FondosInsuficientes\`, que hereda de \`std::runtime_error\` y tiene \`int faltan\`. \`retirar(saldo, monto)\` devuelve el saldo nuevo.
Con un monto de 0 o menos lanza \`std::invalid_argument\`. Si no alcanza, lanza \`FondosInsuficientes\`.
\`\`\`starter
#include <stdexcept>
#include <string>

int retirar(int saldo, int monto) {
    return saldo - monto;
}

int prueba(int saldo, int monto) {
    try {
        return retirar(saldo, monto);
    } catch (const FondosInsuficientes& e) {
        return -e.faltan;
    } catch (const std::invalid_argument&) {
        return -1000;
    }
}
\`\`\`
\`\`\`solution
#include <stdexcept>
#include <string>

struct FondosInsuficientes : std::runtime_error {
    explicit FondosInsuficientes(int n)
        : std::runtime_error("faltan " + std::to_string(n)), faltan(n) {}
    int faltan;
};

int retirar(int saldo, int monto) {
    if (monto <= 0) throw std::invalid_argument("el monto debe ser mayor que 0");
    if (monto > saldo) throw FondosInsuficientes(monto - saldo);
    return saldo - monto;
}

int prueba(int saldo, int monto) {
    try {
        return retirar(saldo, monto);
    } catch (const FondosInsuficientes& e) {
        return -e.faltan;
    } catch (const std::invalid_argument&) {
        return -1000;
    }
}
\`\`\`
\`\`\`tests
prueba(100, 30) => 70
prueba(100, 100) => 0
prueba(100, 107) => -7
prueba(100, -5) => -1000
\`\`\`
\`\`\`hints
- Una excepción propia es una clase que hereda de otra y lleva datos.
- Comprueba lo que está mal antes de restar.
- \`struct FondosInsuficientes : std::runtime_error { ... int faltan; };\`
\`\`\`
\`\`\`mistakes
err~no default constructor|no matching function | El padre pide un mensaje | \`std::runtime_error\` no se crea sin texto. | Pásalo en la lista: \`: std::runtime_error("...")\`.
fail=4 | Un monto negativo suma | Restar −5 aumenta el saldo. | Rechaza los montos de 0 o menos.
\`\`\`
\`\`\`why
Llevar el dato en la excepción evita que quien la atrapa tenga que leer el mensaje.
\`\`\`

# Avisar sin gritar
No todo fallo merece una excepción. Si que falte es normal, devuelve \`std::optional<T>\`: un valor o \`std::nullopt\`.
\`valor.value_or(0)\` da el contenido o el de reserva.
\`\`\`example
#include <iostream>
#include <map>
#include <optional>
#include <string>

std::optional<int> precio(const std::string& p) {
    static const std::map<std::string, int> t{{"pan", 3}};
    if (const auto it = t.find(p); it != t.end()) return it->second;
    return std::nullopt;
}

int main() {
    std::cout << precio("pan").value_or(0) << precio("uva").value_or(0) << "\\n";
}
\`\`\`

## predict Cero no es nada
\`\`\`code
#include <iostream>
#include <optional>

int main() {
    std::optional<int> a = 0;
    std::optional<int> b;
    std::cout << a.has_value() << b.has_value() << "\\n";
}
\`\`\`
\`\`\`why
\`a\` contiene un cero, que es un valor. \`b\` está vacío.
\`\`\`
## parsons El primero que sirve
\`\`\`code
#include <iostream>
#include <optional>
std::optional<int> mitad(int n) {
    if (n % 2 != 0) return std::nullopt;
    return n / 2;
}
int main() {
    if (auto m = mitad(10)) std::cout << *m << "\\n";
}
\`\`\`
## write Encadenar lo que puede faltar
\`jefeDelJefe(jefes, nombre)\`: \`jefes\` une cada persona con su jefe. Devuelve el jefe de su jefe, o \`std::nullopt\` si falta alguno de los dos.
\`\`\`starter
#include <map>
#include <optional>
#include <string>

using Jefes = std::map<std::string, std::string>;

std::optional<std::string> jefeDelJefe(const Jefes& jefes, const std::string& nombre) {
    return std::nullopt;
}

const Jefes J{{"ana", "bo"}, {"bo", "cruz"}, {"dani", "eva"}};
\`\`\`
\`\`\`solution
#include <map>
#include <optional>
#include <string>

using Jefes = std::map<std::string, std::string>;

std::optional<std::string> jefe(const Jefes& jefes, const std::string& nombre) {
    const auto it = jefes.find(nombre);
    if (it == jefes.end()) return std::nullopt;
    return it->second;
}

std::optional<std::string> jefeDelJefe(const Jefes& jefes, const std::string& nombre) {
    const auto primero = jefe(jefes, nombre);
    return primero ? jefe(jefes, *primero) : std::nullopt;
}

const Jefes J{{"ana", "bo"}, {"bo", "cruz"}, {"dani", "eva"}};
\`\`\`
\`\`\`tests
jefeDelJefe(J, "ana") => "cruz"
jefeDelJefe(J, "bo") => nullopt
jefeDelJefe(J, "dani") => nullopt
jefeDelJefe(J, "nadie") => nullopt
\`\`\`
\`\`\`hints
- Es la misma búsqueda dos veces: escribe una función para una sola.
- Si la primera no encuentra nada, no hay segunda.
- \`if (it == jefes.end()) return std::nullopt;\`
\`\`\`
\`\`\`mistakes
err~discards qualifiers|passing .const | [] quiere escribir | \`jefes[nombre]\` crea la clave si falta, y el mapa es constante. | Usa \`find\`.
err~out_of_range | at lanza si no está | Aquí que falte es normal. | Usa \`find\` y compara con \`end()\`.
\`\`\`
\`\`\`why
El tipo de retorno ya dice que puede no haber respuesta.
\`\`\`

# Lupas y pruebas
\`assert(condición)\` detiene el programa si es falsa. \`static_assert\` lo comprueba al compilar.
Un buen test prepara, ejecuta y comprueba, y prueba los bordes: vacío, uno, el último.
Las bibliotecas más usadas son GoogleTest y Catch2.
\`\`\`example
#include <cassert>
#include <iostream>

int doble(int n) { return n * 2; }

int main() {
    assert(doble(3) == 6);
    assert(doble(0) == 0);
    std::cout << "todo bien\\n";
}
\`\`\`

## predict Un mini marco de pruebas
\`\`\`code
#include <iostream>

int fallos = 0;
void comprueba(bool ok) { if (!ok) fallos++; }
int mayor(int a, int b) { return a > b ? a : a; }

int main() {
    comprueba(mayor(5, 2) == 5);
    comprueba(mayor(2, 5) == 5);
    comprueba(mayor(3, 3) == 3);
    std::cout << fallos << "\\n";
}
\`\`\`
\`\`\`why
La función siempre devuelve \`a\`. Solo lo descubre el caso en que el mayor va segundo.
\`\`\`
## complete Al compilar
\`\`\`code
#include <iostream>

constexpr int cubo(int n) { return n * n * n; }

int main() {
    [[static_assert]](cubo(2) [[==]] 8, "cubo está mal");
    std::cout << "compiló\\n";
}
\`\`\`
## write Atrapa el bug
\`revisar(f)\`: recibe una función que debería decir si un año es bisiesto. Devuelve \`true\` si es correcta y \`false\` si falla en algún caso.
Las pruebas le darán una correcta y tres con bugs.
\`\`\`starter
#include <functional>

bool revisar(const std::function<bool(int)>& f) {
    return f(2024);
}

bool buena(int y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }
bool sinSiglos(int y) { return y % 4 == 0; }
bool sin400(int y) { return y % 4 == 0 && y % 100 != 0; }
bool siempre(int) { return true; }
\`\`\`
\`\`\`solution
#include <functional>

bool revisar(const std::function<bool(int)>& f) {
    return f(2024) && !f(2023) && !f(1900) && f(2000);
}

bool buena(int y) { return y % 4 == 0 && (y % 100 != 0 || y % 400 == 0); }
bool sinSiglos(int y) { return y % 4 == 0; }
bool sin400(int y) { return y % 4 == 0 && y % 100 != 0; }
bool siempre(int) { return true; }
\`\`\`
\`\`\`tests
revisar(buena) => true
revisar(sinSiglos) => false
revisar(sin400) => false
revisar(siempre) => false
\`\`\`
\`\`\`hints
- Cada bug se nota en un año distinto.
- Busca un año para cada regla: normal, no bisiesto, siglo y siglo especial.
- \`return f(2024) && !f(2023) && ...\`
\`\`\`
\`\`\`mistakes
fail=2 | Falta un siglo | 1900 se divide entre 4 y no es bisiesto. | Agrega \`!f(1900)\`.
fail=3 | Falta el siglo especial | 2000 sí es bisiesto. | Agrega \`f(2000)\`.
\`\`\`
\`\`\`why
Cuatro casos bien elegidos bastan para separar la buena de las otras tres.
\`\`\`

# La hora del café | respiro
Compila siempre con avisos: \`-Wall -Wextra\`. Muchos bugs salen ahí.
Los **sanitizers** encuentran lo invisible: \`-fsanitize=address,undefined\` avisa de memoria mal usada y de comportamiento indefinido.
Un depurador, como \`gdb\` o el de tu editor, detiene el programa y te deja ver cada variable.
\`\`\`example
#include <iostream>

#define VER(x) std::cout << #x << " = " << (x) << "\\n"

int main() {
    int vida = 7;
    VER(vida);
    VER(vida * 2);
}
\`\`\`

## predict El igual que falta
\`\`\`code
#include <iostream>

int main() {
    int vidas = 0;
    if ((vidas = 3)) std::cout << "con ";
    std::cout << vidas << "\\n";
}
\`\`\`
\`\`\`why
\`=\` guarda el 3 y la condición vale 3, que cuenta como cierto. \`-Wall\` avisa cuando faltan los paréntesis dobles.
\`\`\`
## complete Compilar con lupa
\`\`\`code
#include <iostream>
#include <string>

int main() {
    std::string orden = "g++ -std=c++20 -[[Wall]] -Wextra -fsanitize=[[address]] main.cpp";
    std::cout << orden.size() << "\\n";
}
\`\`\`
## fix El promedio tramposo
\`promedio(notas)\` debe dar 0 sin notas y conservar los decimales. Ahora falla en los dos casos. Arréglala.
\`\`\`starter
#include <cstddef>
#include <vector>

double promedio(const std::vector<int>& notas) {
    int suma = 0;
    for (std::size_t i = 0; i <= notas.size(); i++) suma += notas.at(i);
    return suma / static_cast<int>(notas.size());
}
\`\`\`
\`\`\`solution
#include <cstddef>
#include <vector>

double promedio(const std::vector<int>& notas) {
    if (notas.empty()) return 0;
    int suma = 0;
    for (int nota : notas) suma += nota;
    return static_cast<double>(suma) / static_cast<double>(notas.size());
}
\`\`\`
\`\`\`tests
promedio({3, 4}) => 3.5
promedio({}) => 0
promedio({10}) => 10
promedio({0, 0, 1, 1}) => 0.5
\`\`\`
\`\`\`hints
- Hay tres bugs: uno en el bucle, uno en la división y uno con la lista vacía.
- La última posición es \`size() - 1\`. Un \`for\` sobre los elementos evita el problema.
- \`if (notas.empty()) return 0;\`
\`\`\`
\`\`\`mistakes
err~out_of_range | Una vuelta de más | \`i <= size()\` llega a una posición que no existe. | Usa \`<\`, o recorre los elementos directamente.
fail=1 | La división cortó | Entre enteros, 7 / 2 es 3. | Convierte a \`double\` antes de dividir.
\`\`\`
\`\`\`why
\`.at()\` convirtió un error silencioso en uno que se ve.
\`\`\`

# El caso mínimo
Una función que depende del reloj, del azar o del disco es difícil de probar. Recíbelos como parámetro.
Marca con \`noexcept\` lo que nunca lanza, y con \`[[nodiscard]]\` lo que no se debe ignorar.
\`\`\`example
#include <functional>
#include <iostream>
#include <string>

[[nodiscard]] std::string saludo(const std::function<int()>& hora) {
    return hora() < 12 ? "buenos dias" : "buenas tardes";
}

int main() {
    std::cout << saludo([] { return 9; }) << "\\n";
}
\`\`\`

## predict Un doble de pruebas
\`\`\`code
#include <iostream>

template <class Reloj>
int precio(int base, Reloj dia) { return dia() == 5 ? base / 2 : base; }

int main() {
    std::cout << precio(20, [] { return 5; }) << precio(20, [] { return 1; }) << "\\n";
}
\`\`\`
\`\`\`why
Cada llamada trae su propio día. No hay que esperar al viernes para probar la rebaja.
\`\`\`
## parsons Falso y verdadero
\`\`\`code
#include <iostream>
#include <string>
struct Correo {
    virtual ~Correo() = default;
    virtual void enviar(const std::string& t) = 0;
};
struct Falso : Correo {
    std::string ultimo;
    void enviar(const std::string& t) override { ultimo = t; }
};
int main() { Falso f; f.enviar("hola"); std::cout << f.ultimo << "\\n"; }
\`\`\`
## write Reintentar
\`reintentar(accion, veces)\`: llama a \`accion()\` y devuelve su resultado. Si lanza \`std::runtime_error\`, prueba otra vez, hasta \`veces\` intentos. Si todos fallan, deja salir la última. Otras excepciones salen enseguida.
\`\`\`starter
#include <stdexcept>

template <class F>
int reintentar(F accion, int veces) {
    return accion();
}

int prueba(int fallos, int veces, bool logico) {
    int llamadas = 0;
    try {
        reintentar([&] {
            if (++llamadas <= fallos) {
                if (logico) throw std::logic_error("bug");
                throw std::runtime_error("red");
            }
            return 1;
        }, veces);
        return llamadas;
    } catch (const std::exception&) {
        return -llamadas;
    }
}
\`\`\`
\`\`\`solution
#include <stdexcept>

template <class F>
int reintentar(F accion, int veces) {
    for (int intento = 1;; intento++) {
        try {
            return accion();
        } catch (const std::runtime_error&) {
            if (intento >= veces) throw;
        }
    }
}

int prueba(int fallos, int veces, bool logico) {
    int llamadas = 0;
    try {
        reintentar([&] {
            if (++llamadas <= fallos) {
                if (logico) throw std::logic_error("bug");
                throw std::runtime_error("red");
            }
            return 1;
        }, veces);
        return llamadas;
    } catch (const std::exception&) {
        return -llamadas;
    }
}
\`\`\`
\`\`\`tests
prueba(0, 3, false) => 1
prueba(2, 3, false) => 3
prueba(5, 3, false) => -3
prueba(1, 3, true) => -1
\`\`\`
\`\`\`hints
- Un bucle con un \`try\` dentro: si sale bien, \`return\` termina todo.
- En el último intento, vuelve a lanzar lo que atrapaste.
- \`throw;\` solo, sin nada detrás, relanza la actual.
\`\`\`
\`\`\`mistakes
code~catch \\(const std::exception|catch \\(\\.\\.\\.\\) | Atrapaste de más | Un \`logic_error\` es un bug: repetirlo no lo arregla. | Atrapa solo \`std::runtime_error\`.
code~throw e; | Se perdió el tipo | \`throw e\` lanza una copia recortada. | Usa \`throw;\`.
\`\`\`
\`\`\`why
\`throw;\` conserva la excepción original, con su tipo y sus datos.
\`\`\`

# Jefe: Suite de combate | jefe
El laboratorio tiene cinco versiones del sistema de combate. Solo una es sana.

## boss Caza de mutantes
\`detectar(combate)\`: devuelve \`true\` si la versión es correcta.
\`combate(vida, golpes)\` resta cada golpe, ignora los que son 0 o negativos, nunca baja de 0 y no modifica el vector.
Con una \`vida\` negativa debe lanzar \`std::invalid_argument\`.
\`\`\`starter
#include <algorithm>
#include <functional>
#include <stdexcept>
#include <vector>

using Combate = std::function<int(int, std::vector<int>&)>;

bool detectar(const Combate& combate) {
    return true;
}

int restar(int vida, const std::vector<int>& g, bool cura) {
    for (int x : g) if (x > 0 || cura) vida -= x;
    return vida;
}
int sana(int v, std::vector<int>& g) {
    if (v < 0) throw std::invalid_argument("vida");
    return std::max(0, restar(v, g, false));
}
int cura(int v, std::vector<int>& g) {
    if (v < 0) throw std::invalid_argument("vida");
    return std::max(0, restar(v, g, true));
}
int negativa(int v, std::vector<int>& g) {
    if (v < 0) throw std::invalid_argument("vida");
    return restar(v, g, false);
}
int calla(int v, std::vector<int>& g) { return std::max(0, restar(v, g, false)); }
int ensucia(int v, std::vector<int>& g) {
    const int r = sana(v, g);
    g.clear();
    return r;
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <functional>
#include <stdexcept>
#include <vector>

using Combate = std::function<int(int, std::vector<int>&)>;

bool detectar(const Combate& combate) {
    struct Caso {
        int vida;
        std::vector<int> golpes;
        int esperado;
    };
    for (auto [vida, golpes, esperado] :
         {Caso{20, {5, 3}, 12}, Caso{20, {}, 20}, Caso{10, {-5, 4}, 6}, Caso{5, {50}, 0}}) {
        const auto copia = golpes;
        if (combate(vida, golpes) != esperado || golpes != copia) return false;
    }
    try {
        std::vector<int> nada;
        combate(-1, nada);
    } catch (const std::invalid_argument&) {
        return true;
    }
    return false;
}

int restar(int vida, const std::vector<int>& g, bool cura) {
    for (int x : g) if (x > 0 || cura) vida -= x;
    return vida;
}
int sana(int v, std::vector<int>& g) {
    if (v < 0) throw std::invalid_argument("vida");
    return std::max(0, restar(v, g, false));
}
int cura(int v, std::vector<int>& g) {
    if (v < 0) throw std::invalid_argument("vida");
    return std::max(0, restar(v, g, true));
}
int negativa(int v, std::vector<int>& g) {
    if (v < 0) throw std::invalid_argument("vida");
    return restar(v, g, false);
}
int calla(int v, std::vector<int>& g) { return std::max(0, restar(v, g, false)); }
int ensucia(int v, std::vector<int>& g) {
    const int r = sana(v, g);
    g.clear();
    return r;
}
\`\`\`
\`\`\`tests
detectar(sana) => true
detectar(cura) => false
detectar(negativa) => false
detectar(calla) => false
detectar(ensucia) => false
\`\`\`
\`\`\`hints
- Hay una regla por versión rota: escribe un caso para cada una.
- Compara el resultado y también que el vector siga igual. Para la excepción hace falta un \`try\`.
- \`const auto copia = golpes;\` antes de llamar.
\`\`\`
\`\`\`mistakes
err~invalid_argument|terminate | Tu detector se cayó | La versión sana lanza a propósito. | Rodea esa llamada con \`try\` y \`catch\`.
fail=5 | Nadie miró el vector | El resultado es correcto, pero los golpes desaparecieron. | Guarda una copia y compárala.
\`\`\`
\`\`\`why
Medir cuántas versiones rotas detecta un test se llama *mutation testing*.
\`\`\`
`,y=`# La pila de platos
Una **pila** saca primero lo último que entró. \`std::stack\` tiene \`push\`, \`top\` y \`pop\`. Ojo: \`pop\` no devuelve nada, y \`top\` de una pila vacía es un error.
\`\`\`example
#include <iostream>
#include <stack>

int main() {
    std::stack<int> pila;
    pila.push(1);
    pila.push(2);
    std::cout << pila.top();
    pila.pop();
    std::cout << pila.top() << pila.size() << "\\n";
}
\`\`\`

## predict Al revés
\`\`\`code
#include <iostream>
#include <stack>

int main() {
    std::stack<char> p;
    for (char c : {'o', 'r', 'o', 'f'}) p.push(c);
    p.pop();
    while (!p.empty()) {
        std::cout << p.top();
        p.pop();
    }
    std::cout << "\\n";
}
\`\`\`
\`\`\`why
Se va la \`f\`. Lo demás sale en orden inverso al de entrada: \`oro\`.
\`\`\`
## complete Volver atrás
\`\`\`code
#include <iostream>
#include <stack>
#include <string>

int main() {
    std::stack<std::string> camino;
    camino.push("plaza");
    camino.push("torre");
    camino.[[pop]]();
    std::cout << camino.[[top]]() << "\\n";
}
\`\`\`
## write Runas bien cerradas
\`cerradas(texto)\`: dice si cada \`(\`, \`[\` y \`{\` se cierra con su pareja y en orden. Lo demás se ignora.
\`\`\`starter
#include <string>

bool cerradas(const std::string& texto) {
    return true;
}
\`\`\`
\`\`\`solution
#include <string>

bool cerradas(const std::string& texto) {
    const std::string abre = "([{", cierra = ")]}";
    std::string pila;
    for (char c : texto) {
        if (abre.find(c) != std::string::npos) {
            pila.push_back(c);
        } else if (const auto i = cierra.find(c); i != std::string::npos) {
            if (pila.empty() || pila.back() != abre[i]) return false;
            pila.pop_back();
        }
    }
    return pila.empty();
}
\`\`\`
\`\`\`tests
cerradas("(a[b]{c})") => true
cerradas("([)]") => false
cerradas(")(") => false
cerradas("((") => false
cerradas("") => true
\`\`\`
\`\`\`hints
- Lo último que se abrió es lo primero que debe cerrarse.
- Al abrir, guarda. Al cerrar, compara y saca. Al final no debe quedar nada.
- \`if (pila.empty() || pila.back() != ...) return false;\`
\`\`\`
\`\`\`mistakes
err~Segmentation|empty | Cerraste sin abrir | \`top\` de una pila vacía es comportamiento indefinido. | Pregunta antes por \`empty()\`.
fail=4 | Quedaron abiertas | El recorrido terminó bien, pero la pila no está vacía. | Devuelve \`pila.empty()\`.
\`\`\`
\`\`\`why
Un \`std::string\` también sirve de pila de caracteres.
\`\`\`

# La fila del ascensor
En una **cola** sale primero quien llegó primero. \`std::queue\` tiene \`push\`, \`front\` y \`pop\`.
\`std::deque\` permite entrar y salir por los dos lados sin mover a los demás.
\`\`\`example
#include <iostream>
#include <queue>
#include <string>

int main() {
    std::queue<std::string> fila;
    fila.push("Lia");
    fila.push("Bo");
    std::cout << fila.front();
    fila.pop();
    std::cout << fila.front() << "\\n";
}
\`\`\`

## predict Quién sigue
\`\`\`code
#include <deque>
#include <iostream>

int main() {
    std::deque<int> d{1, 2, 3};
    d.push_back(d.front());
    d.pop_front();
    d.push_front(9);
    for (int x : d) std::cout << x;
    std::cout << "\\n";
}
\`\`\`
\`\`\`why
El 1 pasa al final y el 9 entra delante: 9, 2, 3, 1.
\`\`\`
## parsons Turnos
\`\`\`code
#include <iostream>
#include <queue>
int main() {
    std::queue<char> fila({'a', 'b', 'c'});
    while (fila.size() > 1) {
        fila.push(fila.front());
        fila.pop();
        fila.pop();
    }
    std::cout << fila.front() << "\\n";
}
\`\`\`
## optimize La fila de medio millón
\`atender(n)\`: la primera persona pasa al final y la siguiente se va, hasta que queda una. Es correcta, pero borrar al principio de un vector mueve a todos. Haz que termine a tiempo.
\`\`\`starter
#include <numeric>
#include <vector>

int atender(int n) {
    std::vector<int> fila(n);
    std::iota(fila.begin(), fila.end(), 1);
    while (fila.size() > 1) {
        fila.push_back(fila.front());
        fila.erase(fila.begin());
        fila.erase(fila.begin());
    }
    return fila.front();
}
\`\`\`
\`\`\`solution
#include <queue>

int atender(int n) {
    std::queue<int> fila;
    for (int i = 1; i <= n; i++) fila.push(i);
    while (fila.size() > 1) {
        fila.push(fila.front());
        fila.pop();
        fila.pop();
    }
    return fila.front();
}
\`\`\`
\`\`\`tests
atender(5) => 3
atender(1) => 1
? atender(1000000) => 951425
\`\`\`
\`\`\`hints
- ¿Cuánto trabajo hace \`erase(begin())\` en un vector muy largo?
- Hay un contenedor pensado para sacar por delante.
- \`std::queue<int> fila;\`
\`\`\`
\`\`\`mistakes
code~erase\\( | erase mueve a todos | Al quitar el primero, el vector corre a los demás un lugar. | Usa \`std::queue\` o \`std::deque\`.
* | Todavía tarda | Cada vuelta debe costar siempre lo mismo. | Evita cualquier trabajo que dependa del largo de la fila.
\`\`\`
\`\`\`why
\`pop\` en una cola cuesta igual con diez personas que con un millón.
\`\`\`

# Eslabones
En una **lista enlazada** cada nodo guarda un valor y es dueño del siguiente: \`std::unique_ptr<Nodo> siguiente\`.
Agregar al principio es inmediato y llegar al medio obliga a recorrer. En la práctica, \`std::vector\` casi siempre gana.
\`\`\`example
#include <iostream>
#include <memory>

struct Nodo {
    int valor;
    std::unique_ptr<Nodo> siguiente;
};

int main() {
    auto lista = std::make_unique<Nodo>(1, std::make_unique<Nodo>(2, nullptr));
    for (const Nodo* n = lista.get(); n; n = n->siguiente.get()) std::cout << n->valor;
    std::cout << "\\n";
}
\`\`\`

## predict Saltarse uno
\`\`\`code
#include <iostream>

struct Nodo {
    char v;
    Nodo* sig = nullptr;
};

int main() {
    Nodo c{'c'}, b{'b', &c}, a{'a', &b};
    a.sig = a.sig->sig;
    std::cout << a.sig->v << "\\n";
}
\`\`\`
\`\`\`why
\`a\` apunta ahora a donde apuntaba \`b\`: a \`c\`.
\`\`\`
## complete Contar eslabones
\`\`\`code
#include <iostream>

struct Nodo {
    int v;
    Nodo* sig = nullptr;
};

int main() {
    Nodo b{6}, a{5, &b};
    int n = 0;
    for (Nodo* p = &a; p != [[nullptr]]; p = p[[->]]sig) n++;
    std::cout << n << "\\n";
}
\`\`\`
## write Dar la vuelta a la cadena
\`invertir(lista)\`: recibe el primer nodo y devuelve el primero de la misma cadena al revés, sin crear nodos.
\`\`\`starter
#include <memory>
#include <utility>
#include <vector>

struct Nodo {
    int valor;
    std::unique_ptr<Nodo> siguiente;
};
using Lista = std::unique_ptr<Nodo>;

Lista invertir(Lista lista) {
    return lista;
}

std::vector<int> prueba(const std::vector<int>& valores) {
    Lista l;
    for (auto it = valores.rbegin(); it != valores.rend(); ++it) l = std::make_unique<Nodo>(*it, std::move(l));
    l = invertir(std::move(l));
    std::vector<int> salida;
    for (const Nodo* n = l.get(); n; n = n->siguiente.get()) salida.push_back(n->valor);
    return salida;
}
\`\`\`
\`\`\`solution
#include <memory>
#include <utility>
#include <vector>

struct Nodo {
    int valor;
    std::unique_ptr<Nodo> siguiente;
};
using Lista = std::unique_ptr<Nodo>;

Lista invertir(Lista lista) {
    Lista anterior;
    while (lista) {
        Lista resto = std::move(lista->siguiente);
        lista->siguiente = std::move(anterior);
        anterior = std::move(lista);
        lista = std::move(resto);
    }
    return anterior;
}

std::vector<int> prueba(const std::vector<int>& valores) {
    Lista l;
    for (auto it = valores.rbegin(); it != valores.rend(); ++it) l = std::make_unique<Nodo>(*it, std::move(l));
    l = invertir(std::move(l));
    std::vector<int> salida;
    for (const Nodo* n = l.get(); n; n = n->siguiente.get()) salida.push_back(n->valor);
    return salida;
}
\`\`\`
\`\`\`tests
prueba({1, 2, 3}) => {3, 2, 1}
prueba({7}) => {7}
prueba({}) => {}
\`\`\`
\`\`\`hints
- Cada flecha tiene que señalar al nodo de antes.
- Saca primero el resto de la lista, o lo pierdes al cambiar la flecha.
- Cuatro movimientos por vuelta, todos con \`std::move\`.
\`\`\`
\`\`\`mistakes
err~deleted function | Un unique_ptr no se copia | Tiene un solo dueño. | Usa \`std::move\` en cada asignación.
fail=1 | Se perdió el resto | Al cambiar \`siguiente\` antes de guardarlo, los demás nodos se liberan. | Guárdalo antes en \`resto\`.
\`\`\`
\`\`\`why
La propiedad pasa de mano en mano, y en ningún momento hay un nodo sin dueño.
\`\`\`

# El mirador | respiro
Un **árbol** es un nodo con hijos. En uno de búsqueda, los menores van a la izquierda y los mayores a la derecha.
\`std::map\` y \`std::set\` son árboles de búsqueda que se mantienen equilibrados.
\`\`\`example
#include <algorithm>
#include <iostream>
#include <memory>

struct Nodo {
    int v;
    std::unique_ptr<Nodo> izq, der;
};

int altura(const Nodo* n) {
    return n ? 1 + std::max(altura(n->izq.get()), altura(n->der.get())) : 0;
}

int main() {
    Nodo raiz{8, std::make_unique<Nodo>(3), nullptr};
    std::cout << altura(&raiz) << "\\n";
}
\`\`\`

## predict El siguiente en el árbol
\`\`\`code
#include <iostream>
#include <set>

int main() {
    std::set<int> s{10, 20, 30};
    std::cout << *s.lower_bound(20) << " " << *s.upper_bound(20) << "\\n";
}
\`\`\`
\`\`\`why
\`lower_bound\` da el primero que no es menor que 20: el propio 20. \`upper_bound\`, el primero mayor.
\`\`\`
## parsons Visitar en orden
\`\`\`code
#include <iostream>
struct Nodo { int v; Nodo* izq = nullptr; Nodo* der = nullptr; };
void enOrden(const Nodo* n) {
    if (!n) return;
    enOrden(n->izq);
    std::cout << n->v;
    enOrden(n->der);
}
int main() { Nodo a{1}, c{3}, b{2, &a, &c}; enOrden(&b); }
\`\`\`
## write Árbol de búsqueda
Completa \`Arbol\`: \`bool insertar(int v)\` devuelve \`false\` si ya estaba, y \`bool contiene(int v) const\`.
\`\`\`starter
#include <memory>
#include <vector>

class Arbol {
public:
    bool insertar(int v) { return true; }
    bool contiene(int v) const { return false; }
};

std::vector<bool> prueba(const std::vector<int>& valores, const std::vector<int>& preguntas) {
    Arbol a;
    std::vector<bool> r;
    for (int v : valores) r.push_back(a.insertar(v));
    for (int p : preguntas) r.push_back(a.contiene(p));
    return r;
}
\`\`\`
\`\`\`solution
#include <memory>
#include <vector>

class Arbol {
public:
    bool insertar(int v) {
        std::unique_ptr<Nodo>* lugar = &raiz_;
        while (*lugar) {
            if ((*lugar)->v == v) return false;
            lugar = v < (*lugar)->v ? &(*lugar)->izq : &(*lugar)->der;
        }
        *lugar = std::make_unique<Nodo>(v);
        return true;
    }

    bool contiene(int v) const {
        const Nodo* n = raiz_.get();
        while (n && n->v != v) n = v < n->v ? n->izq.get() : n->der.get();
        return n != nullptr;
    }

private:
    struct Nodo {
        explicit Nodo(int valor) : v(valor) {}
        int v;
        std::unique_ptr<Nodo> izq, der;
    };
    std::unique_ptr<Nodo> raiz_;
};

std::vector<bool> prueba(const std::vector<int>& valores, const std::vector<int>& preguntas) {
    Arbol a;
    std::vector<bool> r;
    for (int v : valores) r.push_back(a.insertar(v));
    for (int p : preguntas) r.push_back(a.contiene(p));
    return r;
}
\`\`\`
\`\`\`tests
prueba({8, 3, 10, 3}, {3, 7}) => {true, true, true, false, true, false}
prueba({}, {1}) => {false}
prueba({5, 4, 3, 2}, {2, 5, 1}) => {true, true, true, true, true, true, false}
\`\`\`
\`\`\`hints
- En cada nodo solo hay tres casos: es ese, es menor o es mayor.
- Baja hasta encontrar un hueco y pon ahí el nodo nuevo.
- Un puntero al \`unique_ptr\` permite tratar igual la raíz y los hijos.
\`\`\`
\`\`\`mistakes
err~Segmentation | Seguiste un hueco | Un árbol vacío no tiene raíz. | Comprueba el puntero antes de usarlo.
fail=1 | Los repetidos | Insertar otra vez el 3 debe dar \`false\`. | Compara la igualdad antes de bajar.
\`\`\`
\`\`\`why
Insertar y buscar bajan por el mismo camino, y por eso siempre se encuentra lo que se guardó.
\`\`\`

# La cola con prisa
\`std::priority_queue\` da siempre el **mayor** al instante. Para que dé el menor: \`std::priority_queue<int, std::vector<int>, std::greater<>>\`.
Con parejas \`{prioridad, dato}\` se vuelve una cola de tareas.
\`\`\`example
#include <iostream>
#include <queue>
#include <string>
#include <utility>

int main() {
    std::priority_queue<std::pair<int, std::string>> tareas;
    tareas.push({1, "barrer"});
    tareas.push({9, "apagar el fuego"});
    std::cout << tareas.top().second << "\\n";
}
\`\`\`

## predict El menor primero
\`\`\`code
#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::priority_queue<int, std::vector<int>, std::greater<>> m;
    for (int x : {5, 2, 9}) m.push(x);
    m.pop();
    m.push(1);
    std::cout << m.top();
    m.pop();
    std::cout << m.top() << "\\n";
}
\`\`\`
\`\`\`why
Se va el 2 y entra el 1. Salen 1 y luego 5.
\`\`\`
## complete El segundo mayor
\`\`\`code
#include <iostream>
#include <queue>

int main() {
    std::[[priority_queue]]<int> q;
    for (int x : {40, 95, 88}) q.push(x);
    q.[[pop]]();
    std::cout << q.top() << "\\n";
}
\`\`\`
## optimize Unir las cuerdas
\`costo(cuerdas)\`: unir dos cuerdas cuesta la suma de sus largos. Devuelve el mínimo para unirlas todas: conviene unir siempre las dos más cortas. La versión actual ordena en cada paso.
\`\`\`starter
#include <algorithm>
#include <functional>
#include <numeric>
#include <vector>

long long costo(std::vector<long long> c) {
    long long total = 0;
    while (c.size() > 1) {
        std::sort(c.begin(), c.end(), std::greater<>());
        const long long nueva = c[c.size() - 1] + c[c.size() - 2];
        c.resize(c.size() - 2);
        c.push_back(nueva);
        total += nueva;
    }
    return total;
}

long long grande(int n) {
    std::vector<long long> c(n);
    std::iota(c.begin(), c.end(), 1);
    return costo(c);
}
\`\`\`
\`\`\`solution
#include <functional>
#include <numeric>
#include <queue>
#include <vector>

long long costo(std::vector<long long> c) {
    std::priority_queue<long long, std::vector<long long>, std::greater<>> monton(c.begin(), c.end());
    long long total = 0;
    while (monton.size() > 1) {
        const long long a = monton.top();
        monton.pop();
        const long long nueva = a + monton.top();
        monton.pop();
        monton.push(nueva);
        total += nueva;
    }
    return total;
}

long long grande(int n) {
    std::vector<long long> c(n);
    std::iota(c.begin(), c.end(), 1);
    return costo(c);
}
\`\`\`
\`\`\`tests
costo({4, 3, 2, 6}) => 29
costo({5}) => 0
costo({}) => 0
? grande(60000) => 28112863584
\`\`\`
\`\`\`hints
- En cada paso solo hacen falta las dos más cortas.
- Un montón entrega la menor y acepta nuevas sin reordenarlo todo.
- \`std::priority_queue<long long, std::vector<long long>, std::greater<>>\`
\`\`\`
\`\`\`mistakes
code~std::sort | Ordenas en cada vuelta | Con 60 000 cuerdas son 60 000 ordenamientos. | Usa un montón.
code~priority_queue<long long> | Uniste las más largas | Sin \`std::greater\`, da la mayor. | Agrega el comparador.
\`\`\`
\`\`\`why
Sacar la menor de un montón cuesta el logaritmo de su tamaño.
\`\`\`

# Jefe: Deshacer y rehacer | jefe
El editor de niveles de la torre perdió su memoria.

## boss Editor con memoria
\`Editor\` tiene \`escribir(texto)\`, \`borrar(n)\` (quita las últimas \`n\` letras), \`deshacer()\`, \`rehacer()\` y \`texto()\`.
Escribir o borrar después de deshacer elimina lo que se podía rehacer. Sin nada pendiente, no pasa nada.
En la prueba, \`<\` deshace, \`>\` rehace, un dígito borra y lo demás se escribe.
\`\`\`starter
#include <string>
#include <vector>

class Editor {
};

std::string prueba(const std::vector<std::string>& ordenes) {
    Editor e;
    for (const auto& o : ordenes) {
        if (o == "<") e.deshacer();
        else if (o == ">") e.rehacer();
        else if (o[0] >= '0' && o[0] <= '9') e.borrar(static_cast<std::size_t>(o[0] - '0'));
        else e.escribir(o);
    }
    return e.texto();
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <string>
#include <utility>
#include <vector>

class Editor {
public:
    void escribir(const std::string& t) { cambiar(texto_ + t); }
    void borrar(std::size_t n) { cambiar(texto_.substr(0, texto_.size() - std::min(n, texto_.size()))); }
    void deshacer() { mover(pasado_, futuro_); }
    void rehacer() { mover(futuro_, pasado_); }
    const std::string& texto() const { return texto_; }

private:
    void cambiar(std::string nuevo) {
        pasado_.push_back(std::exchange(texto_, std::move(nuevo)));
        futuro_.clear();
    }

    void mover(std::vector<std::string>& desde, std::vector<std::string>& hacia) {
        if (desde.empty()) return;
        hacia.push_back(std::exchange(texto_, std::move(desde.back())));
        desde.pop_back();
    }

    std::string texto_;
    std::vector<std::string> pasado_, futuro_;
};

std::string prueba(const std::vector<std::string>& ordenes) {
    Editor e;
    for (const auto& o : ordenes) {
        if (o == "<") e.deshacer();
        else if (o == ">") e.rehacer();
        else if (o[0] >= '0' && o[0] <= '9') e.borrar(static_cast<std::size_t>(o[0] - '0'));
        else e.escribir(o);
    }
    return e.texto();
}
\`\`\`
\`\`\`tests
prueba({"torre", " alta"}) => "torre alta"
prueba({"torre", "2", "<"}) => "torre"
prueba({"a", "b", "<", "<", ">"}) => "a"
prueba({"a", "b", "<", "c", ">"}) => "ac"
prueba({"<", ">", "x"}) => "x"
? prueba({"abc", "0", "9"}) => ""
\`\`\`
\`\`\`hints
- Hacen falta dos pilas: el pasado y el futuro.
- Todo cambio nuevo guarda el texto actual en el pasado y vacía el futuro.
- Deshacer y rehacer hacen lo mismo con las pilas cambiadas.
\`\`\`
\`\`\`mistakes
fail=4 | El futuro seguía vivo | Después de escribir algo nuevo ya no hay nada que rehacer. | Vacía el futuro en cada cambio.
err~out_of_range|Segmentation | No había nada que deshacer | Las pilas pueden estar vacías, y se puede borrar de más. | Comprueba antes de sacar o cortar.
\`\`\`
\`\`\`why
\`std::exchange\` guarda el valor viejo y pone el nuevo en un solo paso.
\`\`\`
`,b=`# Cuánto cuesta un camino
**Big-O** dice cómo crece el trabajo con los datos. \`O(1)\` no crece, \`O(n)\` crece igual y \`O(n²)\` se dispara.
\`std::unordered_set\` pregunta en \`O(1)\`. Buscar en un \`std::vector\` es \`O(n)\`.
\`\`\`example
#include <iostream>

int main() {
    for (int n : {10, 20, 40}) {
        long long pasos = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) pasos++;
        std::cout << n << ": " << pasos << "\\n";
    }
}
\`\`\`

## predict La mitad cada vez
\`\`\`code
#include <iostream>

int main() {
    int pasos = 0;
    for (int n = 64; n > 1; n /= 2) pasos++;
    std::cout << pasos << "\\n";
}
\`\`\`
\`\`\`why
64 se parte a la mitad 6 veces: \`O(log n)\`.
\`\`\`
## complete Preguntar rápido
\`\`\`code
#include <iostream>
#include <unordered_set>

int main() {
    std::[[unordered_set]]<int> vistos;
    for (int c : {3, 5, 3}) {
        if (!vistos.[[insert]](c).second) std::cout << "repetida " << c << "\\n";
    }
}
\`\`\`
## optimize Dos que suman
\`pareja(v, meta)\` dice si dos elementos distintos suman \`meta\`. Compara todos con todos.
\`\`\`starter
#include <cstddef>
#include <vector>

bool pareja(const std::vector<int>& v, int meta) {
    for (std::size_t i = 0; i < v.size(); i++)
        for (std::size_t j = i + 1; j < v.size(); j++)
            if (v[i] + v[j] == meta) return true;
    return false;
}

bool pares(int n) {
    std::vector<int> v;
    for (int i = 0; i < n; i++) v.push_back(i * 2);
    return pareja(v, 7);
}
\`\`\`
\`\`\`solution
#include <unordered_set>
#include <vector>

bool pareja(const std::vector<int>& v, int meta) {
    std::unordered_set<int> vistos;
    for (int x : v) {
        if (vistos.contains(meta - x)) return true;
        vistos.insert(x);
    }
    return false;
}

bool pares(int n) {
    std::vector<int> v;
    for (int i = 0; i < n; i++) v.push_back(i * 2);
    return pareja(v, 7);
}
\`\`\`
\`\`\`tests
pareja({3, 8, 5}, 13) => true
pareja({4}, 8) => false
pareja({4, 4}, 8) => true
? pares(600000) => false
\`\`\`
\`\`\`hints
- Para cada número ya sabes cuál le falta.
- Recuerda los que viste en algo que responda al instante.
- \`if (vistos.contains(meta - x)) return true;\`
\`\`\`
\`\`\`mistakes
fail=2 | Un número no es su propia pareja | Guardaste el 4 antes de preguntar. | Pregunta primero y guarda después.
code~std::find\\( | find recorre el vector | Es el mismo trabajo con otro nombre. | Usa un \`std::unordered_set\`.
\`\`\`
\`\`\`why
De 180 mil millones de comparaciones a 600 mil preguntas.
\`\`\`

# La mitad de la mitad
La **búsqueda binaria** mira el centro de algo ordenado y descarta la mitad que no sirve.
\`std::lower_bound(b, e, x)\` da el primer elemento que no es menor que \`x\`.
Para el centro usa \`bajo + (alto - bajo) / 2\`: así la suma no desborda.
\`\`\`example
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{2, 5, 9, 14};
    std::cout << std::lower_bound(v.begin(), v.end(), 9) - v.begin();
    std::cout << std::binary_search(v.begin(), v.end(), 10) << "\\n";
}
\`\`\`

## predict Los que mira
\`\`\`code
#include <iostream>
#include <vector>

int main() {
    std::vector<int> d{1, 4, 6, 9, 12, 15};
    int bajo = 0, alto = 5;
    while (bajo <= alto) {
        int m = bajo + (alto - bajo) / 2;
        std::cout << d[m] << " ";
        if (d[m] == 12) break;
        if (d[m] < 12) bajo = m + 1;
        else alto = m - 1;
    }
    std::cout << "\\n";
}
\`\`\`
\`\`\`why
Primero la posición 2, un 6. Luego el centro de 3 a 5, que es el 12.
\`\`\`
## parsons Adivinar el número
\`\`\`code
#include <iostream>
int main() {
    int bajo = 1, alto = 100;
    while (bajo < alto) {
        int medio = bajo + (alto - bajo) / 2;
        if (medio < 70) bajo = medio + 1;
        else alto = medio;
    }
    std::cout << bajo << "\\n";
}
\`\`\`
## write La raíz entera
\`raiz(n)\`: el mayor entero cuyo cuadrado no pasa de \`n\`, para \`n\` de 0 a 2 000 millones. Sin \`sqrt\` y con pocas vueltas.
\`\`\`starter
int raiz(int n) {
    return 0;
}
\`\`\`
\`\`\`solution
int raiz(int n) {
    int bajo = 0, alto = 46341;
    while (bajo < alto) {
        const int medio = alto - (alto - bajo) / 2;
        if (static_cast<long long>(medio) * medio <= n) bajo = medio;
        else alto = medio - 1;
    }
    return bajo;
}
\`\`\`
\`\`\`tests
raiz(25) => 5
raiz(26) => 5
raiz(0) => 0
raiz(1) => 1
raiz(2000000000) => 44721
\`\`\`
\`\`\`rules
forbid sqrt :: Esta vez sin \`sqrt\`: busca la respuesta por mitades.
\`\`\`
\`\`\`hints
- Si 5 al cuadrado cabe, cualquier número menor también. Eso permite partir por la mitad.
- Guarda un rango que siempre contenga la respuesta.
- Cuidado con \`medio * medio\`: puede pasar del límite de un \`int\`.
\`\`\`
\`\`\`mistakes
fail=5 | El cuadrado se desbordó | Un \`int\` llega a unos 2 147 millones. | Multiplica como \`long long\`.
code~bajo = medio;[\\s\\S]*bajo \\+ \\(alto - bajo\\) / 2|bajo \\+ \\(alto - bajo\\) / 2[\\s\\S]*bajo = medio; | El rango no se achica | Con dos candidatos, el centro es \`bajo\` y no avanza. | Redondea el centro hacia arriba.
\`\`\`
\`\`\`why
Al quedarse con \`bajo = medio\`, el centro debe redondear hacia arriba para no repetirse.
\`\`\`

# Ordenar a los perdidos
\`std::sort\` es \`O(n log n)\` y no conserva el orden de los empates. \`std::stable_sort\` sí.
Con **ranges** se escribe más corto: \`std::ranges::sort(v, {}, &Heroe::nivel)\` ordena por un campo.
\`\`\`example
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Heroe {
    std::string nombre;
    int nivel;
};

int main() {
    std::vector<Heroe> h{{"Bo", 3}, {"Ana", 9}, {"Leo", 5}};
    std::ranges::sort(h, std::greater{}, &Heroe::nivel);
    for (const auto& x : h) std::cout << x.nombre << " ";
    std::cout << "\\n";
}
\`\`\`

## predict Solo los primeros
\`\`\`code
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{7, 2, 9, 4};
    std::partial_sort(v.begin(), v.begin() + 2, v.end());
    std::cout << v[0] << v[1] << "\\n";
}
\`\`\`
\`\`\`why
Solo garantiza los dos menores, en orden, al principio.
\`\`\`
## complete Quitar repetidos
\`\`\`code
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 1, 3, 2, 1};
    std::[[sort]](v.begin(), v.end());
    v.erase(std::[[unique]](v.begin(), v.end()), v.end());
    std::cout << v.size() << "\\n";
}
\`\`\`
## write Salas sin choque
\`salas(reservas)\`: cada una es \`{inicio, fin}\`. Devuelve cuántas salas hacen falta. Una que empieza justo cuando otra termina puede usar la misma.
\`\`\`starter
#include <utility>
#include <vector>

int salas(const std::vector<std::pair<int, int>>& reservas) {
    return static_cast<int>(reservas.size());
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <utility>
#include <vector>

int salas(const std::vector<std::pair<int, int>>& reservas) {
    std::vector<std::pair<int, int>> cambios;
    for (const auto& [inicio, fin] : reservas) {
        cambios.push_back({inicio, 1});
        cambios.push_back({fin, -1});
    }
    std::sort(cambios.begin(), cambios.end());
    int ocupadas = 0, maximo = 0;
    for (const auto& [hora, cambio] : cambios) maximo = std::max(maximo, ocupadas += cambio);
    return maximo;
}
\`\`\`
\`\`\`tests
salas({{9, 11}, {10, 12}, {11, 13}}) => 2
salas({{9, 10}, {10, 11}}) => 1
salas({}) => 0
salas({{1, 9}, {2, 8}, {3, 7}}) => 3
\`\`\`
\`\`\`hints
- En una línea de tiempo, cada inicio suma una sala y cada fin la libera.
- Ordena todos los cambios y lleva la cuenta.
- Con \`{hora, -1}\` y \`{hora, 1}\`, los finales van antes en el empate.
\`\`\`
\`\`\`mistakes
fail=2 | Contaste el cambio de turno | A las 10 una termina y otra empieza. | Procesa los finales antes que los inicios.
fail=1 | No todas se cruzan | La primera y la tercera no coinciden. | Cuenta cuántas hay a la vez.
\`\`\`
\`\`\`why
Las parejas se ordenan por el primer valor y, en empate, por el segundo.
\`\`\`

# El claro tranquilo | respiro
**Dos punteros**: un índice en cada punta, o una ventana que avanza. Suele convertir \`O(n²)\` en \`O(n)\`.
\`\`\`example
#include <iostream>
#include <string>

int main() {
    std::string s = "reconocer";
    std::size_t i = 0, j = s.size() - 1;
    while (i < j && s[i] == s[j]) i++, j--;
    std::cout << (i >= j ? "capicua" : "no") << "\\n";
}
\`\`\`

## predict La ventana
\`\`\`code
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> n{2, 1, 5, 1, 3};
    int suma = n[0] + n[1], mejor = suma;
    for (std::size_t i = 2; i < n.size(); i++) {
        suma += n[i] - n[i - 2];
        mejor = std::max(mejor, suma);
    }
    std::cout << mejor << "\\n";
}
\`\`\`
\`\`\`why
Cada paso suma el que entra y resta el que sale: 3, 6, 6, 4.
\`\`\`
## parsons Juntar filas ordenadas
\`\`\`code
#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>
int main() {
    std::vector<int> a{1, 4}, b{2, 3, 9}, c;
    std::merge(a.begin(), a.end(), b.begin(), b.end(), std::back_inserter(c));
    for (int x : c) std::cout << x;
}
\`\`\`
## write La racha sin repetir
\`racha(texto)\`: el largo del trozo seguido más largo sin letras repetidas.
\`\`\`starter
#include <string>

int racha(const std::string& texto) {
    return static_cast<int>(texto.size());
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <array>
#include <string>

int racha(const std::string& texto) {
    std::array<int, 256> ultima;
    ultima.fill(-1);
    int inicio = 0, mejor = 0;
    for (int i = 0; i < static_cast<int>(texto.size()); i++) {
        int& vista = ultima[static_cast<unsigned char>(texto[i])];
        inicio = std::max(inicio, vista + 1);
        vista = i;
        mejor = std::max(mejor, i - inicio + 1);
    }
    return mejor;
}
\`\`\`
\`\`\`tests
racha("abcabcbb") => 3
racha("bbbb") => 1
racha("pwwkew") => 3
racha("") => 0
racha("abba") => 2
\`\`\`
\`\`\`hints
- Una ventana crece por la derecha.
- Al repetir una letra, empieza justo después de su aparición anterior.
- \`inicio = std::max(inicio, ultima[letra] + 1);\`
\`\`\`
\`\`\`mistakes
fail=5 | La ventana retrocedió | La segunda \`a\` apareció antes del inicio actual. | Usa \`std::max(inicio, ...)\`.
fail=3 | Tiene que ser seguido | \`pwke\` no está junto en el texto. | Mide una ventana, no un conjunto.
\`\`\`
\`\`\`why
Cada letra entra y sale de la ventana una sola vez.
\`\`\`

# Hilos en el laberinto
Un **grafo** son puntos unidos por caminos. **BFS** explora por capas con una cola y halla el camino más corto. **DFS** sigue un camino hasta el final.
Marca lo visitado al meterlo, no al sacarlo.
\`\`\`example
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::vector<std::vector<int>> g{{1, 2}, {3}, {3}, {}};
    std::vector<bool> visto(4);
    std::queue<int> cola({0});
    visto[0] = true;
    while (!cola.empty()) {
        int n = cola.front();
        cola.pop();
        std::cout << n;
        for (int v : g[n]) if (!visto[v]) { visto[v] = true; cola.push(v); }
    }
    std::cout << "\\n";
}
\`\`\`

## predict En profundidad
\`\`\`code
#include <iostream>
#include <vector>

const std::vector<std::vector<int>> g{{1, 2}, {3}, {}, {}};

void recorrer(int n) {
    std::cout << n;
    for (int v : g[n]) recorrer(v);
}

int main() { recorrer(0); }
\`\`\`
\`\`\`why
Baja por el 1 hasta el 3 antes de volver por el 2.
\`\`\`
## complete Vecinos en una cuadrícula
\`\`\`code
#include <iostream>
#include <utility>

int main() {
    int vecinos = 0;
    for (auto [df, dc] : {std::pair{1, 0}, {-1, 0}, {0, 1}, {0, [[-1]]}}) {
        int f = 0 + df, c = 0 + dc;
        if (f >= 0 [[&&]] c >= 0) vecinos++;
    }
    std::cout << vecinos << "\\n";
}
\`\`\`
## write El slime te persigue
\`pasos(mapa)\`: \`S\` slime, \`T\` tú, \`.\` libre y \`#\` muro. Se mueve en cuatro direcciones. Devuelve la menor cantidad de pasos, o -1 si no llega.
\`\`\`starter
#include <string>
#include <vector>

int pasos(const std::vector<std::string>& mapa) {
    return -1;
}
\`\`\`
\`\`\`solution
#include <queue>
#include <string>
#include <utility>
#include <vector>

int pasos(const std::vector<std::string>& mapa) {
    const int alto = static_cast<int>(mapa.size()), ancho = static_cast<int>(mapa[0].size());
    std::vector<std::vector<int>> lejos(alto, std::vector<int>(ancho, -1));
    std::queue<std::pair<int, int>> cola;
    for (int f = 0; f < alto; f++)
        for (int c = 0; c < ancho; c++)
            if (mapa[f][c] == 'S') {
                lejos[f][c] = 0;
                cola.push({f, c});
            }
    while (!cola.empty()) {
        const auto [f, c] = cola.front();
        cola.pop();
        if (mapa[f][c] == 'T') return lejos[f][c];
        for (auto [df, dc] : {std::pair{1, 0}, {-1, 0}, {0, 1}, {0, -1}}) {
            const int nf = f + df, nc = c + dc;
            if (nf < 0 || nc < 0 || nf >= alto || nc >= ancho) continue;
            if (mapa[nf][nc] == '#' || lejos[nf][nc] != -1) continue;
            lejos[nf][nc] = lejos[f][c] + 1;
            cola.push({nf, nc});
        }
    }
    return -1;
}
\`\`\`
\`\`\`tests
pasos({"S.T"}) => 2
pasos({"S#T"}) => -1
pasos({"S..", ".#.", "..T"}) => 4
pasos({"S...", ".##.", "...T"}) => 5
\`\`\`
\`\`\`hints
- El camino más corto pide explorar por capas, con una cola.
- Guarda la distancia de cada casilla. -1 puede significar "sin visitar".
- \`lejos[nf][nc] = lejos[f][c] + 1;\`
\`\`\`
\`\`\`mistakes
err~Segmentation|out_of_range | Te saliste del mapa | Las casillas del borde tienen vecinas que no existen. | Comprueba los límites antes de leer.
code~std::stack | Eso es DFS | Una pila explora hasta el fondo, y no da el más corto. | Usa \`std::queue\`.
\`\`\`
\`\`\`why
La tabla de distancias también marca lo visitado: un dato menos que mantener.
\`\`\`

# Jefe: El camino barato | jefe
En el laberinto hay barro, y cruzarlo cuesta más.

## boss Buscador de caminos
\`camino(mapa)\`: cada casilla es un dígito, lo que cuesta entrar, o \`#\`. Vas de la esquina superior izquierda, sin pagarla, a la inferior derecha en cuatro direcciones.
Devuelve el menor costo, o -1.
\`\`\`starter
#include <string>
#include <vector>

int camino(const std::vector<std::string>& mapa) {
    return -1;
}

int abierto(int n) { return camino(std::vector<std::string>(n, std::string(n, '1'))); }
\`\`\`
\`\`\`solution
#include <functional>
#include <queue>
#include <string>
#include <tuple>
#include <utility>
#include <vector>

int camino(const std::vector<std::string>& mapa) {
    const int alto = static_cast<int>(mapa.size()), ancho = static_cast<int>(mapa[0].size());
    std::vector<std::vector<int>> mejor(alto, std::vector<int>(ancho, 1 << 30));
    using Paso = std::tuple<int, int, int>;
    std::priority_queue<Paso, std::vector<Paso>, std::greater<>> cola;
    mejor[0][0] = 0;
    cola.push({0, 0, 0});
    while (!cola.empty()) {
        const auto [costo, f, c] = cola.top();
        cola.pop();
        if (f == alto - 1 && c == ancho - 1) return costo;
        if (costo > mejor[f][c]) continue;
        for (auto [df, dc] : {std::pair{1, 0}, {-1, 0}, {0, 1}, {0, -1}}) {
            const int nf = f + df, nc = c + dc;
            if (nf < 0 || nc < 0 || nf >= alto || nc >= ancho || mapa[nf][nc] == '#') continue;
            const int nuevo = costo + (mapa[nf][nc] - '0');
            if (nuevo < mejor[nf][nc]) {
                mejor[nf][nc] = nuevo;
                cola.push({nuevo, nf, nc});
            }
        }
    }
    return -1;
}

int abierto(int n) { return camino(std::vector<std::string>(n, std::string(n, '1'))); }
\`\`\`
\`\`\`tests
camino({"11", "11"}) => 2
camino({"191", "111"}) => 3
camino({"1#1", "##1"}) => -1
camino({"199", "111", "991"}) => 4
camino({"5"}) => 0
? abierto(400) => 798
? camino({"19111", "19191", "11191"}) => 10
\`\`\`
\`\`\`hints
- BFS cuenta pasos, y aquí cada paso cuesta distinto.
- Explora siempre la casilla más barata alcanzada hasta ahora: es Dijkstra.
- Una \`std::priority_queue\` de \`{costo, fila, columna}\` con \`std::greater<>\`.
\`\`\`
\`\`\`mistakes
code~std::queue< | Una cola no mira el precio | BFS trata igual el barro y la piedra. | Usa \`std::priority_queue\`.
code~mapa\\[\\w+\\]\\[\\w+\\]; | Un char no es su número | \`'1'\` vale 49. | Resta \`'0'\`.
\`\`\`
\`\`\`why
Al sacar una casilla de la cola, su costo ya es el definitivo.
\`\`\`
`,x=`# El eco
Una función **recursiva** se llama a sí misma con un problema más pequeño. Necesita un **caso base** que conteste sin llamar.
Sin él, la pila se llena y el programa se cae.
\`\`\`example
#include <iostream>

void cuenta(int n) {
    if (n == 0) {
        std::cout << "Cima\\n";
        return;
    }
    std::cout << n << " ";
    cuenta(n - 1);
}

int main() { cuenta(3); }
\`\`\`

## predict Al volver
\`\`\`code
#include <iostream>

void eco(int n) {
    if (n == 0) return;
    eco(n - 1);
    std::cout << n;
}

int main() { eco(3); }
\`\`\`
\`\`\`why
Se escribe después de la llamada, así que la más profunda sale primero.
\`\`\`
## complete Factorial
\`\`\`code
#include <iostream>

int factorial(int n) {
    if (n == [[0]]) return 1;
    return n * factorial([[n - 1]]);
}

int main() { std::cout << factorial(5) << "\\n"; }
\`\`\`
## write Suma de cifras
\`raizDigital(n)\`: suma las cifras de \`n\`. Si el resultado tiene más de una, repite. Sin bucles.
\`\`\`starter
int raizDigital(int n) {
    return n;
}
\`\`\`
\`\`\`solution
int sumaCifras(int n) { return n < 10 ? n : n % 10 + sumaCifras(n / 10); }

int raizDigital(int n) { return n < 10 ? n : raizDigital(sumaCifras(n)); }
\`\`\`
\`\`\`tests
raizDigital(38) => 2
raizDigital(9) => 9
raizDigital(0) => 0
raizDigital(987654321) => 9
\`\`\`
\`\`\`rules
forbid \\b(for|while)\\b :: Resuélvelo sin bucles.
\`\`\`
\`\`\`hints
- \`n % 10\` es la última cifra y \`n / 10\` es el resto del número.
- Son dos recursiones: una suma las cifras y otra repite.
- \`return n < 10 ? n : n % 10 + sumaCifras(n / 10);\`
\`\`\`
\`\`\`mistakes
fail=1 | Te quedaste en 11 | 3 + 8 es 11, que tiene dos cifras. | Vuelve a sumar hasta que quede una.
err~Segmentation | No hay caso base | La función se llama para siempre. | Contesta sin llamar cuando \`n < 10\`.
\`\`\`
\`\`\`why
Cada función tiene un caso base claro: un número de una cifra.
\`\`\`

# Partir la montaña
**Divide y vencerás**: parte el problema, resuelve cada parte y une las respuestas.
\`\`\`example
#include <algorithm>
#include <iostream>
#include <vector>

int mayor(const std::vector<int>& v, int a, int b) {
    if (b - a == 1) return v[a];
    const int m = (a + b) / 2;
    return std::max(mayor(v, a, m), mayor(v, m, b));
}

int main() { std::cout << mayor({4, 9, 2, 7}, 0, 4) << "\\n"; }
\`\`\`

## predict Potencia rápida
\`\`\`code
#include <iostream>

int llamadas = 0;

int potencia(int b, int e) {
    llamadas++;
    if (e == 0) return 1;
    const int m = potencia(b, e / 2);
    return m * m * (e % 2 ? b : 1);
}

int main() {
    const int p = potencia(2, 10);
    std::cout << p << " " << llamadas << "\\n";
}
\`\`\`
\`\`\`why
10, 5, 2, 1 y 0: cinco llamadas.
\`\`\`
## parsons Torres de Hanói
\`\`\`code
#include <iostream>
int hanoi(int discos) {
    if (discos == 0) return 0;
    const int arriba = hanoi(discos - 1);
    return arriba + 1 + arriba;
}
int main() {
    std::cout << hanoi(4) << "\\n";
}
\`\`\`
## write Ordenar por mezcla
\`ordenar(v)\`: devuelve el vector ordenado. Parte, ordena cada mitad y mézclalas. Sin \`std::sort\`.
\`\`\`starter
#include <vector>

std::vector<int> ordenar(std::vector<int> v) {
    return v;
}

int alReves(int n) {
    std::vector<int> v;
    for (int i = n; i > 0; i--) v.push_back(i);
    v = ordenar(v);
    for (int i = 0; i < n; i++) if (v[i] != i + 1) return -1;
    return n;
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <iterator>
#include <vector>

std::vector<int> ordenar(std::vector<int> v) {
    if (v.size() < 2) return v;
    const auto medio = v.begin() + static_cast<std::ptrdiff_t>(v.size() / 2);
    const auto a = ordenar({v.begin(), medio}), b = ordenar({medio, v.end()});
    std::vector<int> salida;
    salida.reserve(v.size());
    std::merge(a.begin(), a.end(), b.begin(), b.end(), std::back_inserter(salida));
    return salida;
}

int alReves(int n) {
    std::vector<int> v;
    for (int i = n; i > 0; i--) v.push_back(i);
    v = ordenar(v);
    for (int i = 0; i < n; i++) if (v[i] != i + 1) return -1;
    return n;
}
\`\`\`
\`\`\`tests
ordenar({5, 2, 9, 1}) => {1, 2, 5, 9}
ordenar({}) => {}
ordenar({3, 3, 1}) => {1, 3, 3}
? alReves(300000) => 300000
\`\`\`
\`\`\`rules
forbid std::(ranges::)?(stable_)?sort :: Esta vez el orden lo pones tú.
\`\`\`
\`\`\`hints
- Un vector de 0 o 1 elementos ya está ordenado.
- Compara el primero de cada mitad y toma el menor. Al terminar una, agrega la otra.
- \`std::merge\` hace la mezcla de dos rangos ordenados.
\`\`\`
\`\`\`mistakes
err~Segmentation | No hay caso base | El vector vacío se parte en dos vacíos para siempre. | Devuélvelo si tiene menos de 2 elementos.
fail=4 | Correcto y lento | Con \`O(n²)\` son 90 mil millones de pasos. | Parte por la mitad en vez de comparar todos con todos.
\`\`\`
\`\`\`why
Hay \`log n\` niveles y cada uno mezcla \`n\` elementos.
\`\`\`

# Volver sobre tus pasos
El **backtracking** elige una opción, explora, y si no sirve la deshace.
Pasar el estado por referencia y deshacerlo a mano evita miles de copias.
\`\`\`example
#include <iostream>
#include <string>

void combinar(std::string& actual) {
    if (actual.size() == 2) {
        std::cout << actual << " ";
        return;
    }
    for (char c : {'a', 'b'}) {
        actual.push_back(c);
        combinar(actual);
        actual.pop_back();
    }
}

int main() {
    std::string s;
    combinar(s);
    std::cout << "\\n";
}
\`\`\`

## predict Permutaciones
\`\`\`code
#include <algorithm>
#include <iostream>
#include <string>

int main() {
    std::string s = "abc";
    int n = 0;
    do n++; while (std::next_permutation(s.begin(), s.end()));
    std::cout << n << s << "\\n";
}
\`\`\`
\`\`\`why
Hay 3 × 2 × 1 = 6 órdenes. Al terminar, vuelve al primero.
\`\`\`
## complete Elegir y deshacer
\`\`\`code
#include <iostream>
#include <vector>

int formas(std::vector<bool>& usado, int faltan) {
    if (faltan == 0) return 1;
    int total = 0;
    for (std::size_t i = 0; i < usado.size(); i++) {
        if (usado[i]) continue;
        usado[i] = [[true]];
        total += formas(usado, faltan - 1);
        usado[i] = [[false]];
    }
    return total;
}

int main() {
    std::vector<bool> u(4);
    std::cout << formas(u, 2) << "\\n";
}
\`\`\`
## write Las reinas de la cima
\`reinas(n)\`: ¿de cuántas formas se ponen \`n\` reinas en un tablero de \`n\` por \`n\` sin que se ataquen?
\`\`\`starter
int reinas(int n) {
    return 0;
}
\`\`\`
\`\`\`solution
#include <vector>

namespace {
struct Tablero {
    int n;
    std::vector<bool> columna, suma, resta;

    int poner(int fila) {
        if (fila == n) return 1;
        int total = 0;
        for (int c = 0; c < n; c++) {
            const int s = fila + c, r = fila - c + n;
            if (columna[c] || suma[s] || resta[r]) continue;
            columna[c] = suma[s] = resta[r] = true;
            total += poner(fila + 1);
            columna[c] = suma[s] = resta[r] = false;
        }
        return total;
    }
};
}  // namespace

int reinas(int n) {
    return Tablero{n, std::vector<bool>(n), std::vector<bool>(2 * n), std::vector<bool>(2 * n + 1)}.poner(0);
}
\`\`\`
\`\`\`tests
reinas(1) => 1
reinas(3) => 0
reinas(4) => 2
reinas(6) => 4
? reinas(10) => 724
\`\`\`
\`\`\`hints
- Hay exactamente una reina por fila: decide una columna en cada una.
- Comparten diagonal si \`fila + columna\` o \`fila - columna\` coinciden.
- Marca, llama a la fila siguiente y desmarca.
\`\`\`
\`\`\`mistakes
fail=3 | Las diagonales también atacan | Sin ellas salen todas las combinaciones de columnas. | Marca \`fila + c\` y \`fila - c\`.
err~Segmentation|out_of_range | Un índice negativo | \`fila - c\` puede ser menor que 0. | Súmale \`n\`.
\`\`\`
\`\`\`why
Tres vectores de \`bool\` responden en un paso si una casilla está atacada.
\`\`\`

# El refugio | respiro
**Memoización**: guarda cada respuesta para no calcularla dos veces. Basta un vector o un mapa.
Cuidado con el tamaño: Fibonacci pasa del límite de \`int\` en el 47.
\`\`\`example
#include <iostream>
#include <vector>

long long fib(int n, std::vector<long long>& m) {
    if (n < 2) return n;
    if (m[n] == 0) m[n] = fib(n - 1, m) + fib(n - 2, m);
    return m[n];
}

int main() {
    std::vector<long long> m(81);
    std::cout << fib(80, m) << "\\n";
}
\`\`\`

## predict Cuántas veces se calcula
\`\`\`code
#include <iostream>
#include <map>

int veces = 0;
std::map<int, int> memoria;

int doble(int n) {
    if (const auto it = memoria.find(n); it != memoria.end()) return it->second;
    veces++;
    return memoria[n] = n * 2;
}

int main() {
    const int total = doble(4) + doble(4) + doble(5);
    std::cout << total << " " << veces << "\\n";
}
\`\`\`
\`\`\`why
El segundo 4 sale de la memoria. Solo se calculan dos.
\`\`\`
## complete Desde abajo
\`\`\`code
#include <iostream>

int main() {
    long long a = 0, b = [[1]];
    for (int i = 0; i < 10; i++) {
        const long long c = a [[+]] b;
        a = b;
        b = c;
    }
    std::cout << a << "\\n";
}
\`\`\`
## optimize Subir la escalera
\`formas(n)\`: maneras de subir \`n\` escalones con pasos de 1, 2 o 3. Es correcta, pero con 60 no termina nunca.
\`\`\`starter
long long formas(int n) {
    if (n < 0) return 0;
    if (n == 0) return 1;
    return formas(n - 1) + formas(n - 2) + formas(n - 3);
}
\`\`\`
\`\`\`solution
long long formas(int n) {
    long long a = 0, b = 0, c = 1;
    for (int i = 0; i < n; i++) {
        const long long d = a + b + c;
        a = b;
        b = c;
        c = d;
    }
    return c;
}
\`\`\`
\`\`\`tests
formas(3) => 4
formas(0) => 1
formas(5) => 13
? formas(60) => 4680045560037375
\`\`\`
\`\`\`hints
- \`formas(10)\` se calcula miles de veces con la misma respuesta.
- Guarda los resultados, o recuerda solo los tres últimos.
- Un bucle con tres variables basta.
\`\`\`
\`\`\`mistakes
code~^int formas | El resultado no cabe | Con 60 escalones pasa de cuatro mil billones. | Devuelve \`long long\`.
* | Sigue recalculando | El árbol de llamadas casi se duplica con cada escalón. | Guarda cada respuesta la primera vez.
\`\`\`
\`\`\`why
60 sumas en lugar de billones de llamadas, y sin gastar memoria.
\`\`\`

# Desde abajo
La **programación dinámica** llena una tabla desde los casos pequeños.
Para diseñarla: di qué significa \`mejor[i]\`, cómo sale de los anteriores y cuánto vale el primero.
\`\`\`example
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> mejor(13, 1000);
    mejor[0] = 0;
    for (int monto = 1; monto < 13; monto++)
        for (int m : {1, 5, 10})
            if (m <= monto) mejor[monto] = std::min(mejor[monto], mejor[monto - m] + 1);
    std::cout << mejor[12] << "\\n";
}
\`\`\`

## predict Caminos en el mapa
\`\`\`code
#include <iostream>
#include <vector>

int main() {
    std::vector<int> fila{1, 1, 1};
    for (int f = 0; f < 2; f++)
        for (int c = 1; c < 3; c++) fila[c] += fila[c - 1];
    std::cout << fila[2] << "\\n";
}
\`\`\`
\`\`\`why
1, 2, 3 y luego 1, 3, 6: cada casilla suma los caminos de arriba y de la izquierda.
\`\`\`
## parsons Robar sin despertar
No puedes tomar dos cofres seguidos.
\`\`\`code
#include <algorithm>
#include <iostream>
int main() {
    int con = 0, sin = 0;
    for (int oro : {5, 1, 1, 9}) {
        const int nuevo = sin + oro;
        sin = std::max(con, sin);
        con = nuevo;
    }
    std::cout << std::max(con, sin) << "\\n";
}
\`\`\`
## write Distancia entre palabras
\`cambios(a, b)\`: cuántas letras hay que agregar, quitar o cambiar, como mínimo, para convertir \`a\` en \`b\`.
\`\`\`starter
#include <string>

int cambios(const std::string& a, const std::string& b) {
    return 0;
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <numeric>
#include <string>
#include <vector>

int cambios(const std::string& a, const std::string& b) {
    std::vector<int> fila(b.size() + 1);
    std::iota(fila.begin(), fila.end(), 0);
    for (std::size_t i = 1; i <= a.size(); i++) {
        int diagonal = fila[0];
        fila[0] = static_cast<int>(i);
        for (std::size_t j = 1; j <= b.size(); j++) {
            const int cambio = diagonal + (a[i - 1] != b[j - 1]);
            diagonal = fila[j];
            fila[j] = std::min({fila[j] + 1, fila[j - 1] + 1, cambio});
        }
    }
    return fila.back();
}
\`\`\`
\`\`\`tests
cambios("gato", "pato") => 1
cambios("casa", "calle") => 3
cambios("", "abc") => 3
cambios("luna", "luna") => 0
\`\`\`
\`\`\`hints
- \`d[i][j]\` puede ser el costo de convertir las primeras \`i\` letras de \`a\` en las primeras \`j\` de \`b\`.
- Si las letras coinciden no cuesta nada más. Si no, 1 más el mejor de tres vecinos.
- La primera fila y la primera columna son 0, 1, 2, 3...
\`\`\`
\`\`\`mistakes
fail=3 | Convertir la nada | Pasar de \`""\` a \`"abc"\` cuesta tres. | Llena la primera fila y la primera columna.
fail=1 | Cambiar cuesta uno | Reemplazar una letra es un solo cambio, no quitar y agregar. | Considera también la diagonal.
\`\`\`
\`\`\`why
Se llama distancia de Levenshtein, y está detrás del "¿quisiste decir...?".
\`\`\`

# Jefe: La mochila óptima | jefe
En la cima está el tesoro, y tu mochila aguanta un peso limitado.

## boss El botín perfecto
\`botin(objetos, limite)\`: cada objeto es \`{peso, valor}\` y hay uno de cada uno. Devuelve los índices elegidos, de menor a mayor, con el mayor valor que cabe. No habrá empates.
\`\`\`starter
#include <utility>
#include <vector>

using Objeto = std::pair<int, int>;

std::vector<int> botin(const std::vector<Objeto>& objetos, int limite) {
    return {};
}

int valor(int n, int limite) {
    std::vector<Objeto> o;
    for (int i = 0; i < n; i++) o.push_back({i % 9 + 1, i * 7 % 50 + i});
    int total = 0;
    for (int i : botin(o, limite)) total += o[i].second;
    return total;
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <utility>
#include <vector>

using Objeto = std::pair<int, int>;

std::vector<int> botin(const std::vector<Objeto>& objetos, int limite) {
    const int n = static_cast<int>(objetos.size());
    std::vector<std::vector<int>> mejor(n + 1, std::vector<int>(limite + 1));
    for (int i = 0; i < n; i++) {
        const auto [peso, valor] = objetos[i];
        for (int p = 0; p <= limite; p++) {
            mejor[i + 1][p] = mejor[i][p];
            if (p >= peso) mejor[i + 1][p] = std::max(mejor[i][p], mejor[i][p - peso] + valor);
        }
    }
    std::vector<int> elegidos;
    for (int i = n, p = limite; i > 0; i--) {
        if (mejor[i][p] == mejor[i - 1][p]) continue;
        elegidos.push_back(i - 1);
        p -= objetos[i - 1].first;
    }
    std::reverse(elegidos.begin(), elegidos.end());
    return elegidos;
}

int valor(int n, int limite) {
    std::vector<Objeto> o;
    for (int i = 0; i < n; i++) o.push_back({i % 9 + 1, i * 7 % 50 + i});
    int total = 0;
    for (int i : botin(o, limite)) total += o[i].second;
    return total;
}
\`\`\`
\`\`\`tests
botin({{1, 10}, {5, 40}, {6, 45}}, 7) => {0, 2}
botin({{9, 1}}, 5) => {}
botin({{3, 30}, {3, 31}, {5, 50}}, 6) => {0, 1}
botin({}, 10) => {}
? valor(60, 100) => 1960
\`\`\`
\`\`\`hints
- Tomar siempre lo de más valor no funciona: mira la tercera prueba.
- \`mejor[i][p]\`: lo mejor con los primeros \`i\` objetos y peso \`p\`. Cada objeto se toma o se deja.
- Para saber cuáles, recorre la tabla hacia atrás: si el valor cambió, lo tomaste.
\`\`\`
\`\`\`mistakes
code~std::sort|ranges::sort | El codicioso pierde | Elegir por valor deja huecos que otra combinación llena mejor. | Llena una tabla con todos los pesos.
err~Segmentation|out_of_range | Un objeto que no cabe | \`p - peso\` puede ser negativo. | Comprueba \`p >= peso\`.
\`\`\`
\`\`\`why
La tabla completa cuesta más memoria, pero permite reconstruir la elección.
\`\`\`
`,ee=`# Un molde para todos
Una **plantilla** es una función o clase para cualquier tipo: \`template <class T> T mayor(T a, T b)\`.
El compilador escribe una versión por cada tipo que uses.
Un **concepto** limita qué tipos valen y da errores claros: \`template <std::integral T>\`.
\`\`\`example
#include <concepts>
#include <iostream>
#include <string>

template <class T>
T mayor(T a, T b) { return a > b ? a : b; }

template <std::integral T>
bool par(T n) { return n % 2 == 0; }

int main() {
    std::cout << mayor(3, 9) << mayor(std::string("a"), std::string("b")) << par(4L) << "\\n";
}
\`\`\`

## predict Qué tipo sale
\`\`\`code
#include <iostream>

template <class T>
T mitad(T n) { return n / 2; }

int main() {
    std::cout << mitad(5) << " " << mitad(5.0) << " " << mitad<double>(7) << "\\n";
}
\`\`\`
\`\`\`why
Con \`int\` corta. Con \`double\` no. El último pide \`double\` a mano.
\`\`\`
## complete Una caja para cualquiera
\`\`\`code
#include <iostream>
#include <utility>

[[template]] <class T>
struct Caja {
    [[T]] dentro;
};

int main() {
    Caja<int> a{4};
    Caja b{2.5};
    std::cout << a.dentro + b.dentro << "\\n";
}
\`\`\`
## write Transformar un vector
\`transformar(v, f)\`: devuelve un vector con \`f\` aplicada a cada elemento. El tipo del resultado puede ser otro.
\`\`\`starter
#include <string>
#include <vector>

template <class T, class F>
auto transformar(const std::vector<T>& v, F f) {
    return v;
}

std::string largo(int n) { return std::string(n, '#'); }
\`\`\`
\`\`\`solution
#include <string>
#include <type_traits>
#include <vector>

template <class T, class F>
auto transformar(const std::vector<T>& v, F f) {
    std::vector<std::decay_t<std::invoke_result_t<F, const T&>>> salida;
    salida.reserve(v.size());
    for (const T& x : v) salida.push_back(f(x));
    return salida;
}

std::string largo(int n) { return std::string(n, '#'); }
\`\`\`
\`\`\`tests
transformar(std::vector<int>{1, 2, 3}, [](int x) { return x * 10; }) => {10, 20, 30}
transformar(std::vector<int>{1, 3}, largo) => {"#", "###"}
transformar(std::vector<int>{}, largo) => {}
\`\`\`
\`\`\`hints
- El tipo del resultado es lo que devuelve \`f\` al llamarla con un \`T\`.
- El compilador lo sabe: \`decltype(f(v[0]))\` o \`std::invoke_result_t\`.
- \`std::vector<decltype(f(v[0]))> salida;\`
\`\`\`
\`\`\`mistakes
code~std::vector<T> salida | Siempre el mismo tipo | Si \`f\` devuelve textos, no caben en un vector de enteros. | Pregunta el tipo con \`decltype\`.
code~decltype\\(f\\(v\\.front | Nada se ejecuta | \`decltype\` solo mira el tipo, así que vale también con el vector vacío. | Está bien usarlo.
\`\`\`
\`\`\`why
\`std::decay_t\` quita referencias, por si \`f\` devuelve una.
\`\`\`

# La lambda viajera
\`[=]\` captura copias, \`[&]\` captura referencias y \`[x = std::move(y)]\` mueve algo adentro.
\`mutable\` permite cambiar las copias capturadas. Con \`auto\` en los parámetros, la lambda es una plantilla.
\`\`\`example
#include <iostream>

int main() {
    auto contador = [n = 0]() mutable { return ++n; };
    contador();
    std::cout << contador() << "\\n";
    auto suma = [](auto a, auto b) { return a + b; };
    std::cout << suma(1, 2) << suma(0.5, 1) << "\\n";
}
\`\`\`

## predict Copia o referencia
\`\`\`code
#include <iostream>

int main() {
    int n = 1;
    auto copia = [n] { return n; };
    auto ref = [&n] { return n; };
    n = 9;
    std::cout << copia() << ref() << "\\n";
}
\`\`\`
\`\`\`why
La copia se hizo al crear la lambda, cuando valía 1. La referencia ve el 9.
\`\`\`
## parsons Una función que devuelve otra
\`\`\`code
#include <iostream>
auto sumador(int base) {
    return [base](int x) {
        return base + x;
    };
}
int main() {
    auto mas10 = sumador(10);
    std::cout << mas10(5) << "\\n";
}
\`\`\`
## fix La lambda colgante
\`contador(inicio)\` devuelve una función que da \`inicio\`, \`inicio + 1\`... Captura una referencia a algo que ya murió. Arréglala.
\`\`\`starter
#include <functional>

std::function<int()> contador(int inicio) {
    return [&inicio] { return inicio++; };
}

int prueba(int a, int veces) {
    auto f = contador(a);
    auto g = contador(100);
    g();
    int total = 0;
    for (int i = 0; i < veces; i++) total = total * 10 + f();
    return total;
}
\`\`\`
\`\`\`solution
#include <functional>

std::function<int()> contador(int inicio) {
    return [inicio]() mutable { return inicio++; };
}

int prueba(int a, int veces) {
    auto f = contador(a);
    auto g = contador(100);
    g();
    int total = 0;
    for (int i = 0; i < veces; i++) total = total * 10 + f();
    return total;
}
\`\`\`
\`\`\`tests
prueba(1, 3) => 123
prueba(7, 2) => 78
prueba(5, 0) => 0
\`\`\`
\`\`\`rules
forbid \\[&|&inicio :: Captura una copia: la referencia muere con la función.
\`\`\`
\`\`\`hints
- \`inicio\` es un parámetro: desaparece al terminar \`contador\`.
- Captura una copia. Para poder cambiarla hace falta una palabra más.
- \`[inicio]() mutable { ... }\`
\`\`\`
\`\`\`mistakes
err~read-only|increment of | Las copias son constantes | Por defecto una lambda no puede cambiar lo que capturó. | Agrega \`mutable\`.
code~static int | Todos comparten | Con \`static\`, los dos contadores usan el mismo número. | Usa una captura por copia.
\`\`\`
\`\`\`why
Una lambda que se devuelve o se guarda nunca debe capturar referencias a variables locales.
\`\`\`

# Calcular antes de empezar
\`constexpr\` permite calcular al compilar, y \`consteval\` lo obliga. El resultado queda dentro del programa: gratis al correr.
\`if constexpr\` elige una rama según el tipo, y la otra ni se compila.
\`\`\`example
#include <iostream>
#include <string>
#include <type_traits>

template <class T>
std::string describir(const T& v) {
    if constexpr (std::is_arithmetic_v<T>) return "numero " + std::to_string(v);
    else return "texto " + std::string(v);
}

int main() { std::cout << describir(5) << ", " << describir("sol") << "\\n"; }
\`\`\`

## predict Una tabla ya hecha
\`\`\`code
#include <array>
#include <iostream>

constexpr auto cuadrados = [] {
    std::array<int, 5> t{};
    for (int i = 0; i < 5; i++) t[i] = i * i;
    return t;
}();
static_assert(cuadrados[4] == 16);

int main() { std::cout << cuadrados[3] << "\\n"; }
\`\`\`
\`\`\`why
La tabla se llenó al compilar, y \`static_assert\` pudo comprobarla antes de correr.
\`\`\`
## complete Obligado a compilar
\`\`\`code
#include <iostream>

[[consteval]] int kilos(int gramos) { return gramos / 1000; }

int main() {
    [[constexpr]] int k = kilos(5000);
    std::cout << k << "\\n";
}
\`\`\`
## write Huella de un texto
\`huella(texto)\`: función \`constexpr\`. Empieza en \`2166136261u\` y, por cada carácter, hace \`h ^= c\` y luego \`h *= 16777619u\`. Es el hash FNV-1a.
Debe servir en un \`static_assert\`.
\`\`\`starter
#include <cstdint>
#include <string_view>

std::uint32_t huella(std::string_view texto) {
    return 0;
}

int tipo(std::string_view orden) {
    switch (huella(orden)) {
        case huella("norte"): return 1;
        case huella("sur"): return 2;
        default: return 0;
    }
}
\`\`\`
\`\`\`solution
#include <cstdint>
#include <string_view>

constexpr std::uint32_t huella(std::string_view texto) {
    std::uint32_t h = 2166136261u;
    for (char c : texto) {
        h ^= static_cast<unsigned char>(c);
        h *= 16777619u;
    }
    return h;
}

int tipo(std::string_view orden) {
    switch (huella(orden)) {
        case huella("norte"): return 1;
        case huella("sur"): return 2;
        default: return 0;
    }
}
\`\`\`
\`\`\`tests
huella("") => 2166136261
huella("a") => 3826002220
tipo("sur") => 2
tipo("norte") => 1
tipo("arriba") => 0
\`\`\`
\`\`\`hints
- Un \`case\` necesita un valor conocido al compilar.
- El cuerpo es un bucle normal. Lo que falta es una palabra delante.
- \`constexpr std::uint32_t huella(...)\`
\`\`\`
\`\`\`mistakes
err~non-.constexpr.|not a constant expression|call to non | Falta constexpr | El compilador no puede calcularla antes de correr. | Escríbelo delante de la función.
fail=2 | El orden de los pasos | Primero \`^=\` y después \`*=\`. | Respeta el orden del enunciado.
\`\`\`
\`\`\`why
Así se puede usar \`switch\` con textos: cada caso ya es un número al compilar.
\`\`\`

# El té del maestro | respiro
\`std::variant<A, B>\` contiene uno de varios tipos, y \`std::visit\` hace algo según cuál sea. Es una alternativa segura a la herencia cuando los tipos son pocos y fijos.
Los **ranges** encadenan pasos: \`v | filter(...) | transform(...)\`, sin crear vectores intermedios.
\`\`\`example
#include <iostream>
#include <ranges>
#include <vector>

int main() {
    std::vector<int> v{1, 2, 3, 4, 5, 6};
    auto pares = v | std::views::filter([](int x) { return x % 2 == 0; })
                   | std::views::transform([](int x) { return x * 10; });
    for (int x : pares) std::cout << x << " ";
    std::cout << "\\n";
}
\`\`\`

## predict Uno u otro
\`\`\`code
#include <iostream>
#include <string>
#include <variant>

int main() {
    std::variant<int, std::string> v = 5;
    std::cout << v.index();
    v = std::string("hola");
    std::cout << v.index() << std::get<std::string>(v) << "\\n";
}
\`\`\`
\`\`\`why
Primero guarda un \`int\`, el tipo 0. Después un \`std::string\`, el tipo 1.
\`\`\`
## complete Los primeros tres
\`\`\`code
#include <iostream>
#include <ranges>

int main() {
    int total = 0;
    for (int x : std::views::[[iota]](1) | std::views::[[take]](3)) total += x;
    std::cout << total << "\\n";
}
\`\`\`
## write Áreas con variant
\`area(figura)\`: una \`Figura\` es un \`Circulo{r}\` (área \`3 * r * r\`), un \`Rect{a, b}\` o un \`Triangulo{base, alto}\` (área entera \`base * alto / 2\`).
Usa \`std::visit\`.
\`\`\`starter
#include <variant>

struct Circulo { int r; };
struct Rect { int a, b; };
struct Triangulo { int base, alto; };
using Figura = std::variant<Circulo, Rect, Triangulo>;

int area(const Figura& f) {
    return 0;
}
\`\`\`
\`\`\`solution
#include <variant>

struct Circulo { int r; };
struct Rect { int a, b; };
struct Triangulo { int base, alto; };
using Figura = std::variant<Circulo, Rect, Triangulo>;

template <class... F>
struct Casos : F... {
    using F::operator()...;
};

int area(const Figura& f) {
    return std::visit(
        Casos{
            [](Circulo c) { return 3 * c.r * c.r; },
            [](Rect r) { return r.a * r.b; },
            [](Triangulo t) { return t.base * t.alto / 2; },
        },
        f);
}
\`\`\`
\`\`\`tests
area(Circulo{2}) => 12
area(Rect{3, 5}) => 15
area(Triangulo{4, 5}) => 10
\`\`\`
\`\`\`rules
require std::visit :: Practica \`std::visit\`.
\`\`\`
\`\`\`hints
- \`std::visit\` llama a tu función con el tipo que haya dentro.
- La función debe aceptar los tres: con \`if constexpr\`, o con un objeto de tres \`operator()\`.
- \`struct Area { int operator()(Circulo c) const { ... } ... };\`
\`\`\`
\`\`\`mistakes
err~no matching|invalid use|static assertion | Falta un caso | \`std::visit\` exige que la función acepte todos los tipos. | Escribe uno para cada figura.
code~\\.index\\(\\) == | A mano se olvida | Con \`index\` el compilador no avisa si agregas una figura. | Deja que \`visit\` elija.
\`\`\`
\`\`\`why
Si mañana agregas una figura y olvidas su área, el programa no compila. Eso es una ventaja.
\`\`\`

# Mover montañas
\`T&&\` en una plantilla acepta todo, y \`std::forward<T>(x)\` lo pasa como llegó: copiado o movido.
Con \`...\` una plantilla recibe cualquier cantidad de argumentos. Una **expresión de pliegue** los recorre: \`(args + ...)\`.
\`\`\`example
#include <iostream>

template <class... T>
auto suma(T... n) { return (n + ... + 0); }

template <class... T>
void lista(const T&... x) { ((std::cout << x << ";"), ...); }

int main() {
    std::cout << suma(1, 2, 3) << suma() << "\\n";
    lista("a", 7, 2.5);
    std::cout << "\\n";
}
\`\`\`

## predict Todos o ninguno
\`\`\`code
#include <iostream>

template <class... T>
bool todos(T... b) { return (b && ...); }

int main() { std::cout << todos(true, 1 < 2) << todos(true, false) << todos() << "\\n"; }
\`\`\`
\`\`\`why
Sin argumentos, \`&&\` da \`true\`: no hay ninguno que falle.
\`\`\`
## parsons Pasar sin copiar
\`\`\`code
#include <iostream>
#include <string>
#include <utility>
#include <vector>
template <class V, class T>
void meter(V& v, T&& x) {
    v.push_back(std::forward<T>(x));
}
int main() {
    std::vector<std::string> v;
    meter(v, std::string("mapa"));
    std::cout << v.size() << "\\n";
}
\`\`\`
## write Tubería
\`tuberia(f, g, h...)\`: devuelve una función que aplica todas en orden, de izquierda a derecha. Cada una puede cambiar el tipo.
\`\`\`starter
#include <string>

template <class F>
auto tuberia(F f) {
    return f;
}

int mas1(int x) { return x + 1; }
int por10(int x) { return x * 10; }
std::string barra(int n) { return std::string(n, '#'); }
\`\`\`
\`\`\`solution
#include <string>

template <class F>
auto tuberia(F f) {
    return f;
}

template <class F, class... Resto>
auto tuberia(F f, Resto... resto) {
    return [=](auto x) { return tuberia(resto...)(f(x)); };
}

int mas1(int x) { return x + 1; }
int por10(int x) { return x * 10; }
std::string barra(int n) { return std::string(n, '#'); }
\`\`\`
\`\`\`tests
tuberia(mas1)(4) => 5
tuberia(mas1, por10)(2) => 30
tuberia(por10, mas1)(2) => 21
tuberia(mas1, mas1, barra)(1) => "###"
\`\`\`
\`\`\`hints
- Resuelve primero el caso de una sola función.
- Con varias: aplica la primera y pásale el resultado a la tubería de las demás.
- \`template <class F, class... Resto> auto tuberia(F f, Resto... resto)\`
\`\`\`
\`\`\`mistakes
err~no matching function | Solo acepta una | La plantilla recibe un argumento. | Agrega una versión con \`Resto...\`.
fail=2,3 | El orden al revés | \`(2 + 1) * 10\` es 30. | Aplica \`f\` primero y el resto después.
\`\`\`
\`\`\`why
Es recursión sobre los argumentos: el compilador la desenrolla y no cuesta nada al correr.
\`\`\`

# Jefe: El sistema de eventos | jefe
La forja necesita que sus máquinas se avisen sin conocerse.

## boss Campanas de la forja
\`Bus\` separa los eventos por su **tipo**. \`al<E>(f, prioridad = 0)\` registra \`f(const E&)\`. \`emitir(e)\` llama a las registradas para ese tipo, de mayor a menor prioridad y, en empate, por orden de registro. Devuelve cuántas llamó.
\`al\` devuelve un \`Bus::Suscripcion\`: al destruirse, se da de baja. Se puede mover, no copiar.
\`\`\`starter
#include <string>
#include <utility>

struct Golpe { int fuerza; };
struct Silencio {};

class Bus {
};

std::string prueba(int caso) {
    Bus bus;
    std::string s;
    auto a = bus.al<Golpe>([&](const Golpe& g) { s += "a" + std::to_string(g.fuerza); });
    auto b = bus.al<Golpe>([&](const Golpe&) { s += "b"; }, 5);
    if (caso == 1) bus.emitir(Golpe{7});
    if (caso == 2) {
        { auto c = bus.al<Golpe>([&](const Golpe&) { s += "c"; }, 9); bus.emitir(Golpe{1}); }
        bus.emitir(Golpe{2});
    }
    if (caso == 3) s = std::to_string(bus.emitir(Silencio{})) + std::to_string(bus.emitir(Golpe{0}));
    if (caso == 4) {
        auto movida = std::move(a);
        { auto muere = std::move(b); }
        bus.emitir(Golpe{3});
    }
    return s;
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <functional>
#include <memory>
#include <string>
#include <typeindex>
#include <unordered_map>
#include <utility>
#include <vector>

struct Golpe { int fuerza; };
struct Silencio {};

class Bus {
    struct Oyente {
        int id, prioridad;
        std::function<void(const void*)> f;
    };
    using Oyentes = std::vector<Oyente>;

public:
    class Suscripcion {
    public:
        Suscripcion(std::weak_ptr<Oyentes> lista, int id) : lista_(std::move(lista)), id_(id) {}
        Suscripcion(Suscripcion&&) = default;
        Suscripcion& operator=(Suscripcion&&) = delete;
        ~Suscripcion() {
            if (const auto l = lista_.lock()) {
                std::erase_if(*l, [this](const Oyente& o) { return o.id == id_; });
            }
        }

    private:
        std::weak_ptr<Oyentes> lista_;
        int id_;
    };

    template <class E, class F>
    [[nodiscard]] Suscripcion al(F f, int prioridad = 0) {
        auto& lista = tipos_[typeid(E)];
        if (!lista) lista = std::make_shared<Oyentes>();
        const auto lugar = std::find_if(lista->begin(), lista->end(), [&](const Oyente& o) {
            return o.prioridad < prioridad;
        });
        const int id = siguiente_++;
        lista->insert(lugar, {id, prioridad, [f](const void* e) { f(*static_cast<const E*>(e)); }});
        return {lista, id};
    }

    template <class E>
    int emitir(const E& e) {
        const auto it = tipos_.find(typeid(E));
        if (it == tipos_.end()) return 0;
        const Oyentes copia = *it->second;
        for (const auto& o : copia) o.f(&e);
        return static_cast<int>(copia.size());
    }

private:
    std::unordered_map<std::type_index, std::shared_ptr<Oyentes>> tipos_;
    int siguiente_ = 0;
};

std::string prueba(int caso) {
    Bus bus;
    std::string s;
    auto a = bus.al<Golpe>([&](const Golpe& g) { s += "a" + std::to_string(g.fuerza); });
    auto b = bus.al<Golpe>([&](const Golpe&) { s += "b"; }, 5);
    if (caso == 1) bus.emitir(Golpe{7});
    if (caso == 2) {
        { auto c = bus.al<Golpe>([&](const Golpe&) { s += "c"; }, 9); bus.emitir(Golpe{1}); }
        bus.emitir(Golpe{2});
    }
    if (caso == 3) s = std::to_string(bus.emitir(Silencio{})) + std::to_string(bus.emitir(Golpe{0}));
    if (caso == 4) {
        auto movida = std::move(a);
        { auto muere = std::move(b); }
        bus.emitir(Golpe{3});
    }
    return s;
}
\`\`\`
\`\`\`tests
prueba(1) => "ba7"
prueba(2) => "cba1ba2"
prueba(3) => "02"
prueba(4) => "a3"
\`\`\`
\`\`\`hints
- \`typeid(E)\` identifica un tipo, y \`std::type_index\` permite usarlo como clave de un mapa.
- Guarda funciones que reciben \`const void*\` y dentro lo convierten al tipo correcto.
- La suscripción necesita la lista y un número. Un \`std::weak_ptr\` evita problemas si el bus muere antes.
\`\`\`
\`\`\`mistakes
fail=4 | Mover no es darse de baja | Al mover una suscripción, la original queda vacía y no debe borrar nada. | Un \`weak_ptr\` movido queda vacío por sí solo.
fail=1,2 | El orden de las prioridades | Mayor prioridad primero, y en empate el orden de registro. | Inserta antes del primero con prioridad menor.
\`\`\`
\`\`\`why
Es RAII otra vez: nadie tiene que acordarse de darse de baja.
\`\`\`
`,te=`# Una máquina, un trabajo
**Responsabilidad única**: cada pieza cambia por un solo motivo.
**Abierto/cerrado**: agregar un caso no debería obligar a editar el código que ya funciona. Una tabla o una interfaz suelen bastar.
\`\`\`example
#include <iostream>
#include <map>
#include <string>

const std::map<std::string, int> PRECIOS{{"madera", 2}, {"hierro", 5}};

int costo(const std::map<std::string, int>& piezas) {
    int total = 0;
    for (const auto& [m, n] : piezas) total += PRECIOS.at(m) * n;
    return total;
}

int main() { std::cout << costo({{"madera", 3}, {"hierro", 1}}) << "\\n"; }
\`\`\`

## predict Agregar sin tocar
\`\`\`code
#include <functional>
#include <iostream>
#include <map>
#include <string>

std::map<std::string, std::function<int(int)>> efectos{
    {"fuego", [](int v) { return v - 5; }}, {"cura", [](int v) { return v + 3; }}};

int main() {
    efectos["veneno"] = [](int v) { return v - 1; };
    int vida = 10;
    for (const char* e : {"fuego", "veneno", "cura"}) vida = efectos[e](vida);
    std::cout << vida << "\\n";
}
\`\`\`
\`\`\`why
10 − 5 − 1 + 3 = 7. El veneno entró en la tabla sin tocar el bucle.
\`\`\`
## review El informe que hace de todo
Señala las 3 líneas con problemas.
\`\`\`code
int informe(std::vector<Venta> ventas) {  !! Copia la lista entera solo para leerla. Usa \`const std::vector<Venta>&\`.
    int total;  !! Sin valor inicial: contiene basura.
    for (const auto& v : ventas) {
        total += v.precio * v.cantidad;
    }
    std::ofstream("informe.txt") << total;  !! Calcular y guardar son dos trabajos: así no se puede probar el total sin escribir un archivo.
    return total;
}
\`\`\`
## write Descuentos sin escalera
\`precio(base, codigos)\` aplica cada descuento en orden y nunca baja de 0. Los códigos que no existen se ignoran.
\`MITAD\` divide entre 2, \`MENOS10\` resta 10 y \`DOSPORUNO\` divide entre 2 solo si el precio es 20 o más. Usa una tabla de funciones.
\`\`\`starter
#include <string>
#include <vector>

int precio(int base, const std::vector<std::string>& codigos) {
    return base;
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <map>
#include <string>
#include <vector>

int precio(int base, const std::vector<std::string>& codigos) {
    static const std::map<std::string, int (*)(int)> descuentos{
        {"MITAD", [](int p) { return p / 2; }},
        {"MENOS10", [](int p) { return p - 10; }},
        {"DOSPORUNO", [](int p) { return p >= 20 ? p / 2 : p; }},
    };
    for (const auto& codigo : codigos) {
        if (const auto it = descuentos.find(codigo); it != descuentos.end()) {
            base = std::max(0, it->second(base));
        }
    }
    return base;
}
\`\`\`
\`\`\`tests
precio(100, {"MITAD", "MENOS10"}) => 40
precio(100, {"MENOS10", "MITAD"}) => 45
precio(5, {"MENOS10"}) => 0
precio(18, {"DOSPORUNO", "NADA"}) => 18
\`\`\`
\`\`\`rules
forbid == "(MITAD|MENOS10|DOSPORUNO) :: Guarda cada descuento en una tabla.
\`\`\`
\`\`\`hints
- Un mapa puede guardar funciones.
- La función recorre los códigos y aplica lo que diga la tabla.
- \`std::map<std::string, int (*)(int)>\` o con \`std::function<int(int)>\`.
\`\`\`
\`\`\`mistakes
err~out_of_range|bad_function_call | Un código inventado | \`NADA\` no está en la tabla. | Usa \`find\` y comprueba.
fail=3 | Bajó de cero | 5 − 10 da −5. | Limita con \`std::max(0, ...)\`.
\`\`\`
\`\`\`why
Un descuento nuevo es una línea en la tabla.
\`\`\`

# Cambiar de humor
**State**: cada estado sabe a cuál pasar según lo que ocurra. Un \`enum class\` da nombre a los estados y el compilador revisa que no inventes otros.
\`\`\`example
#include <iostream>

enum class Luz { verde, ambar, roja };

Luz siguiente(Luz l) {
    switch (l) {
        case Luz::verde: return Luz::ambar;
        case Luz::ambar: return Luz::roja;
        case Luz::roja: return Luz::verde;
    }
    return l;
}

int main() { std::cout << (siguiente(Luz::ambar) == Luz::roja) << "\\n"; }
\`\`\`

## predict La puerta terca
\`\`\`code
#include <iostream>

enum class P { cerrada, abierta, trancada };

P paso(P p, char e) {
    if (p == P::cerrada && e == 'a') return P::abierta;
    if (p == P::cerrada && e == 'l') return P::trancada;
    if (p == P::abierta && e == 'c') return P::cerrada;
    return p;
}

int main() {
    P p = P::cerrada;
    for (char e : {'l', 'a', 'c'}) p = paso(p, e);
    std::cout << static_cast<int>(p) << "\\n";
}
\`\`\`
\`\`\`why
Trancada no sale con \`a\` ni con \`c\`, y es el valor 2 del \`enum\`.
\`\`\`
## complete Un nombre seguro
\`\`\`code
#include <iostream>

[[enum]] class Rango { aprendiz, maestro };

int main() {
    Rango r = Rango[[::]]maestro;
    std::cout << (r == Rango::maestro) << "\\n";
}
\`\`\`
## write El guardia con estados
patrulla + \`ruido\` → alerta. alerta + \`intruso\` → persecucion. alerta + \`nada\` → patrulla. persecucion + \`perdido\` → alerta. Lo demás no cambia nada.
\`historia(eventos)\` devuelve los estados por los que pasó, empezando por \`patrulla\`, sin repetir cuando no cambia.
\`\`\`starter
#include <string>
#include <vector>

std::vector<std::string> historia(const std::vector<std::string>& eventos) {
    return {"patrulla"};
}
\`\`\`
\`\`\`solution
#include <map>
#include <string>
#include <utility>
#include <vector>

std::vector<std::string> historia(const std::vector<std::string>& eventos) {
    static const std::map<std::pair<std::string, std::string>, std::string> pasos{
        {{"patrulla", "ruido"}, "alerta"},
        {{"alerta", "intruso"}, "persecucion"},
        {{"alerta", "nada"}, "patrulla"},
        {{"persecucion", "perdido"}, "alerta"},
    };
    std::vector<std::string> vistos{"patrulla"};
    for (const auto& e : eventos) {
        const auto it = pasos.find({vistos.back(), e});
        if (it != pasos.end()) vistos.push_back(it->second);
    }
    return vistos;
}
\`\`\`
\`\`\`tests
historia({"ruido", "intruso", "perdido", "nada"}) => {"patrulla", "alerta", "persecucion", "alerta", "patrulla"}
historia({"intruso"}) => {"patrulla"}
historia({}) => {"patrulla"}
historia({"ruido", "ruido", "nada"}) => {"patrulla", "alerta", "patrulla"}
\`\`\`
\`\`\`hints
- Una tabla con claves \`{estado, evento}\` lo dice todo.
- El estado actual es el último de la historia.
- \`pasos.find({vistos.back(), e})\`
\`\`\`
\`\`\`mistakes
fail=2 | Persiguió sin estar alerta | El evento depende del estado en que estás. | Busca la pareja completa.
fail=4 | Se repitió un estado | Un evento sin efecto no se agrega. | Agrega solo cuando haya un cambio.
\`\`\`
\`\`\`why
Las reglas se leen como una tabla, y el bucle no conoce ninguna.
\`\`\`

# Avisar a los demás
**Observer**: un objeto avisa a quienes se suscribieron, sin saber quiénes son.
Cuida la vida de los que escuchan: avisar a alguien que ya murió es un error clásico.
\`\`\`example
#include <functional>
#include <iostream>
#include <vector>

struct Vida {
    int n;
    std::vector<std::function<void(int)>> oyentes;
    void golpe(int d) {
        n -= d;
        for (const auto& f : oyentes) f(n);
    }
};

int main() {
    Vida v{10, {}};
    v.oyentes.push_back([](int n) { std::cout << "barra " << n << "\\n"; });
    v.golpe(3);
}
\`\`\`

## predict Quién se entera
\`\`\`code
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<std::function<void(int)>> o;
    auto avisar = [&](int n) { for (auto& f : o) f(n); };
    o.push_back([](int n) { std::cout << "A" << n; });
    avisar(1);
    o.push_back([](int n) { std::cout << "B" << n; });
    avisar(2);
    std::cout << "\\n";
}
\`\`\`
\`\`\`why
B se suscribió después del primer aviso, y solo ve el segundo.
\`\`\`
## parsons Una barra que escucha
\`\`\`code
#include <iostream>
struct Oyente {
    virtual ~Oyente() = default;
    virtual void cambio(int n) = 0;
};
struct Barra : Oyente {
    void cambio(int n) override { std::cout << "vida " << n << "\\n"; }
};
int main() { Barra b; Oyente& o = b; o.cambio(4); }
\`\`\`
## write Un valor que avisa
\`Observable<T>(valor)\`: \`poner(nuevo)\`, \`valor()\` y \`alCambiar(f)\`, con \`f(antes, ahora)\`. Solo avisa si el valor cambia de verdad.
Un oyente puede registrar otro mientras se avisa: el nuevo empieza a escuchar en el siguiente cambio.
\`\`\`starter
#include <string>

template <class T>
class Observable {
};

std::string prueba(int caso) {
    Observable<int> o(0);
    std::string s;
    o.alCambiar([&](int a, int b) { s += std::to_string(a) + ">" + std::to_string(b) + " "; });
    if (caso == 1) { o.poner(1); o.poner(5); }
    if (caso == 2) { o.poner(1); o.poner(1); o.poner(2); }
    if (caso == 3) {
        o.alCambiar([&](int, int b) { if (b == 1) o.alCambiar([&](int, int) { s += "nuevo "; }); });
        o.poner(1);
        o.poner(2);
    }
    return s + std::to_string(o.valor());
}
\`\`\`
\`\`\`solution
#include <functional>
#include <string>
#include <utility>
#include <vector>

template <class T>
class Observable {
public:
    using Oyente = std::function<void(const T&, const T&)>;

    explicit Observable(T valor) : valor_(std::move(valor)) {}
    const T& valor() const { return valor_; }
    void alCambiar(Oyente f) { oyentes_.push_back(std::move(f)); }

    void poner(T nuevo) {
        if (nuevo == valor_) return;
        const T antes = std::exchange(valor_, std::move(nuevo));
        const auto copia = oyentes_;
        for (const auto& f : copia) f(antes, valor_);
    }

private:
    T valor_;
    std::vector<Oyente> oyentes_;
};

std::string prueba(int caso) {
    Observable<int> o(0);
    std::string s;
    o.alCambiar([&](int a, int b) { s += std::to_string(a) + ">" + std::to_string(b) + " "; });
    if (caso == 1) { o.poner(1); o.poner(5); }
    if (caso == 2) { o.poner(1); o.poner(1); o.poner(2); }
    if (caso == 3) {
        o.alCambiar([&](int, int b) { if (b == 1) o.alCambiar([&](int, int) { s += "nuevo "; }); });
        o.poner(1);
        o.poner(2);
    }
    return s + std::to_string(o.valor());
}
\`\`\`
\`\`\`tests
prueba(1) => "0>1 1>5 5"
prueba(2) => "0>1 1>2 2"
prueba(3) => "0>1 1>2 nuevo 2"
\`\`\`
\`\`\`hints
- Guarda el valor viejo antes de cambiarlo.
- Si un oyente agrega otro, el vector crece mientras lo recorres.
- Recorre una copia de la lista de oyentes.
\`\`\`
\`\`\`mistakes
err~Segmentation | El vector se mudó | Al crecer durante el recorrido, el bucle sigue leyendo la memoria vieja. | Recorre una copia.
fail=2 | Avisó sin cambio | Poner el mismo valor no es un cambio. | Compara antes de avisar.
\`\`\`
\`\`\`why
La copia también define la regla: quien llega durante un aviso escucha desde el siguiente.
\`\`\`

# La sala de planos | respiro
**Factory**: una tabla que crea el objeto correcto a partir de un dato.
**Inyección de dependencias**: recibe lo que necesitas en vez de crearlo. Así un test puede darte uno falso.
\`\`\`example
#include <functional>
#include <iostream>
#include <map>
#include <memory>
#include <string>

struct Criatura { virtual ~Criatura() = default; virtual std::string voz() const = 0; };
struct Lobo : Criatura { std::string voz() const override { return "auu"; } };
struct Rana : Criatura { std::string voz() const override { return "croac"; } };

int main() {
    std::map<std::string, std::function<std::unique_ptr<Criatura>()>> fabrica{
        {"bosque", [] { return std::make_unique<Lobo>(); }},
        {"pantano", [] { return std::make_unique<Rana>(); }}};
    std::cout << fabrica.at("pantano")()->voz() << "\\n";
}
\`\`\`

## predict El reloj prestado
\`\`\`code
#include <functional>
#include <iostream>
#include <utility>

struct Tienda {
    std::function<int()> hora;
    bool abierta() const { return hora() >= 9 && hora() < 18; }
};

int main() {
    std::cout << Tienda{[] { return 8; }}.abierta() << Tienda{[] { return 9; }}.abierta() << "\\n";
}
\`\`\`
\`\`\`why
Cada tienda recibe su reloj, y no hay que esperar a las 9 para probarla.
\`\`\`
## complete Un almacén de mentira
\`\`\`code
#include <iostream>

struct Almacen { [[virtual]] ~Almacen() = default; virtual void guardar(int n) = 0; };
struct Falso : Almacen { int visto = 0; void guardar(int n) [[override]] { visto = n; } };

void terminar(Almacen& a, int puntos) { a.guardar(puntos); }

int main() {
    Falso f;
    terminar(f, 40);
    std::cout << f.visto << "\\n";
}
\`\`\`
## write Fábrica que se amplía
\`Fabrica\` tiene \`registrar(nombre, creador)\` y \`crear(nombre, vida)\`, que devuelve un \`std::unique_ptr<Tropa>\`, o \`nullptr\` si no conoce el nombre. Registrar un nombre repetido devuelve \`false\` y conserva el primero.
\`\`\`starter
#include <functional>
#include <memory>
#include <string>

struct Tropa {
    explicit Tropa(int v) : vida(v) {}
    virtual ~Tropa() = default;
    virtual std::string ver() const { return "tropa" + std::to_string(vida); }
    int vida;
};
struct Arquero : Tropa {
    using Tropa::Tropa;
    std::string ver() const override { return "arquero" + std::to_string(vida); }
};

class Fabrica {
};

std::string prueba(const std::string& nombre, int vida) {
    Fabrica f;
    bool primero = f.registrar("arquero", [](int v) { return std::make_unique<Arquero>(v); });
    bool segundo = f.registrar("arquero", [](int v) { return std::make_unique<Tropa>(v); });
    auto t = f.crear(nombre, vida);
    return std::to_string(primero) + std::to_string(segundo) + (t ? t->ver() : "nada");
}
\`\`\`
\`\`\`solution
#include <functional>
#include <map>
#include <memory>
#include <string>
#include <utility>

struct Tropa {
    explicit Tropa(int v) : vida(v) {}
    virtual ~Tropa() = default;
    virtual std::string ver() const { return "tropa" + std::to_string(vida); }
    int vida;
};
struct Arquero : Tropa {
    using Tropa::Tropa;
    std::string ver() const override { return "arquero" + std::to_string(vida); }
};

class Fabrica {
public:
    using Creador = std::function<std::unique_ptr<Tropa>(int)>;

    bool registrar(const std::string& nombre, Creador c) {
        return creadores_.emplace(nombre, std::move(c)).second;
    }

    std::unique_ptr<Tropa> crear(const std::string& nombre, int vida) const {
        const auto it = creadores_.find(nombre);
        return it == creadores_.end() ? nullptr : it->second(vida);
    }

private:
    std::map<std::string, Creador> creadores_;
};

std::string prueba(const std::string& nombre, int vida) {
    Fabrica f;
    bool primero = f.registrar("arquero", [](int v) { return std::make_unique<Arquero>(v); });
    bool segundo = f.registrar("arquero", [](int v) { return std::make_unique<Tropa>(v); });
    auto t = f.crear(nombre, vida);
    return std::to_string(primero) + std::to_string(segundo) + (t ? t->ver() : "nada");
}
\`\`\`
\`\`\`tests
prueba("arquero", 5) => "10arquero5"
prueba("dragon", 1) => "10nada"
prueba("", 0) => "10nada"
\`\`\`
\`\`\`hints
- Guarda funciones que crean, no objetos ya creados.
- \`emplace\` no reemplaza: devuelve si pudo insertar.
- \`std::map<std::string, std::function<std::unique_ptr<Tropa>(int)>>\`
\`\`\`
\`\`\`mistakes
code~creadores_\\[ | [] reemplaza | El segundo registro borra al primero. | Usa \`emplace\` y devuelve su \`.second\`.
err~bad_function_call | Llamaste a una función vacía | \`mapa[nombre]\` crea una entrada sin función. | Usa \`find\`.
\`\`\`
\`\`\`why
La fábrica no conoce ninguna tropa: cada una se registra desde fuera.
\`\`\`

# Órdenes en papel
**Command**: guarda una acción con lo necesario para hacerla y deshacerla. Permite deshacer, repetir y grabar partidas.
En C++ moderno a menudo basta un par de lambdas.
\`\`\`example
#include <functional>
#include <iostream>

struct Orden { std::function<void()> hacer, deshacer; };

int main() {
    int x = 0;
    Orden mover{[&] { x += 5; }, [&] { x -= 5; }};
    mover.hacer();
    mover.hacer();
    mover.deshacer();
    std::cout << x << "\\n";
}
\`\`\`

## predict Repetir la grabación
\`\`\`code
#include <functional>
#include <iostream>
#include <vector>

int main() {
    int n = 0;
    std::vector<std::function<void()>> cinta{[&] { n += 3; }, [&] { n *= 2; }, [&] { n += 1; }};
    for (int i = 0; i < 2; i++) for (auto& f : cinta) f();
    std::cout << n << "\\n";
}
\`\`\`
\`\`\`why
Primera vuelta: 3, 6, 7. Segunda: 10, 20, 21.
\`\`\`
## review La orden que miente
Señala las 2 líneas con problemas.
\`\`\`code
class Comprar : public Orden {
public:
    Comprar(Bolsa& b, int precio) : bolsa_(&b), precio_(precio) {}

    void hacer() override { bolsa_->oro -= precio_; }

    void deshacer() override { bolsa_->oro = precio_; }  !! Debe sumar lo gastado, no reemplazar todo el oro.

private:
    Bolsa* bolsa_;
    int precio_;
};

std::unique_ptr<Orden> crear() {
    Bolsa local{100};
    return std::make_unique<Comprar>(local, 5);  !! Guarda la dirección de una variable local, que muere al salir de la función.
}
\`\`\`
## write Todo o nada
\`ejecutar(ordenes)\`: ejecuta \`hacer\` en orden. Si una lanza, deshace las que ya hizo, en orden inverso, y vuelve a lanzar.
\`\`\`starter
#include <functional>
#include <stdexcept>
#include <string>
#include <vector>

struct Orden { std::function<void()> hacer, deshacer; };

void ejecutar(const std::vector<Orden>& ordenes) {
    for (const auto& o : ordenes) o.hacer();
}

std::string prueba(const std::string& letras) {
    std::string hoja = "_", rastro;
    std::vector<Orden> v;
    for (char c : letras) {
        v.push_back({[&hoja, c] { if (c == '!') throw std::runtime_error("tinta"); hoja += c; },
                     [&hoja, &rastro, c] { rastro += c; hoja.pop_back(); }});
    }
    try {
        ejecutar(v);
    } catch (const std::runtime_error&) {
        hoja += "error";
    }
    return hoja + rastro;
}
\`\`\`
\`\`\`solution
#include <cstddef>
#include <functional>
#include <stdexcept>
#include <string>
#include <vector>

struct Orden { std::function<void()> hacer, deshacer; };

void ejecutar(const std::vector<Orden>& ordenes) {
    std::size_t hechas = 0;
    try {
        for (; hechas < ordenes.size(); hechas++) ordenes[hechas].hacer();
    } catch (...) {
        while (hechas > 0) ordenes[--hechas].deshacer();
        throw;
    }
}

std::string prueba(const std::string& letras) {
    std::string hoja = "_", rastro;
    std::vector<Orden> v;
    for (char c : letras) {
        v.push_back({[&hoja, c] { if (c == '!') throw std::runtime_error("tinta"); hoja += c; },
                     [&hoja, &rastro, c] { rastro += c; hoja.pop_back(); }});
    }
    try {
        ejecutar(v);
    } catch (const std::runtime_error&) {
        hoja += "error";
    }
    return hoja + rastro;
}
\`\`\`
\`\`\`tests
prueba("abc") => "_abc"
prueba("ab!c") => "_errorba"
prueba("!") => "_error"
prueba("") => "_"
\`\`\`
\`\`\`hints
- Cuenta cuántas se completaron. Solo esas se deshacen.
- Atrapa cualquier cosa, deshace hacia atrás y vuelve a lanzar.
- \`catch (...) { while (hechas > 0) ...; throw; }\`
\`\`\`
\`\`\`mistakes
fail=2 && code~throw; | El orden inverso | Lo último que se hizo es lo primero que se deshace. | Recorre hacia atrás.
fail=3 | Se tragó el error | Quien llama tiene que enterarse. | Termina el \`catch\` con \`throw;\`.
\`\`\`
\`\`\`why
\`catch (...)\` atrapa todo sin saber qué es, y \`throw;\` lo devuelve intacto.
\`\`\`

# Jefe: La clase dios | jefe
Una sola clase controla toda la fábrica. Hay que partirla sin que deje de funcionar.

## boss Desarmar al gigante
\`Juego(vida, reglas, avisar, almacen)\`: \`reglas\` es una función \`(vida, daño) -> vida\`, \`avisar\` recibe un texto y \`almacen\` es un \`Almacen&\`.
\`golpear(d)\` usa las reglas, avisa \`Vida: N\`, y si llega a 0 avisa \`Fin\` y guarda el 0 una sola vez. Un juego terminado ignora los golpes.
La clase no puede usar \`cout\`, archivos ni \`max\`.
\`\`\`starter
#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>

struct Almacen {
    virtual ~Almacen() = default;
    virtual void guardar(int vida) = 0;
};

class Juego {
public:
    void golpear(int d) {
        vida_ = std::max(0, vida_ - d);
        std::cout << "Vida: " << vida_ << "\\n";
    }

private:
    int vida_ = 10;
};

std::string prueba(const std::vector<int>& golpes, int armadura) {
    std::string s;
    struct Falso : Almacen {
        std::string& s;
        explicit Falso(std::string& x) : s(x) {}
        void guardar(int v) override { s += "[" + std::to_string(v) + "]"; }
    } falso(s);
    Juego j(10, [armadura](int v, int d) { return std::max(0, v - std::max(0, d - armadura)); },
            [&s](const std::string& t) { s += t + ";"; }, falso);
    for (int g : golpes) j.golpear(g);
    return s;
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <functional>
#include <string>
#include <utility>
#include <vector>

struct Almacen {
    virtual ~Almacen() = default;
    virtual void guardar(int vida) = 0;
};

class Juego {
public:
    using Reglas = std::function<int(int, int)>;
    using Avisar = std::function<void(const std::string&)>;

    Juego(int vida, Reglas reglas, Avisar avisar, Almacen& almacen)
        : vida_(vida), reglas_(std::move(reglas)), avisar_(std::move(avisar)), almacen_(almacen) {}

    void golpear(int d) {
        if (vida_ == 0) return;
        vida_ = reglas_(vida_, d);
        avisar_("Vida: " + std::to_string(vida_));
        if (vida_ > 0) return;
        avisar_("Fin");
        almacen_.guardar(vida_);
    }

private:
    int vida_;
    Reglas reglas_;
    Avisar avisar_;
    Almacen& almacen_;
};

std::string prueba(const std::vector<int>& golpes, int armadura) {
    std::string s;
    struct Falso : Almacen {
        std::string& s;
        explicit Falso(std::string& x) : s(x) {}
        void guardar(int v) override { s += "[" + std::to_string(v) + "]"; }
    } falso(s);
    Juego j(10, [armadura](int v, int d) { return std::max(0, v - std::max(0, d - armadura)); },
            [&s](const std::string& t) { s += t + ";"; }, falso);
    for (int g : golpes) j.golpear(g);
    return s;
}
\`\`\`
\`\`\`tests
prueba({4}, 0) => "Vida: 6;"
prueba({4, 9}, 0) => "Vida: 6;Vida: 0;Fin;[0]"
prueba({20, 5}, 0) => "Vida: 0;Fin;[0]"
prueba({4}, 3) => "Vida: 9;"
prueba({}, 0) => ""
\`\`\`
\`\`\`rules
forbid std::cout|ofstream :: La clase no escribe ni guarda por su cuenta: usa lo que recibe.
\`\`\`
\`\`\`hints
- El constructor recibe cuatro cosas, y todas se guardan en la lista de inicialización.
- \`golpear\` ya no sabe cómo se calcula ni dónde se guarda: solo decide cuándo.
- \`std::function<int(int, int)> reglas_;\`
\`\`\`
\`\`\`mistakes
err~no matching function|no matching constructor | El constructor cambió | Ahora recibe la vida y tres colaboradores. | \`Juego(int vida, Reglas reglas, Avisar avisar, Almacen& almacen)\`
fail=3 | Golpeaste a un caído | Después del final no debe haber más avisos. | Sal de \`golpear\` si la vida ya es 0.
\`\`\`
\`\`\`why
La prueba usa la clase sin pantalla y sin disco, porque ninguna de las dos está dentro.
\`\`\`
`,S=`# Dos hornos a la vez
\`std::jthread\` ejecuta una función en otro **hilo** y espera a que termine al destruirse. Con \`std::thread\` hay que llamar a \`join()\`.
En C++ los hilos corren de verdad a la vez, uno en cada núcleo.
\`\`\`example
#include <iostream>
#include <thread>

int main() {
    int a = 0, b = 0;
    {
        std::jthread uno([&] { a = 5; });
        std::jthread dos([&] { b = 7; });
    }
    std::cout << a + b << "\\n";
}
\`\`\`

## predict Esperar
\`\`\`code
#include <chrono>
#include <iostream>
#include <string>
#include <thread>

int main() {
    std::string s;
    std::thread h([&] {
        std::this_thread::sleep_for(std::chrono::milliseconds(20));
        s += "hilo ";
    });
    h.join();
    s += "principal";
    std::cout << s << "\\n";
}
\`\`\`
\`\`\`why
\`join\` está antes de escribir, así que el principal espera.
\`\`\`
## complete Pedir y recoger
\`\`\`code
#include <[[future]]>
#include <iostream>

int main() {
    auto resultado = std::async(std::launch::async, [] { return 6 * 7; });
    std::cout << resultado.[[get]]() << "\\n";
}
\`\`\`
## write Suma repartida
\`sumar(v, hilos)\`: reparte el vector entre varios hilos y devuelve el total. Cada hilo suma su trozo en su propia variable.
\`\`\`starter
#include <numeric>
#include <vector>

long long sumar(const std::vector<int>& v, int hilos) {
    return 0;
}

long long prueba(int n, int hilos) {
    std::vector<int> v(n);
    std::iota(v.begin(), v.end(), 1);
    return sumar(v, hilos);
}
\`\`\`
\`\`\`solution
#include <cstddef>
#include <numeric>
#include <thread>
#include <vector>

long long sumar(const std::vector<int>& v, int hilos) {
    std::vector<long long> parciales(hilos);
    {
        std::vector<std::jthread> grupo;
        for (int h = 0; h < hilos; h++) {
            grupo.emplace_back([&, h] {
                const auto desde = v.begin() + static_cast<std::ptrdiff_t>(v.size() * h / hilos);
                const auto hasta = v.begin() + static_cast<std::ptrdiff_t>(v.size() * (h + 1) / hilos);
                parciales[h] = std::accumulate(desde, hasta, 0LL);
            });
        }
    }
    return std::accumulate(parciales.begin(), parciales.end(), 0LL);
}

long long prueba(int n, int hilos) {
    std::vector<int> v(n);
    std::iota(v.begin(), v.end(), 1);
    return sumar(v, hilos);
}
\`\`\`
\`\`\`tests
prueba(10, 2) => 55
prueba(1000000, 4) => 500000500000
prueba(3, 8) => 6
prueba(0, 2) => 0
\`\`\`
\`\`\`rules
require thread|async :: Reparte el trabajo entre hilos.
\`\`\`
\`\`\`hints
- Si cada hilo escribe solo en su lugar, no hace falta ningún candado.
- El trozo \`h\` va de \`n * h / hilos\` a \`n * (h + 1) / hilos\`.
- Espera a todos antes de sumar los parciales.
\`\`\`
\`\`\`mistakes
code~\\[&\\] \\{ | El número de hilo cambió | \`[&]\` captura la variable del bucle, que sigue avanzando. | Captúrala por copia: \`[&, h]\`.
fail=2 | El total no cabe | Pasa de lo que guarda un \`int\`. | Acumula en \`long long\`, empezando en \`0LL\`.
\`\`\`
\`\`\`why
Los límites calculados así reparten bien, aunque no se divida exacto o sobren hilos.
\`\`\`

# El candado del reactor
Si dos hilos tocan lo mismo y uno escribe, hay una **carrera de datos**: en C++ es comportamiento indefinido.
\`std::mutex\` deja pasar a uno solo, y \`std::lock_guard\` lo suelta al salir. Para un solo número basta \`std::atomic<int>\`.
\`\`\`example
#include <atomic>
#include <iostream>
#include <thread>
#include <vector>

int main() {
    std::atomic<int> total = 0;
    {
        std::vector<std::jthread> h;
        for (int i = 0; i < 4; i++) h.emplace_back([&] { for (int j = 0; j < 10000; j++) total++; });
    }
    std::cout << total << "\\n";
}
\`\`\`

## predict La suma perdida
Los pasos de dos hilos se mezclaron así.
\`\`\`code
#include <iostream>

int main() {
    int oro = 10;
    int a = oro;
    int b = oro;
    oro = a + 5;
    oro = b + 1;
    std::cout << oro << "\\n";
}
\`\`\`
\`\`\`why
Los dos leyeron 10. El segundo escribió 11 y borró los 5 del primero.
\`\`\`
## parsons Una caja segura
\`\`\`code
#include <iostream>
#include <mutex>
class Caja {
    std::mutex m_;
    int oro_ = 0;
public:
    void meter(int n) {
        std::lock_guard candado(m_);
        oro_ += n;
    }
    int oro() { std::lock_guard candado(m_); return oro_; }
};
int main() { Caja c; c.meter(4); std::cout << c.oro() << "\\n"; }
\`\`\`
## fix El asiento vendido dos veces
\`Sala::vender()\` devuelve \`true\` si quedaba un asiento. Con varios hilos vende de más. Arréglala.
\`\`\`starter
#include <atomic>
#include <chrono>
#include <mutex>
#include <thread>
#include <vector>

class Sala {
public:
    explicit Sala(int n) : libres_(n) {}
    bool vender() {
        if (libres_ <= 0) return false;
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
        libres_--;
        return true;
    }
    int libres() const { return libres_; }

private:
    std::atomic<int> libres_;
};

int prueba(int asientos, int clientes) {
    Sala s(asientos);
    std::atomic<int> vendidos = 0;
    {
        std::vector<std::jthread> h;
        for (int i = 0; i < clientes; i++) h.emplace_back([&] { if (s.vender()) vendidos++; });
    }
    return vendidos * 100 + s.libres();
}
\`\`\`
\`\`\`solution
#include <atomic>
#include <chrono>
#include <mutex>
#include <thread>
#include <vector>

class Sala {
public:
    explicit Sala(int n) : libres_(n) {}
    bool vender() {
        std::lock_guard candado(m_);
        if (libres_ <= 0) return false;
        std::this_thread::sleep_for(std::chrono::milliseconds(1));
        libres_--;
        return true;
    }
    int libres() const {
        std::lock_guard candado(m_);
        return libres_;
    }

private:
    mutable std::mutex m_;
    int libres_;
};

int prueba(int asientos, int clientes) {
    Sala s(asientos);
    std::atomic<int> vendidos = 0;
    {
        std::vector<std::jthread> h;
        for (int i = 0; i < clientes; i++) h.emplace_back([&] { if (s.vender()) vendidos++; });
    }
    return vendidos * 100 + s.libres();
}
\`\`\`
\`\`\`tests
prueba(3, 20) => 300
prueba(10, 4) => 406
prueba(0, 5) => 0
\`\`\`
\`\`\`hints
- El número es atómico, pero preguntar y restar son dos pasos.
- Los dos deben ocurrir con el candado tomado.
- \`std::lock_guard candado(m_);\` como primera línea.
\`\`\`
\`\`\`mistakes
code~<= 0\\) return false;[\\s\\S]*lock_guard | El candado llegó tarde | Varios hilos ya pasaron la pregunta. | Tómalo antes del \`if\`.
code~std::mutex \\w+;\\s*std::lock_guard | Cada uno su candado | Un \`mutex\` local no detiene a nadie. | Hazlo miembro de la clase.
\`\`\`
\`\`\`why
\`atomic\` protege un paso. Para una decisión de varios pasos hace falta un \`mutex\`.
\`\`\`

# El buzón del reactor
Una **cola compartida** pasa trabajo de un hilo a otro. \`std::condition_variable\` deja dormir a un hilo hasta que haya algo.
Espera siempre con una condición: \`cv.wait(candado, [&] { return !cola.empty(); })\`, porque puede despertar sin motivo.
\`\`\`example
#include <condition_variable>
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    std::mutex m;
    std::condition_variable cv;
    bool listo = false;
    std::jthread h([&] {
        std::unique_lock l(m);
        cv.wait(l, [&] { return listo; });
        std::cout << "despierto\\n";
    });
    {
        std::lock_guard l(m);
        listo = true;
    }
    cv.notify_one();
}
\`\`\`

## predict Una vez para todos
\`\`\`code
#include <iostream>
#include <mutex>
#include <thread>
#include <vector>

int main() {
    std::once_flag una;
    int n = 0;
    {
        std::vector<std::jthread> h;
        for (int i = 0; i < 5; i++) h.emplace_back([&] { std::call_once(una, [&] { n++; }); });
    }
    std::cout << n << "\\n";
}
\`\`\`
\`\`\`why
\`call_once\` garantiza que el bloque corra una sola vez, sin importar cuántos hilos lleguen.
\`\`\`
## complete Despertar a todos
\`\`\`code
#include <condition_variable>
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    std::mutex m;
    std::[[condition_variable]] cv;
    bool abierto = false;
    int pasaron = 0;
    {
        auto paso = [&] { std::unique_lock l(m); cv.wait(l, [&] { return abierto; }); pasaron++; };
        std::jthread a(paso), b(paso);
        { std::lock_guard l(m); abierto = true; }
        cv.[[notify_all]]();
    }
    std::cout << pasaron << "\\n";
}
\`\`\`
## write Cola que espera
\`Cola<T>\`: \`meter(x)\`, \`sacar()\`, que espera hasta que haya algo y devuelve \`std::optional<T>\`, y \`cerrar()\`. Cerrada y vacía, \`sacar\` devuelve \`std::nullopt\`. Lo que ya estaba dentro se entrega igual.
\`\`\`starter
#include <atomic>
#include <optional>
#include <thread>
#include <vector>

template <class T>
class Cola {
};

long long prueba(int obreros, int n) {
    Cola<int> c;
    std::atomic<long long> total = 0;
    {
        std::vector<std::jthread> h;
        for (int i = 0; i < obreros; i++) h.emplace_back([&] { while (auto x = c.sacar()) total += *x; });
        for (int i = 1; i <= n; i++) c.meter(i);
        c.cerrar();
    }
    return total;
}
\`\`\`
\`\`\`solution
#include <atomic>
#include <condition_variable>
#include <mutex>
#include <optional>
#include <queue>
#include <thread>
#include <utility>
#include <vector>

template <class T>
class Cola {
public:
    void meter(T x) {
        {
            std::lock_guard l(m_);
            datos_.push(std::move(x));
        }
        cv_.notify_one();
    }

    std::optional<T> sacar() {
        std::unique_lock l(m_);
        cv_.wait(l, [this] { return cerrada_ || !datos_.empty(); });
        if (datos_.empty()) return std::nullopt;
        T x = std::move(datos_.front());
        datos_.pop();
        return x;
    }

    void cerrar() {
        {
            std::lock_guard l(m_);
            cerrada_ = true;
        }
        cv_.notify_all();
    }

private:
    std::mutex m_;
    std::condition_variable cv_;
    std::queue<T> datos_;
    bool cerrada_ = false;
};

long long prueba(int obreros, int n) {
    Cola<int> c;
    std::atomic<long long> total = 0;
    {
        std::vector<std::jthread> h;
        for (int i = 0; i < obreros; i++) h.emplace_back([&] { while (auto x = c.sacar()) total += *x; });
        for (int i = 1; i <= n; i++) c.meter(i);
        c.cerrar();
    }
    return total;
}
\`\`\`
\`\`\`tests
prueba(1, 3) => 6
prueba(4, 2000) => 2001000
prueba(3, 0) => 0
\`\`\`
\`\`\`hints
- Se espera a que haya algo o a que la cola esté cerrada.
- Al despertar, si sigue vacía, es que se cerró.
- \`cv_.wait(l, [this] { return cerrada_ || !datos_.empty(); });\`
\`\`\`
\`\`\`mistakes
code~cerrada_ = true;[\\s\\S]{0,40}notify_one | Solo despertó uno | Los demás obreros siguen dormidos para siempre. | Usa \`notify_all\` al cerrar.
fail=2 | Se perdió trabajo | Una cola cerrada todavía puede tener datos. | Entrega lo que quede antes de dar \`nullopt\`.
\`\`\`
\`\`\`why
Avisar después de soltar el candado evita despertar a un hilo para que choque con él.
\`\`\`

# Agua fría | respiro
Un **interbloqueo** ocurre cuando dos hilos esperan el candado del otro. \`std::scoped_lock(a, b)\` toma varios sin ese peligro.
Los mejores programas paralelos comparten poco: cada hilo con lo suyo, y se juntan al final.
Para encontrar carreras: \`-fsanitize=thread\`.
\`\`\`example
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    std::mutex a, b;
    int n = 0;
    {
        std::jthread x([&] { for (int i = 0; i < 500; i++) { std::scoped_lock l(a, b); n++; } });
        std::jthread y([&] { for (int i = 0; i < 500; i++) { std::scoped_lock l(b, a); n++; } });
    }
    std::cout << n << "\\n";
}
\`\`\`

## predict El candado ocupado
\`\`\`code
#include <iostream>
#include <mutex>
#include <thread>

int main() {
    std::mutex m;
    std::lock_guard l(m);
    bool pudo = true;
    std::thread([&] { pudo = m.try_lock(); }).join();
    std::cout << pudo << "\\n";
}
\`\`\`
\`\`\`why
El otro hilo no puede tomarlo y \`try_lock\` no espera: devuelve \`false\`.
\`\`\`
## review La transferencia peligrosa
Señala las 3 líneas con problemas.
\`\`\`code
bool transferir(Cuenta& de, Cuenta& a, int monto) {
    if (de.oro < monto) return false;  !! Se pregunta sin el candado: el oro puede cambiar antes de restar.
    de.m.lock();
    a.m.lock();  !! Si a la vez alguien transfiere al revés, cada uno espera al otro para siempre.
    de.oro -= monto;
    registrar(de, a, monto);  !! Si esto lanza una excepción, los candados quedan cerrados. Usa \`std::scoped_lock\`.
    a.oro += monto;
    a.m.unlock();
    de.m.unlock();
    return true;
}
\`\`\`
## write Transferir sin trabarse
\`transferir(de, a, monto)\`: devuelve \`false\` si no alcanza. Segura con muchos hilos cruzados, y sin trabarse nunca.
\`\`\`starter
#include <mutex>
#include <thread>
#include <vector>

struct Cuenta {
    explicit Cuenta(int n) : oro(n) {}
    std::mutex m;
    int oro;
};

bool transferir(Cuenta& de, Cuenta& a, int monto) {
    return false;
}

int prueba(int oro, int vueltas, int monto) {
    Cuenta a(oro), b(oro);
    bool alguna = transferir(a, b, monto);
    {
        std::vector<std::jthread> h;
        for (int i = 0; i < 4; i++) {
            h.emplace_back([&] { for (int j = 0; j < vueltas; j++) transferir(a, b, 1); });
            h.emplace_back([&] { for (int j = 0; j < vueltas; j++) transferir(b, a, 1); });
        }
    }
    return (a.oro + b.oro) * 100 + (a.oro >= 0 && b.oro >= 0) * 10 + alguna;
}
\`\`\`
\`\`\`solution
#include <mutex>
#include <thread>
#include <vector>

struct Cuenta {
    explicit Cuenta(int n) : oro(n) {}
    std::mutex m;
    int oro;
};

bool transferir(Cuenta& de, Cuenta& a, int monto) {
    std::scoped_lock candados(de.m, a.m);
    if (de.oro < monto) return false;
    de.oro -= monto;
    a.oro += monto;
    return true;
}

int prueba(int oro, int vueltas, int monto) {
    Cuenta a(oro), b(oro);
    bool alguna = transferir(a, b, monto);
    {
        std::vector<std::jthread> h;
        for (int i = 0; i < 4; i++) {
            h.emplace_back([&] { for (int j = 0; j < vueltas; j++) transferir(a, b, 1); });
            h.emplace_back([&] { for (int j = 0; j < vueltas; j++) transferir(b, a, 1); });
        }
    }
    return (a.oro + b.oro) * 100 + (a.oro >= 0 && b.oro >= 0) * 10 + alguna;
}
\`\`\`
\`\`\`tests
prueba(100, 5000, 5) => 20011
prueba(1, 2000, 9) => 210
prueba(50, 0, 50) => 10011
\`\`\`
\`\`\`hints
- Hacen falta los dos candados, y la pregunta va dentro.
- C++ ya sabe tomar varios sin trabarse.
- \`std::scoped_lock candados(de.m, a.m);\`
\`\`\`
\`\`\`mistakes
code~lock_guard[\\s\\S]*lock_guard | Abrazo mortal | Un hilo tiene A y espera B, y el otro tiene B y espera A. | Toma los dos a la vez con \`std::scoped_lock\`.
code~if \\(de\\.oro < monto\\)[\\s\\S]*scoped_lock | La pregunta quedó fuera | El oro puede cambiar entre medio. | Pregunta con los candados tomados.
\`\`\`
\`\`\`why
\`std::scoped_lock\` prueba, suelta y reintenta en otro orden hasta tenerlos todos.
\`\`\`

# La fuga silenciosa
\`std::jthread\` trae una forma de pedir que se detenga: \`std::stop_token\`. El hilo pregunta de vez en cuando si debe parar.
Nunca mates un hilo a la fuerza: pídele que termine y espéralo.
\`\`\`example
#include <iostream>
#include <stop_token>
#include <thread>

int main() {
    long long vueltas = 0;
    {
        std::jthread h([&](std::stop_token t) { while (!t.stop_requested()) vueltas++; });
        std::this_thread::sleep_for(std::chrono::milliseconds(5));
    }
    std::cout << (vueltas > 0) << "\\n";
}
\`\`\`

## predict Pedir que pare
\`\`\`code
#include <iostream>
#include <stop_token>

int main() {
    std::stop_source s;
    std::stop_token t = s.get_token();
    std::cout << t.stop_requested();
    s.request_stop();
    std::cout << t.stop_requested() << "\\n";
}
\`\`\`
\`\`\`why
La ficha ve la petición en cuanto se hace.
\`\`\`
## parsons Un trabajo que se cancela
\`\`\`code
#include <iostream>
#include <stop_token>
int contar(std::stop_token t, std::stop_source& s) {
    int n = 0;
    while (!t.stop_requested()) {
        n++;
        if (n == 5) s.request_stop();
    }
    return n;
}
int main() { std::stop_source s; std::cout << contar(s.get_token(), s) << "\\n"; }
\`\`\`
## write Paralelo para todos
\`paraTodos(n, hilos, f)\`: llama a \`f(i)\` para cada \`i\` de 0 a \`n - 1\`, repartido. Cada hilo toma el siguiente libre, porque unos tardan más que otros. Si alguna llamada lanza, espera a todos y vuelve a lanzar la primera excepción.
\`\`\`starter
#include <atomic>
#include <functional>
#include <stdexcept>
#include <vector>

void paraTodos(int n, int hilos, const std::function<void(int)>& f) {
    for (int i = 0; i < n; i++) f(i);
}

int prueba(int n, int hilos, int falla) {
    std::vector<std::atomic<int>> veces(n);
    try {
        paraTodos(n, hilos, [&](int i) {
            if (i == falla) throw std::runtime_error("grieta");
            veces[i]++;
        });
    } catch (const std::runtime_error&) {
        return -1;
    }
    int bien = 0;
    for (auto& v : veces) bien += v == 1;
    return bien;
}
\`\`\`
\`\`\`solution
#include <atomic>
#include <exception>
#include <functional>
#include <mutex>
#include <stdexcept>
#include <thread>
#include <vector>

void paraTodos(int n, int hilos, const std::function<void(int)>& f) {
    std::atomic<int> siguiente = 0;
    std::exception_ptr error;
    std::once_flag primera;
    {
        std::vector<std::jthread> grupo;
        for (int h = 0; h < hilos; h++) {
            grupo.emplace_back([&] {
                try {
                    for (int i = siguiente++; i < n; i = siguiente++) f(i);
                } catch (...) {
                    std::call_once(primera, [&] { error = std::current_exception(); });
                    siguiente = n;
                }
            });
        }
    }
    if (error) std::rethrow_exception(error);
}

int prueba(int n, int hilos, int falla) {
    std::vector<std::atomic<int>> veces(n);
    try {
        paraTodos(n, hilos, [&](int i) {
            if (i == falla) throw std::runtime_error("grieta");
            veces[i]++;
        });
    } catch (const std::runtime_error&) {
        return -1;
    }
    int bien = 0;
    for (auto& v : veces) bien += v == 1;
    return bien;
}
\`\`\`
\`\`\`tests
prueba(1000, 4, -1) => 1000
prueba(5, 8, -1) => 5
prueba(100, 4, 50) => -1
prueba(0, 2, -1) => 0
\`\`\`
\`\`\`rules
require thread|async :: Reparte el trabajo entre hilos.
\`\`\`
\`\`\`hints
- Un \`std::atomic<int>\` reparte números sin candado: \`i = siguiente++\`.
- Una excepción que sale de un hilo termina el programa. Atrápala dentro y guárdala.
- \`std::current_exception()\` la guarda y \`std::rethrow_exception\` la relanza.
\`\`\`
\`\`\`mistakes
err~terminate called | La excepción salió del hilo | Nadie de fuera puede atraparla ahí. | Rodea el trabajo de cada hilo con \`try\`.
fail=1 | Alguno se repitió o faltó | Preguntar y avanzar deben ser un solo paso. | Usa \`siguiente++\`, que devuelve y suma a la vez.
\`\`\`
\`\`\`why
Repartir de uno en uno equilibra la carga: quien acaba antes toma más.
\`\`\`

# Jefe: Partículas del reactor | jefe
El reactor simula miles de partículas entre varios obreros, y nadie puede perder ni una.

## boss El reactor
\`Reactor(particulas, obreros)\`: \`paso()\` mueve todas (\`pos += vel\`) repartidas entre los obreros, y vuelve cuando todas terminaron. Si una sale de 0 a 100, rebota: se queda en el borde y la velocidad cambia de signo.
Los hilos se crean una sola vez, en el constructor, y el destructor los termina.
\`\`\`starter
#include <atomic>
#include <thread>
#include <vector>

struct Particula { int pos, vel; };

class Reactor {
public:
    Reactor(std::vector<Particula> p, int obreros) : particulas(std::move(p)) {}
    void paso() {}
    std::vector<Particula> particulas;
};

std::vector<int> prueba(std::vector<Particula> p, int pasos, int obreros) {
    Reactor r(std::move(p), obreros);
    for (int i = 0; i < pasos; i++) r.paso();
    std::vector<int> s;
    for (const auto& x : r.particulas) { s.push_back(x.pos); s.push_back(x.vel); }
    return s;
}

long long muchas(int n, int pasos, int obreros) {
    long long t = 0;
    const auto s = prueba(std::vector<Particula>(n, {0, 1}), pasos, obreros);
    for (std::size_t i = 0; i < s.size(); i += 2) t += s[i];
    return t;
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <barrier>
#include <cstddef>
#include <thread>
#include <utility>
#include <vector>

struct Particula { int pos, vel; };

class Reactor {
public:
    Reactor(std::vector<Particula> p, int obreros)
        : particulas(std::move(p)), empezar_(obreros + 1), terminar_(obreros + 1) {
        for (int i = 0; i < obreros; i++) {
            hilos_.emplace_back([this, i, obreros] {
                for (;;) {
                    empezar_.arrive_and_wait();
                    if (fin_) return;
                    const std::size_t n = particulas.size();
                    mover(n * i / obreros, n * (i + 1) / obreros);
                    terminar_.arrive_and_wait();
                }
            });
        }
    }

    ~Reactor() {
        fin_ = true;
        empezar_.arrive_and_wait();
    }

    Reactor(const Reactor&) = delete;
    Reactor& operator=(const Reactor&) = delete;

    void paso() {
        empezar_.arrive_and_wait();
        terminar_.arrive_and_wait();
    }

    std::vector<Particula> particulas;

private:
    void mover(std::size_t desde, std::size_t hasta) {
        for (std::size_t i = desde; i < hasta; i++) {
            auto& [pos, vel] = particulas[i];
            pos += vel;
            if (pos < 0 || pos > 100) {
                pos = std::clamp(pos, 0, 100);
                vel = -vel;
            }
        }
    }

    std::barrier<> empezar_, terminar_;
    bool fin_ = false;
    std::vector<std::jthread> hilos_;
};

std::vector<int> prueba(std::vector<Particula> p, int pasos, int obreros) {
    Reactor r(std::move(p), obreros);
    for (int i = 0; i < pasos; i++) r.paso();
    std::vector<int> s;
    for (const auto& x : r.particulas) { s.push_back(x.pos); s.push_back(x.vel); }
    return s;
}

long long muchas(int n, int pasos, int obreros) {
    long long t = 0;
    const auto s = prueba(std::vector<Particula>(n, {0, 1}), pasos, obreros);
    for (std::size_t i = 0; i < s.size(); i += 2) t += s[i];
    return t;
}
\`\`\`
\`\`\`tests
prueba({{0, 5}, {98, 3}}, 1, 2) => {5, 5, 100, -3}
prueba({{2, -5}}, 2, 3) => {5, 5}
prueba({}, 3, 2) => {}
muchas(20000, 100, 4) => 2000000
\`\`\`
\`\`\`rules
require thread :: Reparte el trabajo entre hilos.
\`\`\`
\`\`\`hints
- Cada obrero repite: esperar la señal, mover su trozo, avisar que acabó.
- \`std::barrier\` junta a todos en un punto. Dos bastan: una para empezar y otra para terminar.
- El destructor marca el final y da una última señal para que despierten.
\`\`\`
\`\`\`mistakes
code~void paso\\(\\) \\{[^}]*jthread | Un hilo nuevo en cada paso | Crear hilos cuesta más que mover unas pocas partículas. | Créalos en el constructor.
fail=1 | No esperaste a todos | \`paso\` debe volver cuando el último haya terminado. | Usa una segunda barrera.
\`\`\`
\`\`\`why
Cada partícula es de un solo obrero, y las barreras ordenan lo demás: no hay ni un candado.
\`\`\`
`,C=`# El taller de la ciudad
Un proyecto grande reparte su código: los \`.h\` anuncian y los \`.cpp\` definen. \`#pragma once\` evita incluir dos veces lo mismo.
**CMake** describe qué se construye, y genera los archivos para tu compilador.
\`\`\`example
#include <iostream>
#include <string>

int main() {
    const std::string cmake = R"(cmake_minimum_required(VERSION 3.25)
project(forja LANGUAGES CXX)
add_executable(forja main.cpp)
target_compile_features(forja PRIVATE cxx_std_20))";
    std::cout << cmake << "\\n";
}
\`\`\`

## predict Anunciar y definir
\`\`\`code
#include <iostream>

int filo(int n);

int main() { std::cout << filo(4) << "\\n"; }

int filo(int n) { return n * n; }
\`\`\`
\`\`\`why
La primera línea anuncia la función, y con eso basta para usarla. La definición puede venir después, incluso en otro archivo.
\`\`\`
## complete Un espacio propio
\`\`\`code
#include <iostream>

[[namespace]] forja {
int calor() { return 900; }
}

int main() { std::cout << forja[[::]]calor() << "\\n"; }
\`\`\`
## write ¿Es compatible?
\`cumple(version, regla)\`: la regla trae condiciones separadas por comas: \`>=1.2,<2.0\`. Operadores \`>=\`, \`<=\`, \`<\`, \`>\`, \`==\`. \`1.2\` y \`1.2.0\` son iguales.
\`\`\`starter
#include <string>

bool cumple(const std::string& version, const std::string& regla) {
    return version >= regla;
}
\`\`\`
\`\`\`solution
#include <array>
#include <compare>
#include <cstddef>
#include <sstream>
#include <string>

std::array<int, 4> partes(const std::string& version) {
    std::array<int, 4> p{};
    std::istringstream entrada(version);
    std::string numero;
    for (std::size_t i = 0; i < p.size() && std::getline(entrada, numero, '.'); i++) p[i] = std::stoi(numero);
    return p;
}

bool cumple(const std::string& version, const std::string& regla) {
    std::istringstream entrada(regla);
    std::string condicion;
    while (std::getline(entrada, condicion, ',')) {
        const auto numero = condicion.find_first_of("0123456789");
        const std::string signo = condicion.substr(0, numero);
        const auto orden = partes(version) <=> partes(condicion.substr(numero));
        const bool igual = orden == 0 && signo.find('=') != std::string::npos;
        const bool mayor = orden > 0 && signo[0] == '>';
        const bool menor = orden < 0 && signo[0] == '<';
        if (!igual && !mayor && !menor) return false;
    }
    return true;
}
\`\`\`
\`\`\`tests
cumple("1.10.0", ">=1.9") => true
cumple("2.0", ">=1.2,<2.0") => false
cumple("1.2", "==1.2.0") => true
cumple("1.5", ">1.2,<=1.5") => true
cumple("1.3", "==1.2") => false
\`\`\`
\`\`\`hints
- Convierte cada versión en una lista de números del mismo largo.
- Los \`std::array\` y \`std::vector\` ya saben compararse en orden.
- Separa el signo de los números con \`find_first_of("0123456789")\`.
\`\`\`
\`\`\`mistakes
fail=1 | 1.10 es mayor que 1.9 | Como textos, \`"1.10"\` va antes. | Compara números.
fail=3 | Faltan los ceros | \`{1, 2}\` y \`{1, 2, 0}\` no son iguales. | Usa un \`std::array\` que empiece en ceros.
\`\`\`
\`\`\`why
\`<=>\` compara una vez y contesta las tres preguntas: menor, igual o mayor.
\`\`\`

# La máquina del tiempo
**Git** guarda fotos del proyecto, llamadas *commits*. Cada una sabe cuál fue la anterior, y una **rama** es un nombre que apunta a una de ellas.
Commits pequeños, con un mensaje que diga por qué.
\`\`\`example
#include <iostream>
#include <map>

int main() {
    std::map<char, char> padre{{'c', 'b'}, {'b', 'a'}};
    char commit = 'c';
    std::cout << commit;
    while (padre.contains(commit)) std::cout << (commit = padre[commit]);
    std::cout << "\\n";
}
\`\`\`

## predict Dónde está la rama
\`\`\`code
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, char> ramas{{"main", 'a'}};
    ramas["idea"] = ramas["main"];
    ramas["idea"] = 'b';
    std::cout << ramas["main"] << ramas["idea"] << "\\n";
}
\`\`\`
\`\`\`why
Crear una rama copia una dirección. Avanzar una no mueve la otra.
\`\`\`
## parsons Contar commits
\`\`\`code
#include <iostream>
#include <vector>
int main() {
    std::vector<int> padre{-1, 0, 1, 1};
    int commit = 3, n = 0;
    while (commit != -1) {
        n++;
        commit = padre[commit];
    }
    std::cout << n << "\\n";
}
\`\`\`
## write El antepasado común
\`comun(padres, a, b)\`: \`padres[c]\` es la lista de padres de cada commit (una unión tiene dos). Devuelve el común más cercano a \`a\`, contando pasos, o \`""\`. Un commit es antepasado de sí mismo.
\`\`\`starter
#include <map>
#include <string>
#include <vector>

using Historia = std::map<std::string, std::vector<std::string>>;

std::string comun(const Historia& padres, const std::string& a, const std::string& b) {
    return "";
}

const Historia H{{"a", {}}, {"b", {"a"}}, {"c", {"b"}}, {"d", {"b"}}, {"m", {"c", "d"}}, {"e", {"d"}}, {"z", {}}};
\`\`\`
\`\`\`solution
#include <algorithm>
#include <cstddef>
#include <map>
#include <string>
#include <vector>

using Historia = std::map<std::string, std::vector<std::string>>;

std::vector<std::string> recorrer(const Historia& padres, const std::string& inicio) {
    std::vector<std::string> cola{inicio};
    for (std::size_t i = 0; i < cola.size(); i++) {
        for (const auto& p : padres.at(std::string(cola[i]))) {
            if (std::ranges::find(cola, p) == cola.end()) cola.push_back(p);
        }
    }
    return cola;
}

std::string comun(const Historia& padres, const std::string& a, const std::string& b) {
    const auto deB = recorrer(padres, b);
    for (const auto& c : recorrer(padres, a)) {
        if (std::ranges::find(deB, c) != deB.end()) return c;
    }
    return "";
}

const Historia H{{"a", {}}, {"b", {"a"}}, {"c", {"b"}}, {"d", {"b"}}, {"m", {"c", "d"}}, {"e", {"d"}}, {"z", {}}};
\`\`\`
\`\`\`tests
comun(H, "c", "d") => "b"
comun(H, "m", "e") => "d"
comun(H, "c", "c") => "c"
comun(H, "c", "z") => ""
comun(H, "m", "c") => "c"
\`\`\`
\`\`\`hints
- La historia es un grafo: recórrelo por capas.
- Junta los antepasados de \`b\` y busca el primero de \`a\` que esté ahí.
- Un vector que crece mientras lo recorres por índice sirve de cola.
\`\`\`
\`\`\`mistakes
fail=2 | Una unión tiene dos padres | Si solo sigues el primero te pierdes la otra rama. | Recorre toda la lista.
code~for \\(const auto& \\w+ : cola\\)|for \\(auto& \\w+ : cola\\) | El vector se mudó | Al crecer durante el recorrido, el bucle lee memoria vieja. | Recorre por índice.
\`\`\`
\`\`\`why
Es lo que hace \`git merge-base\` antes de unir dos ramas.
\`\`\`

# Medir antes de tocar
Nunca optimices a ojo: mide. \`std::chrono::steady_clock\` mide un trozo, y un **profiler** como \`perf\` o el de Visual Studio dice dónde se va el tiempo.
Compila con \`-O2\` para medir. Sin optimizar, las medidas engañan.
\`\`\`example
#include <chrono>
#include <iostream>

int main() {
    const auto inicio = std::chrono::steady_clock::now();
    volatile int n = 0;
    for (int i = 0; i < 100000; i++) n = n + 1;
    const auto tardo = std::chrono::steady_clock::now() - inicio;
    std::cout << (tardo < std::chrono::seconds(1)) << "\\n";
}
\`\`\`

## predict Cuánto se gana
De 100 ms, 80 se van en \`dibujar\` y 20 en \`leer\`.
\`\`\`code
#include <iostream>

int main() {
    int dibujar = 80, leer = 20;
    std::cout << dibujar + leer / 10 << " " << dibujar / 2 + leer << "\\n";
}
\`\`\`
\`\`\`why
Hacer \`leer\` diez veces más rápido ahorra 18. Partir \`dibujar\` a la mitad ahorra 40.
\`\`\`
## complete Reservar antes
\`\`\`code
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v;
    v.[[reserve]](1000);
    const auto* antes = v.data();
    for (int i = 0; i < 1000; i++) v.push_back(i);
    std::cout << (antes == v.[[data]]()) << "\\n";
}
\`\`\`
## optimize El informe eterno
\`mejores(ventas)\`: recibe parejas \`{cliente, monto}\` y devuelve los tres clientes que más gastaron, y el menor número en empate. Es correcta y muy lenta.
\`\`\`starter
#include <algorithm>
#include <utility>
#include <vector>

using Venta = std::pair<int, int>;

std::vector<int> mejores(const std::vector<Venta>& ventas) {
    std::vector<std::pair<long long, int>> totales;
    for (auto [cliente, _] : ventas) {
        bool visto = false;
        for (auto t : totales) if (t.second == cliente) visto = true;
        if (visto) continue;
        long long suma = 0;
        for (auto [c, m] : ventas) if (c == cliente) suma += m;
        totales.push_back({-suma, cliente});
    }
    std::sort(totales.begin(), totales.end());
    std::vector<int> r;
    for (std::size_t i = 0; i < totales.size() && i < 3; i++) r.push_back(totales[i].second);
    return r;
}

std::vector<int> muchas(int n) {
    std::vector<Venta> v;
    for (int i = 0; i < n; i++) v.push_back({i % (n / 4), i});
    return mejores(v);
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <cstddef>
#include <unordered_map>
#include <utility>
#include <vector>

using Venta = std::pair<int, int>;

std::vector<int> mejores(const std::vector<Venta>& ventas) {
    std::unordered_map<int, long long> porCliente;
    for (const auto& [cliente, monto] : ventas) porCliente[cliente] += monto;
    std::vector<std::pair<long long, int>> totales;
    totales.reserve(porCliente.size());
    for (const auto& [cliente, total] : porCliente) totales.push_back({-total, cliente});
    const auto tres = std::min<std::size_t>(3, totales.size());
    std::partial_sort(totales.begin(), totales.begin() + static_cast<std::ptrdiff_t>(tres), totales.end());
    std::vector<int> r;
    for (std::size_t i = 0; i < tres; i++) r.push_back(totales[i].second);
    return r;
}

std::vector<int> muchas(int n) {
    std::vector<Venta> v;
    for (int i = 0; i < n; i++) v.push_back({i % (n / 4), i});
    return mejores(v);
}
\`\`\`
\`\`\`tests
mejores({{1, 5}, {2, 9}, {1, 6}}) => {1, 2}
mejores({}) => {}
mejores({{4, 1}, {3, 1}, {2, 1}, {1, 1}}) => {1, 2, 3}
? muchas(400000) => {99999, 99998, 99997}
\`\`\`
\`\`\`hints
- Cuenta cuántas veces se recorre la lista de ventas.
- Un solo recorrido basta si guardas el total de cada cliente.
- \`porCliente[cliente] += monto;\` con un \`std::unordered_map\`.
\`\`\`
\`\`\`mistakes
fail=3 | El empate | Con el mismo total va antes el número menor. | Ordena por \`{-total, cliente}\`.
* | Todavía tarda | Hay un bucle dentro de otro sobre las mismas ventas. | Acumula en un mapa mientras lees.
\`\`\`
\`\`\`why
De \`clientes × ventas\` a un recorrido. \`partial_sort\` ordena solo los tres que hacen falta.
\`\`\`

# La biblioteca de la ciudad | respiro
El procesador lee la memoria por bloques de unos 64 bytes. Recorrer datos **seguidos** es muchísimo más rápido que saltar.
Por eso \`std::vector\` suele ganar a \`std::list\`, y por eso conviene recorrer una matriz por filas.
\`\`\`example
#include <iostream>

struct Mala { char a; double b; char c; };
struct Buena { double b; char a; char c; };

int main() { std::cout << (sizeof(Mala) > sizeof(Buena)) << "\\n"; }
\`\`\`

## predict El hueco
\`\`\`code
#include <cstdint>
#include <iostream>

struct P {
    std::uint8_t color;
    std::uint32_t id;
};

int main() { std::cout << sizeof(P) << "\\n"; }
\`\`\`
\`\`\`why
\`id\` debe empezar en un múltiplo de 4, así que hay 3 bytes de relleno: 1 + 3 + 4.
\`\`\`
## complete Arreglos separados
Guardar cada campo en su propio vector ayuda cuando solo se recorre uno.
\`\`\`code
#include <iostream>
#include <vector>

struct Particulas {
    std::[[vector]]<float> x, y, vida;
};

int main() {
    Particulas p{{1, 2}, {3, 4}, {5, 6}};
    float total = 0;
    for (float v : p.[[vida]]) total += v;
    std::cout << total << "\\n";
}
\`\`\`
## write La caché en miniatura
\`fallos(dirs, porBloque, bloques)\`: simula una caché. Cada dirección cae en el bloque \`dir / porBloque\`. Si ese bloque está en la caché, es un acierto. Si no, es un fallo y se trae. Caben \`bloques\`, y al llenarse sale el que lleva más tiempo sin usarse.
Devuelve los fallos. Las pruebas recorren una matriz por filas y por columnas.
\`\`\`starter
#include <vector>

int fallos(const std::vector<int>& dirs, int porBloque, int bloques) {
    return static_cast<int>(dirs.size());
}

int matriz(int n, bool porFilas) {
    std::vector<int> dirs;
    for (int a = 0; a < n; a++)
        for (int b = 0; b < n; b++) dirs.push_back(porFilas ? a * n + b : b * n + a);
    return fallos(dirs, 16, 8);
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <deque>
#include <vector>

int fallos(const std::vector<int>& dirs, int porBloque, int bloques) {
    std::deque<int> cache;
    int total = 0;
    for (int dir : dirs) {
        const int bloque = dir / porBloque;
        const auto it = std::ranges::find(cache, bloque);
        if (it != cache.end()) {
            cache.erase(it);
        } else {
            total++;
            if (static_cast<int>(cache.size()) == bloques) cache.pop_front();
        }
        cache.push_back(bloque);
    }
    return total;
}

int matriz(int n, bool porFilas) {
    std::vector<int> dirs;
    for (int a = 0; a < n; a++)
        for (int b = 0; b < n; b++) dirs.push_back(porFilas ? a * n + b : b * n + a);
    return fallos(dirs, 16, 8);
}
\`\`\`
\`\`\`tests
fallos({0, 1, 2, 16, 0}, 16, 2) => 2
fallos({0, 16, 0, 32, 16}, 16, 2) => 4
fallos({}, 16, 4) => 0
matriz(64, true) => 256
matriz(64, false) => 4096
\`\`\`
\`\`\`hints
- Es la misma idea que una caché LRU: lo recién usado va al final.
- Un acierto también cambia el orden.
- Con un \`std::deque\`: quita el bloque si estaba, y vuelve a ponerlo al final.
\`\`\`
\`\`\`mistakes
fail=2 | Un acierto también cuenta como uso | El bloque 0 se acaba de usar, así que sale el 1. | Muévelo al final al acertar.
fail=1 | Direcciones, no bloques | 0, 1 y 2 caen en el mismo bloque. | Divide entre \`porBloque\`.
\`\`\`
\`\`\`why
Por filas hay 256 fallos y por columnas 4096: la misma suma, 16 veces más viajes a la memoria.
\`\`\`

# El correo de la ciudad
Una biblioteca se publica con una versión. Con **versionado semántico** (\`MAYOR.MENOR.PARCHE\`), subes el mayor si rompes algo.
Un constructor de proyectos ordena las tareas según de qué depende cada una, y rehace solo lo que cambió.
\`\`\`example
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> cambio{{"main.cpp", 5}, {"main.o", 3}};
    if (cambio["main.cpp"] > cambio["main.o"]) std::cout << "recompilar\\n";
}
\`\`\`

## predict Argumentos del programa
\`\`\`code
#include <iostream>
#include <string_view>
#include <vector>

int main() {
    std::vector<std::string_view> args{"forja", "--veces", "3"};
    for (std::size_t i = 1; i < args.size(); i++)
        if (args[i].starts_with("--")) std::cout << args[i].substr(2) << "=" << args[i + 1] << "\\n";
}
\`\`\`
\`\`\`why
El primer argumento es el nombre del programa. Los que empiezan con \`--\` son opciones.
\`\`\`
## parsons Una clave por archivo
\`\`\`code
#include <functional>
#include <iostream>
#include <string>
int main() {
    std::string antes = "int main() {}";
    std::string ahora = "int main() {}";
    std::hash<std::string> huella;
    bool igual = huella(antes) == huella(ahora);
    std::cout << (igual ? "sin cambios" : "recompilar") << "\\n";
}
\`\`\`
## write Orden de construcción
\`orden(deps)\`: cada tarea va después de las que necesita. Si hay varias listas, primero la menor por alfabeto. Con un ciclo, devuelve \`{"ciclo"}\`.
\`\`\`starter
#include <map>
#include <string>
#include <vector>

std::vector<std::string> orden(const std::map<std::string, std::vector<std::string>>& deps) {
    return {};
}
\`\`\`
\`\`\`solution
#include <functional>
#include <map>
#include <queue>
#include <string>
#include <vector>

std::vector<std::string> orden(const std::map<std::string, std::vector<std::string>>& deps) {
    std::map<std::string, std::size_t> faltan;
    std::map<std::string, std::vector<std::string>> esperan;
    std::priority_queue<std::string, std::vector<std::string>, std::greater<>> listas;
    for (const auto& [tarea, necesita] : deps) {
        faltan[tarea] = necesita.size();
        for (const auto& n : necesita) esperan[n].push_back(tarea);
        if (necesita.empty()) listas.push(tarea);
    }
    std::vector<std::string> salida;
    while (!listas.empty()) {
        salida.push_back(listas.top());
        listas.pop();
        for (const auto& t : esperan[salida.back()]) {
            if (--faltan[t] == 0) listas.push(t);
        }
    }
    if (salida.size() != deps.size()) return {"ciclo"};
    return salida;
}
\`\`\`
\`\`\`tests
orden({{"app", {"web", "log"}}, {"web", {"log"}}, {"log", {}}}) => {"log", "web", "app"}
orden({{"b", {}}, {"a", {}}}) => {"a", "b"}
orden({{"a", {"b"}}, {"b", {"a"}}}) => {"ciclo"}
orden({}) => {}
orden({{"a", {"z"}}, {"z", {}}, {"b", {}}}) => {"b", "z", "a"}
\`\`\`
\`\`\`hints
- Una tarea está lista cuando no le falta ninguna.
- Lleva la cuenta de cuántas le faltan a cada una, y réstala al terminar otra.
- Si al final salieron menos de las que había, hay un ciclo.
\`\`\`
\`\`\`mistakes
err~Segmentation | Un ciclo sin salida | La recursión sigue \`a → b → a\` para siempre. | Detecta que ninguna está lista.
fail=5 | El orden de las listas | Al principio \`b\` y \`z\` están listas, y \`b\` va primero. | Usa una cola de prioridad.
\`\`\`
\`\`\`why
Es el orden topológico que usan \`make\`, \`ninja\` y los instaladores.
\`\`\`

# Jefe: De 20 a 60 cuadros | jefe
El motor de la ciudad calcula choques a 20 cuadros por segundo. Hay que llegar a 60.

## boss Choques en la ciudad
\`choques(puntos, r)\`: cuántas parejas están a distancia \`r\` o menos. Es correcta, pero compara todos con todos.
Con 200 000 puntos debe terminar en menos de 2 segundos. Divide la ciudad en celdas de lado \`r\`: solo pueden chocar los de celdas vecinas.
\`\`\`starter
#include <cstddef>
#include <cstdint>
#include <vector>

struct Punto { int x, y; };

long long choques(const std::vector<Punto>& p, int r) {
    long long total = 0;
    for (std::size_t i = 0; i < p.size(); i++)
        for (std::size_t j = i + 1; j < p.size(); j++) {
            const long long dx = p[i].x - p[j].x, dy = p[i].y - p[j].y;
            if (dx * dx + dy * dy <= 1LL * r * r) total++;
        }
    return total;
}

long long ciudad(int n, int r) {
    std::vector<Punto> p;
    std::uint64_t s = 7;
    auto azar = [&s] { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return static_cast<int>(s % 20000); };
    for (int i = 0; i < n; i++) { const int x = azar(); p.push_back({x, azar()}); }
    return choques(p, r);
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <cstddef>
#include <cstdint>
#include <unordered_map>
#include <vector>

struct Punto { int x, y; };

long long choques(const std::vector<Punto>& p, int r) {
    const int lado = std::max(r, 1);
    const auto celda = [lado](int v) { return v >= 0 ? v / lado : (v - lado + 1) / lado; };
    const auto clave = [](int cx, int cy) {
        return static_cast<std::int64_t>(cx) * 4'294'967'296 + static_cast<std::uint32_t>(cy);
    };
    std::unordered_map<std::int64_t, std::vector<Punto>> celdas;
    celdas.reserve(p.size());
    long long total = 0;
    for (const Punto& a : p) {
        const int cx = celda(a.x), cy = celda(a.y);
        for (int vx = cx - 1; vx <= cx + 1; vx++)
            for (int vy = cy - 1; vy <= cy + 1; vy++) {
                const auto it = celdas.find(clave(vx, vy));
                if (it == celdas.end()) continue;
                for (const Punto& b : it->second) {
                    const long long dx = a.x - b.x, dy = a.y - b.y;
                    total += dx * dx + dy * dy <= 1LL * r * r;
                }
            }
        celdas[clave(cx, cy)].push_back(a);
    }
    return total;
}

long long ciudad(int n, int r) {
    std::vector<Punto> p;
    std::uint64_t s = 7;
    auto azar = [&s] { s ^= s << 13; s ^= s >> 7; s ^= s << 17; return static_cast<int>(s % 20000); };
    for (int i = 0; i < n; i++) { const int x = azar(); p.push_back({x, azar()}); }
    return choques(p, r);
}
\`\`\`
\`\`\`tests
choques({{0, 0}, {3, 4}, {10, 10}}, 5) => 1
choques({}, 5) => 0
choques({{1, 1}, {1, 1}, {1, 1}}, 0) => 3
choques({{-1, 0}, {1, 0}}, 2) => 1
? ciudad(200000, 20) => 62733
\`\`\`
\`\`\`hints
- La mayoría de las comparaciones son entre puntos que están lejísimos.
- Agrupa los puntos por celda. Un choque solo puede venir de las 9 celdas de alrededor.
- Agrega cada punto a su celda después de compararlo: así cada pareja se cuenta una vez.
\`\`\`
\`\`\`mistakes
err~Floating point|SIGFPE | Un radio de cero | No se puede dividir entre 0 para hallar la celda. | Usa \`std::max(r, 1)\` como lado.
fail=1 | Se contaron dos veces | Si comparas cada celda con todas sus vecinas, cada pareja sale dos veces. | Compara solo con los puntos que ya pasaron.
\`\`\`
\`\`\`why
De 20 mil millones de comparaciones a unas pocas por punto. Es la misma idea que usan los motores de física.
\`\`\`
`,w=`# Leer el código de otros
Una buena **revisión** busca primero lo que rompe: errores, seguridad, memoria y casos raros. Después la claridad. El estilo se lo deja a \`clang-format\`.
Señala el problema, explica por qué y propone una salida.
\`\`\`example
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<int, std::string> hallazgos{{3, "estilo: espacios"}, {1, "error: divide entre 0"}, {2, "claridad: nombre x"}};
    for (const auto& [prioridad, texto] : hallazgos) std::cout << texto << "\\n";
}
\`\`\`

## review El lector de mensajes
Señala las 3 líneas con problemas.
\`\`\`code
std::string leer(std::istream& entrada) {
    int largo;
    entrada >> largo;
    char* buffer = new char[largo];  !! Un \`largo\` negativo o enorme llega desde fuera sin revisar, y nadie libera esta memoria.
    entrada.read(buffer, largo);
    return std::string(buffer);  !! Sin \`largo\`, sigue leyendo hasta encontrar un cero: puede salirse del arreglo.
}

const char* nombre() {
    std::string n = "forja";
    return n.c_str();  !! \`n\` muere al salir: el puntero queda colgando.
}
\`\`\`
## review El caché de texturas
Señala las 2 líneas con problemas.
\`\`\`code
class Cache {
public:
    Textura& pedir(const std::string& ruta) {
        if (texturas_.count(ruta) == 0) {
            texturas_[ruta] = cargar(ruta);
        }
        return texturas_[ruta];
    }

    void limpiar() {
        for (auto it = texturas_.begin(); it != texturas_.end(); ++it) {
            if (it->second.sinUso()) texturas_.erase(it);  !! \`erase\` invalida \`it\`, y el \`++it\` lo usa. Haz \`it = erase(it)\` o usa \`std::erase_if\`.
        }
    }

    Cache operator=(Cache otra) { return otra; }  !! No asigna nada, y además copia todas las texturas. Quítalo: regla del cero.

private:
    std::unordered_map<std::string, Textura> texturas_;
};
\`\`\`
## write Un lector que no se deja engañar
\`leer(datos)\`: los mensajes vienen como \`largo:texto\`, uno tras otro: \`"4:hola2:ok"\` da \`{"hola", "ok"}\`.
Los datos vienen de fuera: si algo no cuadra (sin \`:\`, largo que no es número, negativo, de más de 1000, o más largo que lo que queda), devuelve \`std::nullopt\`.
\`\`\`starter
#include <optional>
#include <string>
#include <vector>

std::optional<std::vector<std::string>> leer(const std::string& datos) {
    std::vector<std::string> salida;
    std::size_t i = 0;
    while (i < datos.size()) {
        const auto dos = datos.find(':', i);
        const int largo = std::stoi(datos.substr(i, dos - i));
        salida.push_back(datos.substr(dos + 1, largo));
        i = dos + 1 + largo;
    }
    return salida;
}
\`\`\`
\`\`\`solution
#include <charconv>
#include <optional>
#include <string>
#include <string_view>
#include <vector>

std::optional<std::vector<std::string>> leer(const std::string& datos) {
    std::vector<std::string> salida;
    std::string_view resto = datos;
    while (!resto.empty()) {
        const auto dos = resto.find(':');
        if (dos == std::string_view::npos) return std::nullopt;
        int largo = 0;
        const char* fin = resto.data() + dos;
        const auto [hasta, error] = std::from_chars(resto.data(), fin, largo);
        if (error != std::errc{} || hasta != fin || largo < 0 || largo > 1000) return std::nullopt;
        resto.remove_prefix(dos + 1);
        if (static_cast<std::size_t>(largo) > resto.size()) return std::nullopt;
        salida.emplace_back(resto.substr(0, static_cast<std::size_t>(largo)));
        resto.remove_prefix(static_cast<std::size_t>(largo));
    }
    return salida;
}
\`\`\`
\`\`\`tests
leer("4:hola2:ok") => {"hola", "ok"}
leer("") => {}
leer("9:corto") => nullopt
leer("-1:x") => nullopt
leer("hola") => nullopt
leer("2x:ab") => nullopt
leer("99999999999:x") => nullopt
leer("3:a:b") => {"a:b"}
\`\`\`
\`\`\`hints
- Cada cosa que viene de fuera se comprueba antes de usarla.
- \`std::from_chars\` dice si pudo y hasta dónde leyó, sin lanzar excepciones.
- \`std::string_view\` con \`remove_prefix\` va comiendo lo que ya leíste.
\`\`\`
\`\`\`mistakes
err~invalid_argument|out_of_range | Una excepción que no esperabas | \`stoi\` lanza con textos raros y con números enormes. | Usa \`std::from_chars\`.
fail=3 | Aceptaste un mensaje cortado | Dice 9 y solo quedan 5 letras. \`substr\` lo recorta sin avisar. | Compara con lo que queda.
\`\`\`
\`\`\`why
Así se ven los lectores de red reales: la mitad del código son comprobaciones.
\`\`\`

# El plano general
La **arquitectura** decide qué depende de qué. Las reglas del juego no conocen la pantalla, la red ni el disco.
En C++ cada \`#include\` es una dependencia: menos inclusiones, compilaciones más rápidas. La técnica **pimpl** esconde los detalles en el \`.cpp\`.
\`\`\`example
#include <functional>
#include <iostream>
#include <string>

int cerrarVenta(int precio, const std::function<void(int)>& guardar, const std::function<void(std::string)>& avisar) {
    const int total = precio + precio / 10;
    guardar(total);
    avisar("vendido por " + std::to_string(total));
    return total;
}

int main() { cerrarVenta(100, [](int) {}, [](const std::string& t) { std::cout << t << "\\n"; }); }
\`\`\`

## predict Esconder el interior
\`\`\`code
#include <iostream>
#include <memory>

class Motor {
public:
    Motor();
    ~Motor();
    int fuerza() const;

private:
    struct Interior;
    std::unique_ptr<Interior> d_;
};

struct Motor::Interior { int n = 42; };
Motor::Motor() : d_(std::make_unique<Interior>()) {}
Motor::~Motor() = default;
int Motor::fuerza() const { return d_->n; }

int main() { std::cout << Motor().fuerza() << "\\n"; }
\`\`\`
\`\`\`why
Quien usa \`Motor\` solo ve que hay un \`Interior\`. Cambiarlo no obliga a recompilar a los demás.
\`\`\`
## review Capas mezcladas
Señala las 3 líneas con problemas.
\`\`\`code
#include <windows.h>  !! Las reglas del juego dependen de un sistema operativo.

class Combate {
public:
    int dano(int ataque, int defensa) const { return std::max(1, ataque - defensa); }

    int critico(int ataque) const {
        return std::rand() % 10 == 0 ? ataque * 2 : ataque;  !! El azar está escondido dentro. Recíbelo para poder probarlo.
    }

    void mostrar(int dano) const {
        Ventana::global().dibujar("-" + std::to_string(dano), Color::rojo);  !! Las reglas conocen la pantalla, y a través de una variable global.
    }
};
\`\`\`
## write Vigilar las capas
\`violaciones(nivel, usa)\`: \`nivel\` da la capa de cada módulo (0 es la más externa), y \`usa\` a quién incluye cada uno. Nadie puede usar un módulo más externo que él.
Devuelve los pares \`"quien>otro"\` que rompen la regla, en orden alfabético.
\`\`\`starter
#include <map>
#include <string>
#include <vector>

using Niveles = std::map<std::string, int>;
using Usos = std::map<std::string, std::vector<std::string>>;

std::vector<std::string> violaciones(const Niveles& nivel, const Usos& usa) {
    return {};
}

const Niveles N{{"pantalla", 0}, {"disco", 0}, {"casos", 1}, {"reglas", 2}};
\`\`\`
\`\`\`solution
#include <algorithm>
#include <map>
#include <string>
#include <vector>

using Niveles = std::map<std::string, int>;
using Usos = std::map<std::string, std::vector<std::string>>;

std::vector<std::string> violaciones(const Niveles& nivel, const Usos& usa) {
    std::vector<std::string> malas;
    for (const auto& [quien, otros] : usa) {
        for (const auto& otro : otros) {
            if (nivel.at(otro) < nivel.at(quien)) malas.push_back(quien + ">" + otro);
        }
    }
    std::sort(malas.begin(), malas.end());
    return malas;
}

const Niveles N{{"pantalla", 0}, {"disco", 0}, {"casos", 1}, {"reglas", 2}};
\`\`\`
\`\`\`tests
violaciones(N, {{"pantalla", {"casos"}}, {"casos", {"reglas"}}}) => {}
violaciones(N, {{"reglas", {"disco"}}, {"casos", {"pantalla"}}}) => {"casos>pantalla", "reglas>disco"}
violaciones(N, {{"pantalla", {"disco"}}}) => {}
violaciones(N, {}) => {}
\`\`\`
\`\`\`hints
- Una dependencia es mala si el nivel de destino es menor que el de origen.
- Recorre cada módulo y cada uno de los que usa.
- \`if (nivel.at(otro) < nivel.at(quien))\`
\`\`\`
\`\`\`mistakes
err~discards qualifiers|passing .const | [] quiere escribir | El mapa es constante. | Usa \`at\`.
fail=3 | Vecinos de la misma capa | Usar algo de la propia capa está permitido. | Compara con \`<\`, no con \`<=\`.
\`\`\`
\`\`\`why
Un test así, corriendo en cada cambio, cuida la arquitectura mejor que un documento.
\`\`\`

# Números que no fallan
Un \`double\` no guarda todos los decimales: \`0.1 + 0.2\` no es exactamente \`0.3\`. Para dinero, usa enteros en centavos.
El desbordamiento de un \`int\` es **comportamiento indefinido**. Comprueba antes de operar, no después.
\`\`\`example
#include <cmath>
#include <iostream>
#include <limits>

int main() {
    std::cout << (0.1 + 0.2 == 0.3) << (std::abs(0.1 + 0.2 - 0.3) < 1e-9) << "\\n";
    std::cout << std::numeric_limits<int>::max() << "\\n";
}
\`\`\`

## predict Preguntar antes
\`\`\`code
#include <iostream>
#include <limits>

bool cabe(int a, int b) { return b <= 0 || a <= std::numeric_limits<int>::max() - b; }

int main() { std::cout << cabe(2'000'000'000, 100) << cabe(2'000'000'000, 200'000'000) << "\\n"; }
\`\`\`
\`\`\`why
La cuenta se hace al revés, restando del máximo, para no desbordar al preguntar.
\`\`\`
## review El conversor
Señala las 2 líneas con problemas.
\`\`\`code
double total(const std::vector<double>& precios) {
    double suma = 0;
    for (double p : precios) suma += p;
    return suma;
}

bool pagado(double total, double recibido) {
    return total == recibido;  !! Comparar decimales con \`==\` falla por errores de redondeo. Usa centavos enteros.
}

int promedio(int a, int b) {
    return (a + b) / 2;  !! La suma puede pasar del límite de un \`int\`. Usa \`std::midpoint\`.
}
\`\`\`
## write Repartir la cuenta
\`repartir(centavos, personas)\`: reparte sin perder ni un centavo. Los primeros pagan uno más si no se divide exacto. Con 0 personas o menos, un vector vacío. \`centavos\` puede ser negativo, si es una devolución.
\`\`\`starter
#include <vector>

std::vector<int> repartir(int centavos, int personas) {
    return std::vector<int>(personas, centavos / personas);
}

long long suma(int centavos, int personas) {
    long long t = 0;
    for (int x : repartir(centavos, personas)) t += x;
    return t;
}
\`\`\`
\`\`\`solution
#include <vector>

std::vector<int> repartir(int centavos, int personas) {
    if (personas <= 0) return {};
    std::vector<int> partes(personas, centavos / personas);
    const int resto = centavos % personas;
    for (int i = 0; i < (resto < 0 ? -resto : resto); i++) partes[i] += resto < 0 ? -1 : 1;
    return partes;
}

long long suma(int centavos, int personas) {
    long long t = 0;
    for (int x : repartir(centavos, personas)) t += x;
    return t;
}
\`\`\`
\`\`\`tests
repartir(100, 3) => {34, 33, 33}
repartir(90, 3) => {30, 30, 30}
repartir(5, 0) => {}
repartir(-100, 3) => {-34, -33, -33}
suma(1000001, 7) => 1000001
repartir(2, 4) => {1, 1, 0, 0}
\`\`\`
\`\`\`hints
- La división da la parte común y el resto dice cuántos centavos sobran.
- Reparte el resto de uno en uno entre los primeros.
- En C++, \`-100 % 3\` es −1: el resto lleva el signo.
\`\`\`
\`\`\`mistakes
err~Floating point|SIGFPE | Dividir entre cero | Con 0 personas el programa se detiene. | Comprueba antes.
fail=4 | El signo del resto | \`-100 % 3\` es −1, y un bucle hasta −1 no corre. | Trata aparte los negativos.
\`\`\`
\`\`\`why
La suma de las partes siempre es el total. Vale la pena tener un test que diga exactamente eso.
\`\`\`

# La sala de té | respiro
Una buena **API** es difícil de usar mal. En C++ el tipo ayuda: \`Metros\` y \`Segundos\` no se confunden, y dos \`double\` sí.
\`explicit\` evita conversiones por accidente y \`[[nodiscard]]\` avisa si se ignora un resultado.
\`\`\`example
#include <chrono>
#include <iostream>

using namespace std::chrono_literals;

int main() {
    const auto espera = 2s + 500ms;
    std::cout << std::chrono::duration_cast<std::chrono::milliseconds>(espera).count() << "\\n";
}
\`\`\`

## predict Tipos que no se mezclan
\`\`\`code
#include <iostream>

struct Metros { double v; };
struct Segundos { double v; };

double velocidad(Metros m, Segundos s) { return m.v / s.v; }

int main() { std::cout << velocidad(Metros{100}, Segundos{8}) << "\\n"; }
\`\`\`
\`\`\`why
Al revés no compilaría. Con dos \`double\` el error pasaría sin que nadie lo notara.
\`\`\`
## complete Difícil de ignorar
\`\`\`code
#include <iostream>
#include <string>

enum class Estado { bien, lleno };

class Caja {
public:
    [[explicit]] Caja(int limite) : limite_(limite) {}
    Estado meter(int n) { return n > limite_ ? Estado::[[lleno]] : Estado::bien; }

private:
    int limite_;
};

int main() { std::cout << (Caja(3).meter(9) == Estado::lleno) << "\\n"; }
\`\`\`
## write Constructor paso a paso
\`Consulta\` arma un texto: \`Consulta("heroes").donde("nivel > 3").donde("vivo").orden("nombre").limite(5).texto()\` da \`heroes WHERE nivel > 3 AND vivo ORDER BY nombre LIMIT 5\`.
Todo es opcional menos la tabla. \`limite\` con 0 o menos lanza \`std::invalid_argument\`. El orden de las llamadas no cambia el resultado.
\`\`\`starter
#include <stdexcept>
#include <string>

class Consulta {
};

std::string prueba(int caso) {
    try {
        if (caso == 1) return Consulta("heroes").texto();
        if (caso == 2) return Consulta("heroes").donde("nivel > 3").donde("vivo").orden("nombre").limite(5).texto();
        if (caso == 3) return Consulta("h").limite(1).orden("x").donde("a").texto();
        return Consulta("h").limite(0).texto();
    } catch (const std::invalid_argument&) {
        return "invalido";
    }
}
\`\`\`
\`\`\`solution
#include <optional>
#include <stdexcept>
#include <string>
#include <utility>

class Consulta {
public:
    explicit Consulta(std::string tabla) : tabla_(std::move(tabla)) {}

    Consulta& donde(const std::string& condicion) {
        donde_ += (donde_.empty() ? " WHERE " : " AND ") + condicion;
        return *this;
    }

    Consulta& orden(const std::string& campo) {
        orden_ = " ORDER BY " + campo;
        return *this;
    }

    Consulta& limite(int n) {
        if (n <= 0) throw std::invalid_argument("el límite debe ser mayor que 0");
        limite_ = " LIMIT " + std::to_string(n);
        return *this;
    }

    [[nodiscard]] std::string texto() const { return tabla_ + donde_ + orden_ + limite_; }

private:
    std::string tabla_, donde_, orden_, limite_;
};

std::string prueba(int caso) {
    try {
        if (caso == 1) return Consulta("heroes").texto();
        if (caso == 2) return Consulta("heroes").donde("nivel > 3").donde("vivo").orden("nombre").limite(5).texto();
        if (caso == 3) return Consulta("h").limite(1).orden("x").donde("a").texto();
        return Consulta("h").limite(0).texto();
    } catch (const std::invalid_argument&) {
        return "invalido";
    }
}
\`\`\`
\`\`\`tests
prueba(1) => "heroes"
prueba(2) => "heroes WHERE nivel > 3 AND vivo ORDER BY nombre LIMIT 5"
prueba(3) => "h WHERE a ORDER BY x LIMIT 1"
prueba(4) => "invalido"
\`\`\`
\`\`\`hints
- Guarda cada parte por separado y júntalas al final, siempre en el mismo orden.
- Para encadenar, cada método devuelve \`*this\`.
- La primera condición lleva \`WHERE\` y las demás \`AND\`.
\`\`\`
\`\`\`mistakes
fail=3 | El orden de las llamadas | Si vas pegando el texto, sale en el orden en que te llamaron. | Guarda cada parte en su propio miembro.
code~Consulta (donde|orden|limite)\\( | Copias en cada paso | Funciona, pero copia todo el objeto. | Devuelve \`Consulta&\`.
\`\`\`
\`\`\`why
El error salta al llamar a \`limite(0)\`, donde está el fallo, y no más tarde.
\`\`\`

# Decidir y dejar escrito
Un senior decide con información incompleta y deja escrito por qué: el contexto, las opciones, la elección y lo que se paga. Ese papel se llama **ADR**.
Las decisiones que cuestan poco cambiar se toman rápido. Las que cuestan mucho, despacio.
\`\`\`example
#include <iostream>
#include <string>

struct Adr { std::string contexto, decision, costo; };

int main() {
    const Adr a{"una sola maquina, 40 usuarios", "SQLite", "con varias maquinas habra que migrar"};
    std::cout << a.decision << " - " << a.costo << "\\n";
}
\`\`\`

## predict Pesar opciones
\`\`\`code
#include <iostream>

int main() {
    const int simple = 3, rapido = 1;
    const int a = simple * 4 + rapido * 1;
    const int b = simple * 2 + rapido * 5;
    std::cout << a << " " << b << " " << (a > b ? 'A' : 'B') << "\\n";
}
\`\`\`
\`\`\`why
A suma 13 y B suma 11. Con otros pesos ganaría B: por eso se escriben.
\`\`\`
## review El cambio de última hora
Señala las 3 líneas con problemas.
\`\`\`code
void guardarPartida(const Partida& p, const std::string& ruta) {
    std::ofstream archivo(ruta);  !! Borra la partida anterior antes de escribir la nueva. Si algo falla, se pierden las dos.
    archivo.write(reinterpret_cast<const char*>(&p), sizeof(p));  !! Escribe la memoria tal cual: si \`Partida\` tiene un \`std::string\`, guarda punteros. Y cambia con cada compilador.
    // Nadie revisa si se escribió bien.  !! El comentario reconoce el problema en vez de resolverlo: falta comprobar \`archivo\`.
}
\`\`\`
## write Guardar sin perder nada
\`guardar(disco, ruta, texto)\`: escribe primero en \`ruta + ".tmp"\` y, solo si salió bien, lo renombra encima. Si \`escribir\` falla, borra el temporal y devuelve \`false\`, y la partida anterior sigue ahí.
\`\`\`starter
#include <map>
#include <string>

struct Disco {
    std::map<std::string, std::string> archivos;
    int espacio = 100;
    bool escribir(const std::string& ruta, const std::string& t) {
        archivos[ruta] = t.substr(0, static_cast<std::size_t>(espacio));
        return static_cast<int>(t.size()) <= espacio;
    }
    void renombrar(const std::string& a, const std::string& b) { archivos[b] = archivos.at(a); archivos.erase(a); }
    void borrar(const std::string& a) { archivos.erase(a); }
};

bool guardar(Disco& disco, const std::string& ruta, const std::string& texto) {
    return disco.escribir(ruta, texto);
}

std::map<std::string, std::string> prueba(int espacio) {
    Disco d;
    guardar(d, "p.sav", "nivel 1");
    d.espacio = espacio;
    d.archivos["ok"] = guardar(d, "p.sav", "nivel 2") ? "si" : "no";
    return d.archivos;
}
\`\`\`
\`\`\`solution
#include <map>
#include <string>

struct Disco {
    std::map<std::string, std::string> archivos;
    int espacio = 100;
    bool escribir(const std::string& ruta, const std::string& t) {
        archivos[ruta] = t.substr(0, static_cast<std::size_t>(espacio));
        return static_cast<int>(t.size()) <= espacio;
    }
    void renombrar(const std::string& a, const std::string& b) { archivos[b] = archivos.at(a); archivos.erase(a); }
    void borrar(const std::string& a) { archivos.erase(a); }
};

bool guardar(Disco& disco, const std::string& ruta, const std::string& texto) {
    const std::string temporal = ruta + ".tmp";
    if (!disco.escribir(temporal, texto)) {
        disco.borrar(temporal);
        return false;
    }
    disco.renombrar(temporal, ruta);
    return true;
}

std::map<std::string, std::string> prueba(int espacio) {
    Disco d;
    guardar(d, "p.sav", "nivel 1");
    d.espacio = espacio;
    d.archivos["ok"] = guardar(d, "p.sav", "nivel 2") ? "si" : "no";
    return d.archivos;
}
\`\`\`
\`\`\`tests
prueba(100) => {"ok": "si", "p.sav": "nivel 2"}
prueba(3) => {"ok": "no", "p.sav": "nivel 1"}
prueba(0) => {"ok": "no", "p.sav": "nivel 1"}
\`\`\`
\`\`\`hints
- El archivo bueno no se toca hasta tener el nuevo completo.
- Escribe en otro lado, comprueba y entonces cambia el nombre.
- \`const std::string temporal = ruta + ".tmp";\`
\`\`\`
\`\`\`mistakes
fail=2 && code~^(?![\\s\\S]*borrar\\(t) | Quedó basura | El temporal a medias sigue en el disco. | Bórralo cuando falle.
fail=2 | Se perdió la partida | Escribiste encima de la buena. | Escribe en un temporal.
\`\`\`
\`\`\`why
Renombrar es un solo paso para el sistema: o está la vieja, o está la nueva, nunca media.
\`\`\`

# Jefe: El roguelike | jefe
El Consejo pide un juego completo: mapa, turnos, enemigos y partida guardada.

## project Roguelike de bolsillo
\`Juego(mapa)\`: \`@\` tú, \`g\` goblin (vida 2, daño 1), \`$\` oro, \`>\` salida, \`#\` muro, \`.\` suelo. Empiezas con 5 de vida.
\`turno(tecla)\`: \`w a s d\` mueven y \`.\` espera. Chocar con un goblin le quita 1. El oro se recoge al pisar. Después, cada goblin vivo (en orden de lectura) te golpea si está al lado, o da un paso hacia ti: horizontal si la distancia en x es mayor, si no vertical, y solo si la casilla está libre de muros y goblins.
\`estado()\` da \`"jugando 5 0"\`: resultado, vida y oro. El resultado es \`jugando\`, \`ganaste\` (al pisar \`>\`, sin turno enemigo) o \`perdiste\`. Un juego terminado no cambia.
\`guardar()\` da un texto y \`Juego::cargar(texto)\` lo restaura igual. \`dibujar()\` da las filas separadas por \`/\`.
\`\`\`starter
#include <string>
#include <vector>

class Juego {
public:
    explicit Juego(const std::vector<std::string>& mapa) : mapa_(mapa) {}

private:
    std::vector<std::string> mapa_;
};

std::string jugar(const std::vector<std::string>& mapa, const std::string& teclas, bool guardando = false) {
    Juego j(mapa);
    for (char t : teclas) {
        j.turno(t);
        if (guardando) j = Juego::cargar(j.guardar());
    }
    return j.estado() + " " + j.dibujar();
}
\`\`\`
\`\`\`solution
#include <algorithm>
#include <cstdlib>
#include <sstream>
#include <string>
#include <tuple>
#include <vector>

class Juego {
public:
    explicit Juego(const std::vector<std::string>& mapa) : fondo_(mapa) {
        for (int y = 0; y < static_cast<int>(fondo_.size()); y++) {
            for (int x = 0; x < static_cast<int>(fondo_[y].size()); x++) {
                char& c = fondo_[y][x];
                if (c == '@') heroe_ = {x, y, 5};
                else if (c == 'g') goblins_.push_back({x, y, 2});
                else continue;
                c = '.';
            }
        }
    }

    void turno(char tecla) {
        if (resultado_ != "jugando") return;
        switch (tecla) {
            case 'w': mover(0, -1); break;
            case 'a': mover(-1, 0); break;
            case 's': mover(0, 1); break;
            case 'd': mover(1, 0); break;
            default: break;
        }
        if (resultado_ == "jugando") enemigos();
    }

    std::string estado() const {
        return resultado_ + " " + std::to_string(heroe_.vida) + " " + std::to_string(oro_);
    }

    std::string dibujar() const {
        auto filas = fondo_;
        for (const Ser& g : goblins_) filas[g.y][g.x] = 'g';
        filas[heroe_.y][heroe_.x] = '@';
        std::string s;
        for (const auto& f : filas) s += (s.empty() ? "" : "/") + f;
        return s;
    }

    std::string guardar() const {
        std::ostringstream s;
        s << resultado_ << ' ' << oro_ << ' ' << heroe_.x << ' ' << heroe_.y << ' ' << heroe_.vida << ' '
          << goblins_.size();
        for (const Ser& g : goblins_) s << ' ' << g.x << ' ' << g.y << ' ' << g.vida;
        for (const auto& f : fondo_) s << ' ' << f;
        return s.str();
    }

    static Juego cargar(const std::string& texto) {
        Juego j({});
        std::istringstream s(texto);
        std::size_t n = 0;
        s >> j.resultado_ >> j.oro_ >> j.heroe_.x >> j.heroe_.y >> j.heroe_.vida >> n;
        for (Ser g{}; n > 0 && s >> g.x >> g.y >> g.vida; n--) j.goblins_.push_back(g);
        for (std::string f; s >> f;) j.fondo_.push_back(f);
        return j;
    }

private:
    struct Ser { int x, y, vida; };

    bool muro(int x, int y) const {
        const bool dentro = y >= 0 && y < static_cast<int>(fondo_.size()) && x >= 0 &&
                            x < static_cast<int>(fondo_[y].size());
        return !dentro || fondo_[y][x] == '#';
    }

    auto goblin(int x, int y) {
        return std::ranges::find_if(goblins_, [=](const Ser& g) { return g.x == x && g.y == y; });
    }

    void mover(int dx, int dy) {
        const int x = heroe_.x + dx, y = heroe_.y + dy;
        if (const auto g = goblin(x, y); g != goblins_.end()) {
            if (--g->vida == 0) goblins_.erase(g);
            return;
        }
        if (muro(x, y)) return;
        heroe_.x = x;
        heroe_.y = y;
        char& c = fondo_[y][x];
        if (c == '$') {
            oro_++;
            c = '.';
        } else if (c == '>') {
            resultado_ = "ganaste";
        }
    }

    void enemigos() {
        std::ranges::sort(goblins_, {}, [](const Ser& g) { return std::tuple(g.y, g.x); });
        for (Ser& g : goblins_) {
            const int dx = heroe_.x - g.x, dy = heroe_.y - g.y;
            if (std::abs(dx) + std::abs(dy) == 1) {
                if (--heroe_.vida == 0) {
                    resultado_ = "perdiste";
                    return;
                }
                continue;
            }
            const bool horizontal = std::abs(dx) > std::abs(dy);
            const int x = g.x + (horizontal ? (dx > 0) - (dx < 0) : 0);
            const int y = g.y + (horizontal ? 0 : (dy > 0) - (dy < 0));
            if (!muro(x, y) && goblin(x, y) == goblins_.end()) {
                g.x = x;
                g.y = y;
            }
        }
    }

    std::vector<std::string> fondo_;
    std::vector<Ser> goblins_;
    Ser heroe_{0, 0, 5};
    int oro_ = 0;
    std::string resultado_ = "jugando";
};

std::string jugar(const std::vector<std::string>& mapa, const std::string& teclas, bool guardando = false) {
    Juego j(mapa);
    for (char t : teclas) {
        j.turno(t);
        if (guardando) j = Juego::cargar(j.guardar());
    }
    return j.estado() + " " + j.dibujar();
}
\`\`\`
\`\`\`tests
jugar({"@.$>"}, "ddd") => "ganaste 5 1 ...@"
jugar({"@#."}, "d") => "jugando 5 0 @#."
jugar({"@..g"}, ".") => "jugando 5 0 @.g."
jugar({"@.g"}, "..") => "jugando 4 0 @g."
jugar({"@g>"}, "dddd") => "ganaste 4 0 ..@"
jugar({"@g"}, ".......") => "perdiste 0 0 @g"
jugar({"@..g", "...#"}, "s.", true) => "jugando 5 0 .g../@..#"
jugar({"@$.g", "...>"}, "dsdddd", true) => "ganaste 4 1 ..../...@"
? jugar({"#####", "#@gg#", "#####"}, ".") => "jugando 4 0 #####/#@gg#/#####"
\`\`\`
\`\`\`hints
- Separa el fondo (muros, oro, salida) de lo que se mueve (héroe y goblins).
- Divide el turno en dos: primero tú, y si sigues jugando, los goblins.
- Para guardar, escribe todo con espacios en un \`std::ostringstream\` y léelo en el mismo orden.
\`\`\`
\`\`\`mistakes
err~has no member|is not a member | Falta una pieza | La prueba usa \`turno\`, \`estado\`, \`dibujar\`, \`guardar\` y \`cargar\`. | Escribe las cinco, aunque empiecen vacías.
fail=6 | El caído siguió jugando | Con 0 de vida el juego termina. | Cambia el resultado y sal del turno.
fail=5 | Ganaste, pero te golpearon | Al pisar la salida el turno enemigo no ocurre. | Revisa el resultado antes de mover a los goblins.
\`\`\`
\`\`\`why
Datos simples y métodos pequeños: así un juego se puede guardar, probar y dibujar sin que una parte conozca a las otras.
\`\`\`
`,T='# Hola, aldea\nUn programa es una lista de órdenes. Python las sigue de arriba abajo, una por línea.\n`print()` escribe en la pantalla lo que pongas entre los paréntesis. Los textos van entre comillas.\nSi no pones comillas, Python busca algo con ese nombre, y no una frase.\n```example\nprint("Bienvenido al Gremio de Ingenieros")\nprint("Hoy reparamos la campana")\n```\n\n## predict El cartel de la entrada\n```code\nprint("Aldea Inicial")\nprint("Slimes: 3")\n```\n```why\nCada `print` escribe su texto y salta a la línea siguiente. Las comillas no salen: solo marcan dónde empieza y termina el texto.\n```\n## complete La campana muda\nCompleta las órdenes para que la campana suene dos veces.\n```code\n[[print]]("Ding")\nprint([["Dong"]])\n```\n## write Tu primer saludo\nHaz que el programa escriba dos líneas, exactamente así:\n`Hola, aldea`\n`Soy aprendiz`\n```starter\n# Escribe tus dos órdenes aquí\n```\n```solution\nprint("Hola, aldea")\nprint("Soy aprendiz")\n```\n```tests\n> => Hola, aldea\\nSoy aprendiz\n```\n```hints\n- La orden que escribe en la pantalla es `print`.\n- Necesitas una orden por cada línea.\n- La primera es `print("Hola, ...")`.\n```\n```mistakes\ncode~print\\((?!["\')]) && err~NameError|SyntaxError | Faltan las comillas | Sin comillas, Python cree que `Hola` es el nombre de algo guardado y no lo encuentra. | Rodea cada texto con comillas: `"Hola, aldea"`.\ncode~^print\\(.*\\)\\s*\\Z | Falta una línea | El programa solo tiene una orden, y cada `print` escribe una sola línea. | Agrega un segundo `print`.\n* | El texto no es idéntico | La computadora compara letra por letra: una mayúscula, una coma o un espacio distinto cambian el resultado. | Copia los dos textos tal como están en el enunciado.\n```\n```why\nDos órdenes, dos líneas. El orden del programa es el orden de la pantalla.\n```\n\n# Cofres con nombre\nUna **variable** es un cofre con etiqueta: guarda un valor para usarlo después.\n`oro = 50` guarda 50 en el cofre `oro`. El `=` no pregunta nada: guarda.\nSi guardas otra cosa en el mismo cofre, lo anterior se pierde.\n```example\noro = 50\nprint(oro)\noro = 80\nprint(oro)\n```\n\n## predict El cofre reemplazado\n```code\nvidas = 3\nvidas = 5\npociones = 2\nprint(vidas)\nprint(pociones)\n```\n```why\nLa segunda línea reemplaza el 3 por el 5. `pociones` es otro cofre y no cambia a los demás.\n```\n## parsons Ordena el inventario\nOrdena las líneas para que el programa escriba `12` y luego `7`.\n```code\nflechas = 12\nprint(flechas)\nflechas = 7\nprint(flechas)\n```\n## write El cartel del héroe\nGuarda `"Lía"` en `nombre` y `4` en `nivel`.\nDespués escribe el nombre en una línea y el nivel en la siguiente, usando las variables.\n```starter\nnombre = ""\nnivel = 0\n```\n```solution\nnombre = "Lía"\nnivel = 4\nprint(nombre)\nprint(nivel)\n```\n```tests\n> => Lía\\n4\n```\n```rules\nforbid print\\(\\s*["\'0-9] :: Escribe las variables, no los valores: `print(nombre)`.\n```\n```hints\n- El valor va a la derecha del `=` y el nombre del cofre a la izquierda.\n- Primero dos líneas que guardan, luego dos que escriben.\n- `print(nombre)` va sin comillas.\n```\n```mistakes\ncode~print\\("(nombre|nivel)"\\) | Con comillas es otra cosa | `"nombre"` es la palabra "nombre". Sin comillas es lo que hay dentro del cofre. | Quita las comillas dentro de `print`.\n* | El cofre sigue vacío | Los cofres empiezan con `""` y `0`. | Cambia esos valores por `"Lía"` y `4`.\n```\n```why\nUsar variables permite cambiar el héroe en un solo lugar.\n```\n\n# ¡Golpe al slime!\nPython calcula: `+` suma, `-` resta, `*` multiplica y `/` divide.\n`//` divide sin decimales y `%` da lo que sobra de la división.\nPrimero se resuelven `*` y `/`, y luego `+` y `-`. Los paréntesis van antes que todo.\n```example\nataque = 10\ndefensa = 4\nprint(ataque - defensa)\nprint(17 // 5)\nprint(17 % 5)\n```\n\n## predict El doble golpe\n```code\nataque = 6\ndefensa = 2\nprint(ataque * 2 - defensa)\nprint(ataque * (2 + defensa))\n```\n```why\nEn la primera, 6 × 2 = 12 y luego se resta 2. En la segunda, el paréntesis va antes: 2 + 2 = 4, y 6 × 4 = 24.\n```\n## complete Reparte las monedas\nHay 23 monedas para 4 aventureros. Escribe cuántas recibe cada uno y cuántas sobran.\n```code\nmonedas = 23\nprint(monedas [[//]] 4)\nprint(monedas [[%]] 4)\n```\n## write La vida que queda\nEl slime tiene 40 de vida. Tu espada hace 7 de daño y golpeas 3 veces.\nGuarda los tres números en variables y escribe la vida que le queda.\n```starter\nvida = 40\ndano = 7\ngolpes = 3\n```\n```solution\nvida = 40\ndano = 7\ngolpes = 3\nprint(vida - dano * golpes)\n```\n```tests\n> => 19\n```\n```rules\nforbid print\\(\\s*19 :: Deja que Python haga la cuenta con las variables.\n```\n```hints\n- Primero hace falta el daño total de los tres golpes.\n- La vida que queda es la vida menos ese total.\n- `print(vida - ... * golpes)`\n```\n```mistakes\ncode~\\(vida - dano\\) \\* golpes | El paréntesis cambió la cuenta | Así restas un golpe y luego multiplicas la vida por 3: sale 99. | Quita el paréntesis: `*` ya va antes que `-`.\n* | Falta multiplicar | Cada golpe quita `dano`, y hay `golpes` golpes. | El daño total es `dano * golpes`.\n```\n```why\n`*` se resuelve antes que `-`, así que no hace falta ningún paréntesis.\n```\n\n# Pociones en la balanza\nCada valor tiene un **tipo**. `3` es un entero (`int`), `2.5` tiene decimales (`float`) y `"3"` es texto (`str`).\n`"3" + "4"` pega textos y da `"34"`. Para sumar hay que convertir: `int("3") + int("4")` da `7`.\n`str()` convierte un número en texto y `float()` lo convierte en decimal.\n```example\npeso = "12"\nprint(peso + peso)\nprint(int(peso) + int(peso))\nprint(7 / 2)\n```\n\n## predict Texto o número\n```code\na = "5"\nb = 5\nprint(a * 3)\nprint(b * 3)\n```\n```why\nUn texto por 3 se repite tres veces. Un número por 3 se multiplica.\n```\n## complete La etiqueta del frasco\n```code\ngotas = 8\nprint("Gotas: " + [[str]](gotas))\ntotal = [[int]]("20") + gotas\nprint(total)\n```\n## fix La balanza rota\nLa balanza debe escribir `15`, pero escribe `105`. Arréglala.\n```starter\nizquierda = "10"\nderecha = "5"\nprint(izquierda + derecha)\n```\n```solution\nizquierda = "10"\nderecha = "5"\nprint(int(izquierda) + int(derecha))\n```\n```tests\n> => 15\n```\n```rules\nforbid print\\(\\s*15 :: Convierte los textos en números y deja que sumen.\n```\n```hints\n- `"10"` y `"5"` son textos, y el `+` entre textos los pega.\n- Hay que convertir los dos antes de sumarlos.\n- `int(izquierda) + ...`\n```\n```mistakes\nerr~TypeError | Solo convertiste uno | Python no sabe sumar un número con un texto. | Convierte los dos lados con `int()`.\ncode~int\\(izquierda \\+ derecha\\) | Convertiste tarde | Primero se pegan los textos en `"105"` y después se convierte ese resultado. | Pon un `int()` en cada variable, antes del `+`.\n```\n```why\n`int()` lee el texto y da el número que hay dentro. Solo entonces `+` suma.\n```\n\n# La taberna | respiro\nLos **f-strings** mezclan texto y variables. Pon una `f` antes de las comillas y los nombres entre llaves: `f"Hola, {nombre}"`.\nDentro de las llaves también caben cuentas: `f"{2 + 3} panes"`.\n```example\ncliente = "Bruno"\nsopas = 2\nprint(f"{cliente} pidió {sopas} sopas y paga {sopas * 5} monedas")\n```\n\n## predict La cuenta de la mesa\n```code\nmesa = 4\npanes = 3\nprint(f"Mesa {mesa}: {panes} panes")\nprint(f"Total: {panes * 2}")\n```\n```why\nLo que está entre llaves se cambia por su valor. La cuenta `panes * 2` se resuelve antes de escribirla.\n```\n## complete El menú del día\n```code\nplato = "guiso de hongos"\nprecio = 9\nprint([[f]]"Hoy hay {plato}")\nprint(f"Cuesta [[{precio}]] monedas")\n```\n## write El recibo\nCon las variables dadas, escribe exactamente: `Lía compró 3 pociones por 36 monedas`.\nEl total debe salir de una cuenta.\n```starter\nnombre = "Lía"\npociones = 3\nprecio = 12\n```\n```solution\nnombre = "Lía"\npociones = 3\nprecio = 12\nprint(f"{nombre} compró {pociones} pociones por {pociones * precio} monedas")\n```\n```tests\n> => Lía compró 3 pociones por 36 monedas\n```\n```rules\nforbid 36 :: Calcula el total con `pociones * precio`.\n```\n```hints\n- Un f-string deja poner variables dentro del texto.\n- Necesitas tres pares de llaves: nombre, pociones y total.\n- `f"{nombre} compró {pociones} ..."`\n```\n```mistakes\ncode~print\\("\\{ | Falta la f | Sin la `f`, las llaves son letras como cualquier otra. | Escribe la `f` pegada a las comillas: `f"..."`.\n* | Revisa el texto | Un espacio de más o de menos ya lo hace distinto. | Compáralo con el enunciado, sin mirar las llaves.\n```\n```why\nLas llaves aceptan cualquier expresión, también una multiplicación.\n```\n\n# El herrero pregunta\n`input()` espera a que alguien escriba y te da ese texto.\nSiempre llega como texto, aunque sean números. Si vas a calcular, conviértelo: `int(input())`.\nCada `input()` lee una línea.\n```example\nnombre = input()\nfilo = int(input())\nprint(f"{nombre}, tu espada tendrá {filo + 5} de filo")\n```\n```stdin\nLía\n20\n```\n\n## predict Dos líneas\nEl herrero recibe `7` y luego `3`.\n```code\na = input()\nb = input()\nprint(a + b)\n```\n```stdin\n7\n3\n```\n```why\n`input()` da textos, y el `+` entre textos los pega: `"7" + "3"` es `"73"`.\n```\n## parsons El encargo\nSe reciben un material y una cantidad. Ordena el programa.\n```code\nmaterial = input()\ncantidad = int(input())\ntotal = cantidad * 4\nprint(f"{material}: {total} lingotes")\n```\n```stdin\nhierro\n5\n```\n## write Precio de la armadura\nLee dos números, uno por línea: el peso en kilos y el precio por kilo.\nEscribe el precio total.\n```starter\npeso = input()\nprecio = input()\n```\n```solution\npeso = int(input())\nprecio = int(input())\nprint(peso * precio)\n```\n```tests\n> 10\\n3 => 30\n> 7\\n8 => 56\n> 0\\n50 => 0\n```\n```hints\n- `input()` da texto, y con texto no se multiplica.\n- Convierte los dos valores cuando los lees.\n- `peso = int(input())`\n```\n```mistakes\nerr~can\'t multiply | Dos textos no se multiplican | `input()` siempre entrega texto, también cuando escribes un número. | Usa `int(input())` en las dos líneas.\ncode~input\\(["\'] | El mensaje también cuenta | Lo que pones dentro de `input("...")` se escribe en la pantalla y se mezcla con tu respuesta. | Usa `input()` sin texto dentro.\n```\n```why\nConvertir en la misma línea en que se lee evita olvidarlo después.\n```\n\n# Ensayo: piezas del daño\nLos decimales se pueden redondear. `round(3.7)` da `4` e `int(3.7)` corta y da `3`.\nEn un f-string, `{x:.1f}` muestra un solo decimal.\n`max(a, b)` da el mayor de dos valores y `min(a, b)` el menor. Sirven para poner límites.\n```example\ngolpe = 7.86\nprint(int(golpe))\nprint(f"{golpe:.1f}")\nprint(max(1, 4 - 9))\n```\n\n## predict Límites\n```code\nvida = 5 - 12\nprint(max(0, vida))\nprint(min(100, 80 + 35))\n```\n```why\n`max(0, -7)` es 0: la vida nunca baja de cero. `min(100, 115)` es 100: nunca pasa del tope.\n```\n## complete Golpe crítico\nUn crítico multiplica el ataque por 1.5 y se corta sin decimales.\n```code\nataque = 15\ncritico = [[int]](ataque * 1.5)\nprint(f"Crítico: {[[critico]]}")\n```\n## write Daño mínimo\nLee el ataque y la defensa, uno por línea.\nEl daño es ataque menos defensa, pero **siempre es al menos 1**.\nEscribe el daño.\n```starter\nataque = int(input())\ndefensa = int(input())\n```\n```solution\nataque = int(input())\ndefensa = int(input())\nprint(max(1, ataque - defensa))\n```\n```tests\n> 10\\n4 => 6\n> 5\\n5 => 1\n> 3\\n20 => 1\n```\n```hints\n- Hay una función que se queda con el mayor de dos números.\n- El daño es el mayor entre 1 y la resta.\n- `max(1, ...)`\n```\n```mistakes\ncode~min\\( | min hace lo contrario | `min(1, 6)` se queda con el menor, así que el daño nunca pasaría de 1. | Usa `max`.\nfail=2 | El golpe no hizo nada | Con ataque 5 y defensa 5 la resta es 0, y el daño debe ser al menos 1. | Compara la resta con 1 usando `max`.\n```\n```why\n`max(1, ataque - defensa)` compara la cuenta con 1. Si la resta es menor, gana el 1.\n```\n\n# Jefe: Calculadora de daño | jefe\nLa máquina que calcula el daño del Gremio dejó de funcionar. Usa todo lo que aprendiste en la aldea.\n\n## boss Calculadora de daño\nLee cuatro líneas: nombre del héroe, ataque, defensa del enemigo y vida del enemigo.\nEl daño es `ataque * 2 - defensa`, y es al menos 1. La vida que queda no baja de 0.\nEscribe dos líneas:\n`Lía hace 14 de daño`\n`Vida restante: 6`\n```starter\nnombre = input()\n```\n```solution\nnombre = input()\nataque = int(input())\ndefensa = int(input())\nvida = int(input())\ndano = max(1, ataque * 2 - defensa)\nprint(f"{nombre} hace {dano} de daño")\nprint(f"Vida restante: {max(0, vida - dano)}")\n```\n```tests\n> Lía\\n10\\n6\\n20 => Lía hace 14 de daño\\nVida restante: 6\n> Bruno\\n3\\n50\\n10 => Bruno hace 1 de daño\\nVida restante: 9\n> Tomo\\n30\\n0\\n25 => Tomo hace 60 de daño\\nVida restante: 0\n```\n```hints\n- Lee los cuatro datos antes de calcular nada.\n- Guarda el daño en una variable: lo usas dos veces.\n- `dano = max(1, ataque * 2 - defensa)`\n```\n```mistakes\nfail=3 && code~Vida | La vida bajó de cero | Con 60 de daño y 25 de vida, la resta da -35. | Limita la vida con `max(0, ...)`.\nfail=2 | Falta el daño mínimo | Con mucha defensa la cuenta da negativo y el golpe curaría al enemigo. | Usa `max(1, ...)` en el daño.\n```\n```why\nEl daño se calcula una vez y se guarda. Así las dos líneas usan el mismo número.\n```\n',ne='# El desvío\n`if` ejecuta un bloque solo cuando la condición es cierta. El bloque lleva 4 espacios de sangría.\nLas comparaciones son `==` igual, `!=` distinto, `<`, `>`, `<=` y `>=`.\nLo que va sin sangría se ejecuta siempre.\n```example\nvida = 20\nif vida < 30:\n    print("¡Toma una poción!")\nprint("Sigues caminando")\n```\n\n## predict ¿Entra o no entra?\n```code\noro = 15\nif oro > 20:\n    print("Compras el mapa")\nprint("Sales de la tienda")\n```\n```why\n15 no es mayor que 20, así que el bloque con sangría se salta. La última línea no depende del `if`.\n```\n## complete El guardia\n```code\nnivel = 5\nif nivel [[>=]] 5[[:]]\n    print("Puedes pasar")\n```\n## write Alarma de vida\nLee la vida. Si es menor que 10, escribe `¡Peligro!`.\nDespués, siempre, escribe `Fin del turno`.\n```starter\nvida = int(input())\n```\n```solution\nvida = int(input())\nif vida < 10:\n    print("¡Peligro!")\nprint("Fin del turno")\n```\n```tests\n> 5 => ¡Peligro!\\nFin del turno\n> 50 => Fin del turno\n> 10 => Fin del turno\n```\n```hints\n- Solo una de las dos líneas depende de la vida.\n- La que depende va dentro del `if`, con 4 espacios. La otra va sin sangría.\n- `if vida < 10:`\n```\n```mistakes\nfail=3 && code~<= | El límite no entra | `<=` incluye el 10, y el enunciado dice "menor que 10". | Usa `<`.\nfail=2,3 | El final quedó dentro del if | Con sangría, `Fin del turno` solo aparece cuando hay peligro. | Quita los espacios de esa línea.\n```\n```why\nLa sangría decide qué pertenece al `if`.\n```\n\n# Dos caminos\n`else` se ejecuta cuando la condición es falsa. De los dos bloques, siempre corre exactamente uno.\n```example\nllave = False\nif llave:\n    print("Abres la puerta")\nelse:\n    print("Buscas otra entrada")\n```\n\n## predict Par o impar\n```code\npasos = 7\nif pasos % 2 == 0:\n    print("puente izquierdo")\nelse:\n    print("puente derecho")\n```\n```why\nEl resto de 7 entre 2 es 1, no 0. La condición es falsa y corre el `else`.\n```\n## parsons La puerta mágica\nOrdena el programa: con la palabra correcta se abre.\n```code\npalabra = input()\nif palabra == "luna":\n    print("Se abre")\nelse:\n    print("Sigue cerrada")\n```\n```stdin\nluna\n```\n## write ¿Alcanza el oro?\nLee el oro que tienes y el precio, uno por línea.\nSi alcanza, escribe `Comprado. Te quedan N` con lo que sobra.\nSi no, escribe `Te faltan N`.\n```starter\noro = int(input())\nprecio = int(input())\n```\n```solution\noro = int(input())\nprecio = int(input())\nif oro >= precio:\n    print(f"Comprado. Te quedan {oro - precio}")\nelse:\n    print(f"Te faltan {precio - oro}")\n```\n```tests\n> 50\\n30 => Comprado. Te quedan 20\n> 10\\n25 => Te faltan 15\n> 40\\n40 => Comprado. Te quedan 0\n```\n```hints\n- Hay dos finales posibles y siempre ocurre uno.\n- Compara el oro con el precio, y en cada rama resta en el orden correcto.\n- `if oro >= precio:`\n```\n```mistakes\nfail=3 | Con el dinero exacto también compras | Tener 40 y costar 40 alcanza, pero `>` lo deja fuera. | Usa `>=`.\nfail=2 | La resta salió al revés | Lo que falta es el precio menos el oro. Al revés da negativo. | Usa `precio - oro` en el `else`.\n```\n```why\n`>=` incluye el caso exacto, y cada rama resta en el sentido que le toca.\n```\n\n# Tres senderos\n`elif` prueba otra condición cuando la anterior fue falsa. Python revisa de arriba abajo y se queda con la primera que sea cierta.\nPor eso el orden importa: lo más exigente va primero.\n```example\npuntos = 75\nif puntos >= 90:\n    print("Oro")\nelif puntos >= 70:\n    print("Plata")\nelse:\n    print("Bronce")\n```\n\n## predict La primera que acierta\n```code\nfrio = 12\nif frio > 5:\n    print("capa")\nelif frio > 10:\n    print("abrigo")\nelse:\n    print("nada")\n```\n```why\n12 también es mayor que 10, pero Python ya se detuvo en `frio > 5`, que estaba antes.\n```\n## complete El peso de la mochila\n```code\nkilos = 18\nif kilos > 30:\n    print("No te mueves")\n[[elif]] kilos > 15:\n    print("Vas lento")\n[[else]]:\n    print("Vas ligero")\n```\n## fix El rango equivocado\nEl Gremio da `Maestro` desde 100 puntos, `Oficial` desde 50 y `Aprendiz` por debajo. Con 120 puntos dice `Oficial`. Arréglalo.\n```starter\npuntos = int(input())\nif puntos >= 50:\n    print("Oficial")\nelif puntos >= 100:\n    print("Maestro")\nelse:\n    print("Aprendiz")\n```\n```solution\npuntos = int(input())\nif puntos >= 100:\n    print("Maestro")\nelif puntos >= 50:\n    print("Oficial")\nelse:\n    print("Aprendiz")\n```\n```tests\n> 120 => Maestro\n> 50 => Oficial\n> 49 => Aprendiz\n> 100 => Maestro\n```\n```hints\n- Python se queda con la primera condición cierta.\n- 120 cumple las dos condiciones, así que hay que preguntar antes por la más alta.\n- `if puntos >= 100:`\n```\n```mistakes\nfail=1 | Maestro nunca llega | Todo el que tiene 100 también tiene 50, y esa pregunta va primero. | Cambia el orden de las dos condiciones.\nfail=4 | El 100 exacto se quedó fuera | "Desde 100" incluye el 100. | Usa `>=`.\n```\n```why\nDe mayor a menor, cada `elif` ya sabe que las condiciones anteriores fueron falsas.\n```\n\n# La hoguera | respiro\n`and` pide que las dos cosas sean ciertas, `or` pide al menos una y `not` da la vuelta.\nPython también entiende rangos: `10 <= x <= 20`.\n```example\nlena = True\nlluvia = False\nif lena and not lluvia:\n    print("Enciendes la hoguera")\n```\n\n## predict Y, o, no\n```code\nprint(True and False)\nprint(True or False)\nprint(not True)\n```\n```why\n`and` necesita las dos, `or` se conforma con una y `not` invierte.\n```\n## complete Cabe en el puente\nEl puente aguanta entre 10 y 80 kilos, incluidos los dos.\n```code\npeso = 80\nif 10 [[<=]] peso [[<=]] 80:\n    print("Cruzas")\n```\n## write Permiso de caza\nLee la edad y luego `si` o `no` según tenga licencia.\nEscribe `Permitido` si tiene 16 o más **y** licencia. Si no, escribe `Denegado`.\n```starter\nedad = int(input())\nlicencia = input()\n```\n```solution\nedad = int(input())\nlicencia = input()\nif edad >= 16 and licencia == "si":\n    print("Permitido")\nelse:\n    print("Denegado")\n```\n```tests\n> 20\\nsi => Permitido\n> 20\\nno => Denegado\n> 15\\nsi => Denegado\n> 16\\nsi => Permitido\n```\n```hints\n- Hacen falta las dos condiciones a la vez.\n- Une las comparaciones con `and`.\n- `if edad >= 16 and licencia == ...`\n```\n```mistakes\ncode~\\bor\\b | Con or basta una | `or` deja pasar a quien solo cumple una de las dos. | Usa `and`.\ncode~and licencia\\s*: | Un texto lleno siempre es cierto | `licencia` vale `"no"`, que es un texto, y Python lo toma como cierto. | Compara: `licencia == "si"`.\n```\n```why\nCada lado del `and` tiene que ser una comparación completa.\n```\n\n# El árbol que habla\n`match` compara un valor con varias opciones. Es más claro que muchos `elif` cuando solo miras si algo es igual.\n`case _` es lo que pasa si no coincide ninguna. Con `|` juntas varias opciones.\n```example\norden = "norte"\nmatch orden:\n    case "norte" | "sur":\n        print("Caminas")\n    case "dormir":\n        print("Acampas")\n    case _:\n        print("El árbol no te entiende")\n```\n\n## predict La respuesta del árbol\n```code\nfruta = "mora"\nmatch fruta:\n    case "manzana":\n        print("roja")\n    case "mora" | "uva":\n        print("morada")\n    case _:\n        print("rara")\n```\n```why\n`"mora"` coincide con la segunda opción y no se mira ninguna más.\n```\n## parsons Elementos\nOrdena las líneas.\n```code\nelemento = input()\nmatch elemento:\n    case "fuego":\n        print("Usa agua")\n    case _:\n        print("Usa la espada")\n```\n```stdin\nfuego\n```\n## write Órdenes del explorador\nLee una orden. `n` escribe `Norte`, `s` escribe `Sur`, `e` u `o` escriben `Camino cerrado`.\nCon cualquier otra cosa escribe `No entiendo`. Usa `match`.\n```starter\norden = input()\n```\n```solution\norden = input()\nmatch orden:\n    case "n":\n        print("Norte")\n    case "s":\n        print("Sur")\n    case "e" | "o":\n        print("Camino cerrado")\n    case _:\n        print("No entiendo")\n```\n```tests\n> n => Norte\n> s => Sur\n> o => Camino cerrado\n> e => Camino cerrado\n> volar => No entiendo\n```\n```rules\nrequire ^match :: Esta vez practica `match`.\n```\n```hints\n- Cada opción es un `case` con el texto entre comillas.\n- Dos opciones con el mismo resultado se unen con `|`.\n- `case "e" | "o":`\n```\n```mistakes\ncode~case "e" or "o" | or no une opciones | `"e" or "o"` vale `"e"`, y además `case` no lo acepta. | Usa la barra: `"e" | "o"`.\nfail=5 | Falta la opción de emergencia | Con `volar` no coincide ningún `case` y no se escribe nada. | Agrega `case _:` al final.\n```\n```why\n`case _` va al final porque acepta cualquier cosa.\n```\n\n# Jefe: Piedra, papel o tijera | jefe\nEl guardián del bosque solo deja pasar a quien le gane.\n\n## boss El guardián del bosque\nLee tu jugada y la del guardián: `piedra`, `papel` o `tijera`.\nEscribe `Empate`, `Ganas` o `Pierdes`.\nSi alguna jugada no existe, escribe `Jugada inválida`.\n```starter\ntu = input()\nguardian = input()\n```\n```solution\ntu = input()\nguardian = input()\nif tu not in ("piedra", "papel", "tijera") or guardian not in ("piedra", "papel", "tijera"):\n    print("Jugada inválida")\nelif tu == guardian:\n    print("Empate")\nelif (\n    (tu == "piedra" and guardian == "tijera")\n    or (tu == "papel" and guardian == "piedra")\n    or (tu == "tijera" and guardian == "papel")\n):\n    print("Ganas")\nelse:\n    print("Pierdes")\n```\n```tests\n> piedra\\ntijera => Ganas\n> papel\\npapel => Empate\n> tijera\\npiedra => Pierdes\n> papel\\npiedra => Ganas\n> tijera\\npapel => Ganas\n> lagarto\\nlagarto => Jugada inválida\n> piedra\\npapel => Pierdes\n```\n```hints\n- Descarta primero las jugadas que no existen y luego el empate.\n- Solo hay tres formas de ganar. Todo lo demás es perder.\n- `(tu == "piedra" and guardian == "tijera") or ...`\n```\n```mistakes\nfail=6 | Dos lagartos no empatan | La comparación de empate va antes que la de jugada válida. | Revisa primero que las dos jugadas existan.\nfail=4,5 | Faltan formas de ganar | El papel gana a la piedra y la tijera gana al papel. | Une las tres victorias con `or`.\n```\n```why\nEl orden ahorra trabajo: al llegar al `else` ya solo queda perder.\n```\n',E='# El remo\n`while` repite un bloque mientras la condición sea cierta. Algo dentro del bloque tiene que cambiar, o no termina nunca.\n`x += 1` es una forma corta de `x = x + 1`.\n```example\nmetros = 3\nwhile metros > 0:\n    print(f"Faltan {metros}")\n    metros -= 1\nprint("¡Llegaste!")\n```\n\n## predict Remadas\n```code\nfuerza = 10\nwhile fuerza > 4:\n    fuerza -= 3\nprint(fuerza)\n```\n```why\n10 baja a 7 y luego a 4. Con 4 la condición `4 > 4` es falsa y el bucle para.\n```\n## complete La olla que se llena\n```code\nagua = 0\nwhile agua [[<]] 3:\n    agua [[+=]] 1\n    print(agua)\n```\n## write Cuenta regresiva\nLee un número. Escribe la cuenta desde ese número hasta 1, uno por línea, y al final `¡Al agua!`.\nUsa `while`.\n```starter\nn = int(input())\n```\n```solution\nn = int(input())\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("¡Al agua!")\n```\n```tests\n> 3 => 3\\n2\\n1\\n¡Al agua!\n> 1 => 1\\n¡Al agua!\n> 0 => ¡Al agua!\n```\n```rules\nrequire \\bwhile\\b :: Resuélvelo con `while`.\n```\n```hints\n- El número tiene que bajar en cada vuelta.\n- Escribe, resta uno y vuelve a preguntar.\n- `while n > 0:`\n```\n```mistakes\ncode~>= 0 | Se coló el cero | Con `>= 0` el bucle da una vuelta más. | Usa `n > 0`.\ncode~while(?![\\s\\S]*(-=|n = n -)) | El número nunca cambia | Si `n` no baja, la condición es cierta para siempre. | Agrega `n -= 1` dentro del bucle.\n```\n```why\nCon 0 el bucle no llega a empezar, y eso es justo lo que se quiere.\n```\n\n# Piedras en fila\n`for` recorre algo elemento por elemento. `range(5)` da 0, 1, 2, 3, 4: cinco números, sin llegar al 5.\n`range(2, 6)` va del 2 al 5 y `range(0, 10, 2)` avanza de dos en dos.\n```example\nfor piedra in range(1, 4):\n    print(f"Saltas a la piedra {piedra}")\n```\n\n## predict Sin llegar al final\n```code\nfor i in range(2, 9, 3):\n    print(i)\n```\n```why\nEmpieza en 2 y suma 3: 2, 5, 8. El siguiente sería 11, que ya pasa del 9.\n```\n## parsons Saltos dobles\nOrdena el programa: suma los números pares del 2 al 6.\n```code\ntotal = 0\nfor salto in range(2, 7, 2):\n    total += salto\nprint(total)\n```\n## write La tabla del barquero\nLee un número `n` y escribe su tabla del 1 al 5 con este formato: `4 x 1 = 4`.\n```starter\nn = int(input())\n```\n```solution\nn = int(input())\nfor i in range(1, 6):\n    print(f"{n} x {i} = {n * i}")\n```\n```tests\n> 4 => 4 x 1 = 4\\n4 x 2 = 8\\n4 x 3 = 12\\n4 x 4 = 16\\n4 x 5 = 20\n> 1 => 1 x 1 = 1\\n1 x 2 = 2\\n1 x 3 = 3\\n1 x 4 = 4\\n1 x 5 = 5\n> 0 => 0 x 1 = 0\\n0 x 2 = 0\\n0 x 3 = 0\\n0 x 4 = 0\\n0 x 5 = 0\n```\n```hints\n- Son cinco líneas casi iguales: solo cambia un número.\n- Recorre del 1 al 5 y arma cada línea con un f-string.\n- `for i in range(1, 6):`\n```\n```mistakes\ncode~range\\(1, 5\\) | Falta la última fila | `range(1, 5)` se detiene en el 4. | Usa `range(1, 6)`.\ncode~range\\([56]\\) | Empezaste en cero | `range(5)` empieza en 0. | Dale también el inicio: `range(1, 6)`.\n```\n```why\nEl final de `range` no se incluye, por eso se pone uno más.\n```\n\n# El tesoro acumulado\nUn **acumulador** guarda un resultado que crece en cada vuelta. Se crea antes del bucle y se usa después.\nCon el mismo patrón se cuenta, se suma o se busca el mayor.\n```example\ntotal = 0\nfor monedas in [5, 8, 2]:\n    total += monedas\nprint(total)\n```\n\n## predict El mayor pez\n```code\nmayor = 0\nfor pez in [4, 9, 6]:\n    if pez > mayor:\n        mayor = pez\nprint(mayor)\n```\n```why\n`mayor` solo cambia cuando aparece uno más grande: 4, luego 9, y el 6 no lo supera.\n```\n## complete Contar los grandes\n```code\ngrandes = [[0]]\nfor pez in [12, 3, 15, 8]:\n    if pez > 10:\n        grandes [[+=]] 1\nprint(grandes)\n```\n## fix El cofre olvidadizo\nLee `n` y después `n` números. Debe escribir la suma, pero solo da el último número. Arréglalo.\n```starter\nn = int(input())\nfor i in range(n):\n    total = 0\n    total += int(input())\nprint(total)\n```\n```solution\nn = int(input())\ntotal = 0\nfor i in range(n):\n    total += int(input())\nprint(total)\n```\n```tests\n> 3\\n5\\n8\\n2 => 15\n> 1\\n7 => 7\n> 0 => 0\n```\n```hints\n- Mira cuántas veces se ejecuta `total = 0`.\n- El acumulador se crea una sola vez, antes del bucle.\n- `total = 0` va encima del `for`.\n```\n```mistakes\nerr~NameError | El cofre no existe | Con `n` igual a 0 el bucle no corre y `total` nunca se crea. | Crea `total = 0` antes del bucle.\nfail=1 | El total vuelve a cero | Cada vuelta borra lo que ya se había sumado. | Saca `total = 0` del bucle.\n```\n```why\nLo que debe sobrevivir de una vuelta a otra nace fuera del bucle.\n```\n\n# La corriente tranquila | respiro\n`break` sale del bucle en ese momento. `continue` salta a la siguiente vuelta.\n```example\nfor paso in range(1, 10):\n    if paso == 2:\n        continue\n    if paso == 5:\n        break\n    print(paso)\n```\n\n## predict Salta y para\n```code\nfor n in range(6):\n    if n % 2 == 1:\n        continue\n    if n == 4:\n        break\n    print(n)\n```\n```why\nLos impares se saltan. Con 4 el bucle termina antes de escribirlo: quedan 0 y 2.\n```\n## complete Hasta encontrar la llave\n```code\nfor cofre in ["vacío", "vacío", "llave", "vacío"]:\n    print(cofre)\n    if cofre == "llave":\n        [[break]]\n```\n## write Hasta que digas basta\nLee números, uno por línea, hasta que llegue un `0`. Escribe la suma de todos.\n```starter\ntotal = 0\n```\n```solution\ntotal = 0\nwhile True:\n    n = int(input())\n    if n == 0:\n        break\n    total += n\nprint(total)\n```\n```tests\n> 4\\n6\\n1\\n0 => 11\n> 0 => 0\n> -3\\n5\\n0\\n100 => 2\n```\n```hints\n- No sabes cuántos números vienen, así que `for` no encaja bien.\n- Repite siempre, y sal cuando leas un 0.\n- `while True:` y dentro un `break`.\n```\n```mistakes\nerr~EOFError | Leíste después del final | El programa siguió pidiendo números cuando ya no había. | Usa `break` en cuanto llegue el 0.\nfail=3 | Un negativo no es el final | Solo el 0 termina la lista. | Compara con `== 0`.\n```\n```why\n`while True` con `break` sirve cuando la salida se decide en medio de la vuelta.\n```\n\n# Remolinos dentro de remolinos\nUn bucle puede vivir dentro de otro. El de dentro da todas sus vueltas por cada vuelta del de fuera.\n`print(x, end="")` escribe sin saltar de línea.\n```example\nfor fila in range(2):\n    for columna in range(3):\n        print("~", end="")\n    print()\n```\n\n## predict Cuántas olas\n```code\nolas = 0\nfor i in range(3):\n    for j in range(4):\n        olas += 1\nprint(olas)\n```\n```why\nEl bucle de dentro da 4 vueltas por cada una de las 3 de fuera: 12.\n```\n## parsons El muelle\nOrdena las líneas para dibujar un muelle de 2 filas y 5 tablas.\n```code\nfor fila in range(2):\n    for tabla in range(5):\n        print("=", end="")\n    print()\n```\n## write La cascada\nLee `n` y dibuja una escalera de `#`: la primera línea tiene uno, la segunda dos, hasta llegar a `n`.\n```starter\nn = int(input())\n```\n```solution\nn = int(input())\nfor fila in range(1, n + 1):\n    print("#" * fila)\n```\n```tests\n> 3 => #\\n##\\n###\n> 1 => #\n> 5 => #\\n##\\n###\\n####\\n#####\n```\n```hints\n- La cantidad de `#` es el número de la línea.\n- Recorre del 1 a `n`, incluido. Un texto por un número se repite.\n- `for fila in range(1, n + 1):`\n```\n```mistakes\ncode~range\\(1, n\\) | Falta la última línea | `range(1, n)` se detiene antes de `n`. | Usa `n + 1`.\ncode~range\\(n\\) | Sobra una línea vacía | `range(n)` empieza en 0, y `"#" * 0` es una línea vacía. | Empieza en 1.\n```\n```why\n`"#" * fila` hace el trabajo del bucle de dentro.\n```\n\n# Jefe: Batalla en el río | jefe\nEl monstruo del río y tú se golpean por turnos.\n\n## boss Batalla por turnos\nLee cuatro líneas: tu vida, tu ataque, la vida del monstruo y su ataque.\nTú golpeas primero. Tras cada golpe tuyo escribe `Monstruo: V`, y tras cada golpe suyo `Tú: V`. La vida no baja de 0.\nCuando alguien llega a 0, el combate termina: escribe `Ganas` o `Pierdes`.\n```starter\nvida = int(input())\nataque = int(input())\nmonstruo = int(input())\ngarra = int(input())\n```\n```solution\nvida = int(input())\nataque = int(input())\nmonstruo = int(input())\ngarra = int(input())\nwhile True:\n    monstruo = max(0, monstruo - ataque)\n    print(f"Monstruo: {monstruo}")\n    if monstruo == 0:\n        print("Ganas")\n        break\n    vida = max(0, vida - garra)\n    print(f"Tú: {vida}")\n    if vida == 0:\n        print("Pierdes")\n        break\n```\n```tests\n> 20\\n6\\n15\\n5 => Monstruo: 9\\nTú: 15\\nMonstruo: 3\\nTú: 10\\nMonstruo: 0\\nGanas\n> 5\\n1\\n10\\n3 => Monstruo: 9\\nTú: 2\\nMonstruo: 8\\nTú: 0\\nPierdes\n> 1\\n50\\n50\\n99 => Monstruo: 0\\nGanas\n```\n```hints\n- No sabes cuántos turnos habrá: repite hasta que alguien caiga.\n- Dentro de cada vuelta: golpeas, revisas, te golpean, revisas.\n- `monstruo = max(0, monstruo - ataque)`\n```\n```mistakes\nfail=3 | Un monstruo vencido no golpea | Cuando su vida llega a 0 el combate ya terminó. | Revisa y usa `break` antes de su turno.\nfail=1,2 | Revisa los turnos | La vida se limita a 0 y se escribe después de cada golpe. | Usa `max(0, ...)` y un `print` tras cada resta.\n```\n```why\nRevisar después de cada golpe, y no al final de la vuelta, evita que alguien ataque estando fuera de combate.\n```\n',D='# El primer molde\nUna **función** es un molde: le das datos y te devuelve un resultado. Se crea con `def` y entrega con `return`.\nLos datos que recibe se llaman **parámetros**.\nCrear la función no la ejecuta. Se ejecuta cuando la llamas con paréntesis.\n```example\ndef doble(n):\n    return n * 2\n\nprint(doble(4))\nprint(doble(10) + 1)\n```\n\n## predict Llamar y esperar\n```code\ndef forjar(metal):\n    return metal + " afilado"\n\nprint("Empiezo")\nprint(forjar("hierro"))\n```\n```why\nLa función se crea arriba, pero su código corre cuando se la llama, después de `Empiezo`.\n```\n## complete El área del escudo\n```code\n[[def]] area(ancho, alto):\n    [[return]] ancho * alto\n\nprint(area(3, 5))\n```\n## write Golpe mínimo\nCompleta `calc_damage` para que **devuelva** `attack - defense`.\nEl daño es siempre al menos 1: ningún golpe cura al enemigo.\n```starter\ndef calc_damage(attack, defense):\n    pass\n```\n```solution\ndef calc_damage(attack, defense):\n    return max(1, attack - defense)\n```\n```tests\ncalc_damage(10, 4) => 6\ncalc_damage(5, 5) => 1\ncalc_damage(3, 20) => 1\n```\n```hints\n- Ya usaste una función que se queda con el mayor de dos números.\n- El resultado es el mayor entre 1 y la resta.\n- `return max(1, ...)`\n```\n```mistakes\ncode~print\\( && fail=1 | Imprimir no es devolver | `print` muestra el valor, pero la función entrega `None`. El juego necesita el número para restarlo a la vida del slime. | Usa `return`.\nfail=3 | El golpe curó al slime | Con ataque 3 y defensa 20 la resta es -17, y restar -17 a la vida le suma 17. | Limita el resultado con `max`.\n```\n```why\n`max(1, attack - defense)` compara la cuenta con 1 y se queda con el mayor.\n```\n\n# Moldes con costumbre\nUn parámetro puede tener un valor de costumbre: `def saludar(nombre, tono="amable")`. Si no lo das, se usa ese.\nTambién puedes nombrar los datos al llamar: `saludar("Lía", tono="serio")`. Así el orden no importa.\n```example\ndef espada(largo, metal="hierro"):\n    return f"Espada de {metal}, {largo} cm"\n\nprint(espada(80))\nprint(espada(95, metal="plata"))\n```\n\n## predict Con y sin\n```code\ndef curar(vida, puntos=10):\n    return vida + puntos\n\nprint(curar(5))\nprint(curar(5, 30))\n```\n```why\nLa primera llamada usa los 10 de costumbre. La segunda los cambia por 30.\n```\n## parsons El encargo del herrero\nOrdena el programa.\n```code\ndef precio(piezas, descuento=0):\n    total = piezas * 10\n    return total - descuento\nprint(precio(3, descuento=5))\n```\n## write Precio con propina\nEscribe `cobrar(precio, cantidad=1, propina=0)`: devuelve `precio * cantidad + propina`.\n```starter\ndef cobrar(precio):\n    return precio\n```\n```solution\ndef cobrar(precio, cantidad=1, propina=0):\n    return precio * cantidad + propina\n```\n```tests\ncobrar(10) => 10\ncobrar(10, 3) => 30\ncobrar(10, propina=2) => 12\ncobrar(5, 2, 1) => 11\n```\n```hints\n- Los valores de costumbre se escriben en la línea del `def`.\n- `cantidad` vale 1 y `propina` vale 0 si nadie los da.\n- `def cobrar(precio, cantidad=1, ...):`\n```\n```mistakes\nerr~unexpected keyword|takes 1 positional | Faltan parámetros | La función solo acepta el precio. | Agrega `cantidad=1` y `propina=0` a la lista de parámetros.\ncode~\\(cantidad \\+ propina\\) | La propina se multiplicó | El paréntesis suma antes de multiplicar. | Escribe `precio * cantidad + propina`.\n```\n```why\nCon valores de costumbre, la llamada más común queda corta y las demás siguen siendo posibles.\n```\n\n# Lo que pasa en el taller\nLo que creas dentro de una función vive solo ahí: es su **ámbito**. Fuera no existe.\nLos **type hints** anotan qué se espera: `def area(ancho: int, alto: int) -> int`. No cambian el programa, pero avisan a quien lo lee y al editor.\n```example\ndef mezclar(a: int, b: int) -> int:\n    total = a + b\n    return total\n\ntotal = 100\nprint(mezclar(2, 3))\nprint(total)\n```\n\n## predict Dos cajas con el mismo nombre\n```code\noro = 10\n\ndef gastar(oro):\n    oro = oro - 4\n    return oro\n\ngastar(oro)\nprint(oro)\n```\n```why\nEl `oro` de dentro es otro. La función devuelve 6, pero nadie guardó ese resultado, así que el de fuera sigue en 10.\n```\n## complete Anota los tipos\n```code\ndef repetir(texto: [[str]], veces: int) [[->]] str:\n    return texto * veces\n\nprint(repetir("clang ", 3))\n```\n## fix La función que no entrega\n`subir_nivel` debe devolver el nivel nuevo, pero devuelve `None`. Arréglala.\n```starter\ndef subir_nivel(nivel: int, puntos: int) -> int:\n    nuevo = nivel\n    if puntos >= 100:\n        nuevo = nivel + 1\n        return nuevo\n```\n```solution\ndef subir_nivel(nivel: int, puntos: int) -> int:\n    nuevo = nivel\n    if puntos >= 100:\n        nuevo = nivel + 1\n    return nuevo\n```\n```tests\nsubir_nivel(3, 100) => 4\nsubir_nivel(3, 99) => 3\nsubir_nivel(1, 0) => 1\n```\n```hints\n- Con 100 puntos funciona. ¿Qué pasa cuando no llegas?\n- El `return` está dentro del `if`, así que a veces no se alcanza.\n- Mueve `return nuevo` para que quede fuera del `if`.\n```\n```mistakes\nfail=2,3 | Un camino sin return | Cuando la condición es falsa, la función termina sin entregar nada, y eso es `None`. | Quita la sangría extra del `return`.\nfail=1 | Se perdió la subida | Con 100 puntos el nivel debe aumentar. | Conserva `nuevo = nivel + 1` dentro del `if`.\n```\n```why\nTodos los caminos llegan al mismo `return`.\n```\n\n# El banco de herramientas | respiro\nPython trae cajas de herramientas llamadas **módulos**. Se abren con `import`.\n`random` da números al azar. Con `random.seed(n)` el azar se repite siempre igual, y eso sirve para probar.\n```example\nimport math\n\nprint(math.sqrt(49))\nprint(math.floor(3.9))\n```\n\n## predict La raíz del problema\n```code\nimport math\n\nlado = math.sqrt(16)\nprint(int(lado) + 1)\n```\n```why\nLa raíz de 16 es 4.0. `int` le quita los decimales y luego se suma 1.\n```\n## complete Azar repetible\n```code\n[[import]] random\n\nrandom.[[seed]](7)\na = random.randint(1, 100)\nrandom.seed(7)\nprint(a == random.randint(1, 100))\n```\n## write La distancia al blanco\nCompleta `distancia(x1, y1, x2, y2)`: devuelve la distancia en línea recta, redondeada a 2 decimales.\nEs la raíz de la suma de los cuadrados de las diferencias.\n```starter\nimport math\n\ndef distancia(x1: float, y1: float, x2: float, y2: float) -> float:\n    return 0\n```\n```solution\nimport math\n\ndef distancia(x1: float, y1: float, x2: float, y2: float) -> float:\n    return round(math.hypot(x2 - x1, y2 - y1), 2)\n```\n```tests\ndistancia(0, 0, 3, 4) => 5.0\ndistancia(1, 1, 1, 1) => 0.0\ndistancia(0, 0, 1, 1) => 1.41\n```\n```hints\n- Es el teorema de Pitágoras con las diferencias de `x` y de `y`.\n- Resta, eleva al cuadrado, suma y saca la raíz. Al final, redondea.\n- `math.sqrt((x2 - x1) ** 2 + ...)`\n```\n```mistakes\nfail=3 && code~^(?![\\s\\S]*round) | Demasiados decimales | La raíz de 2 no termina nunca. | Usa `round(valor, 2)`.\ncode~\\^ | ^ no eleva | En Python `^` es otra operación. | Usa `** 2`.\n```\n```why\n`math.hypot` hace Pitágoras completo. Con `math.sqrt` también vale.\n```\n\n# Piezas que encajan\nUna función puede llamar a otra. Partir el trabajo en piezas pequeñas permite probar cada una por separado.\nUn buen nombre dice qué devuelve: `es_par` responde sí o no, `contar_votos` da un número.\n```example\ndef es_par(n: int) -> bool:\n    return n % 2 == 0\n\ndef describir(n: int) -> str:\n    return "par" if es_par(n) else "impar"\n\nprint(describir(8))\n```\n\n## predict Una dentro de otra\n```code\ndef suma(a, b):\n    return a + b\n\ndef doble(n):\n    return suma(n, n)\n\nprint(doble(suma(1, 2)))\n```\n```why\nPrimero se resuelve lo de dentro: `suma(1, 2)` es 3. Luego `doble(3)` suma 3 + 3.\n```\n## parsons El peso total\nOrdena las dos funciones y la llamada.\n```code\ndef peso_pieza(kilos):\n    return kilos * 2\ndef peso_total(a, b):\n    return peso_pieza(a) + peso_pieza(b)\nprint(peso_total(3, 4))\n```\n## write Años bisiestos del Gremio\nCompleta `es_bisiesto(year)`: es bisiesto si se divide entre 4, salvo los que se dividen entre 100, que solo lo son si se dividen entre 400.\nDespués completa `dias(year)`: 366 o 365.\n```starter\ndef es_bisiesto(year: int) -> bool:\n    return False\n\n\ndef dias(year: int) -> int:\n    return 365\n```\n```solution\ndef es_bisiesto(year: int) -> bool:\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\n\ndef dias(year: int) -> int:\n    return 366 if es_bisiesto(year) else 365\n```\n```tests\nes_bisiesto(2024) => True\nes_bisiesto(1900) => False\nes_bisiesto(2000) => True\ndias(2023) => 365\ndias(2024) => 366\n```\n```hints\n- "Se divide entre 4" es `year % 4 == 0`.\n- Hacen falta dos cosas: dividirse entre 4 y, además, no ser siglo o ser múltiplo de 400.\n- `year % 4 == 0 and (year % 100 != 0 or ...)`\n```\n```mistakes\nfail=2 | 1900 no fue bisiesto | Es múltiplo de 100 y no de 400. | Agrega la excepción de los siglos.\nfail=3 | 2000 sí lo fue | Los múltiplos de 400 son la excepción de la excepción. | Agrega `or year % 400 == 0`.\n```\n```why\n`dias` no repite la regla: le pregunta a `es_bisiesto`.\n```\n\n# Jefe: Generador de monstruos | jefe\nLa máquina que bautiza monstruos necesita tres piezas que trabajen juntas.\n\n## boss Nombres de monstruo\n`inicial(texto)` devuelve el texto con la primera letra en mayúscula (`texto.capitalize()` lo hace).\n`nombre(inicio, final)` une las dos partes y usa `inicial`.\n`titulo(inicio, final, nivel=1)` devuelve `Grumok` hasta el nivel 9, `Grumok el Feroz` desde 10 y `Grumok el Eterno` desde 50.\n```starter\ndef inicial(texto: str) -> str:\n    return texto\n```\n```solution\ndef inicial(texto: str) -> str:\n    return texto.capitalize()\n\n\ndef nombre(inicio: str, final: str) -> str:\n    return inicial(inicio + final)\n\n\ndef titulo(inicio: str, final: str, nivel: int = 1) -> str:\n    base = nombre(inicio, final)\n    if nivel >= 50:\n        return f"{base} el Eterno"\n    if nivel >= 10:\n        return f"{base} el Feroz"\n    return base\n```\n```tests\ninicial("slime") => \'Slime\'\nnombre("gru", "mok") => \'Grumok\'\ntitulo("gru", "mok") => \'Grumok\'\ntitulo("za", "rith", 10) => \'Zarith el Feroz\'\ntitulo("za", "rith", 50) => \'Zarith el Eterno\'\ntitulo("bo", "lo", nivel=9) => \'Bolo\'\n```\n```hints\n- Empieza por la pieza más pequeña y pruébala.\n- `nombre` pega las partes y se lo pasa a `inicial`. `titulo` empieza llamando a `nombre`.\n- `if nivel >= 50:` va antes que `if nivel >= 10:`\n```\n```mistakes\nerr~NameError | Falta una pieza | Una prueba llama a una función que todavía no existe. | Escribe las tres: `inicial`, `nombre` y `titulo`.\nfail=5 | El Eterno se quedó en Feroz | 50 también es mayor que 10, y esa pregunta va antes. | Pregunta primero por 50.\n```\n```why\nCada función hace una sola cosa y las de arriba se apoyan en las de abajo.\n```\n',O='# Una fila de puestos\nUna **lista** guarda valores en orden: `frutas = ["mora", "uva"]`.\nLa primera posición es la 0 y la última se puede pedir con -1. `append` agrega al final y `len` cuenta.\n```example\npuestos = ["pan", "queso"]\npuestos.append("miel")\nprint(puestos[0], puestos[-1], len(puestos))\n```\n\n## predict Contar desde cero\n```code\ngemas = ["rubí", "ópalo", "jade"]\ngemas[1] = "ámbar"\nprint(gemas[1])\nprint(gemas[len(gemas) - 1])\n```\n```why\nLa posición 1 es la segunda gema, que cambió a ámbar. `len` es 3, así que la última está en la 2.\n```\n## complete El puesto nuevo\n```code\npuestos = ["pan", "queso"]\npuestos.[[append]]("vino")\nfor puesto [[in]] puestos:\n    print(puesto)\n```\n## write Los más caros\nCompleta `caros(precios, limite)`: devuelve una lista nueva con los precios mayores que `limite`, en el mismo orden.\n```starter\ndef caros(precios: list[int], limite: int) -> list[int]:\n    pass\n```\n```solution\ndef caros(precios: list[int], limite: int) -> list[int]:\n    resultado = []\n    for precio in precios:\n        if precio > limite:\n            resultado.append(precio)\n    return resultado\n```\n```tests\ncaros([5, 20, 12, 3], 10) => [20, 12]\ncaros([1, 2], 10) => []\ncaros([], 5) => []\ncaros([10, 11], 10) => [11]\n```\n```hints\n- Hace falta una lista vacía que se va llenando.\n- Recorre los precios y agrega solo los que pasan el límite.\n- `resultado.append(precio)` dentro de un `if`.\n```\n```mistakes\ncode~= \\w+\\.append | append no devuelve la lista | `append` cambia la lista y devuelve `None`. Al guardar ese resultado pierdes la lista. | Escribe solo `resultado.append(precio)`.\ncode~^        return|^            return | Saliste demasiado pronto | El `return` dentro del bucle termina la función en la primera vuelta. | Pon el `return` después del bucle.\n```\n```why\nCrear una lista nueva deja intacta la original, que puede hacer falta en otro lugar.\n```\n\n# Cortes y pares\nUn **corte** toma un trozo: `lista[1:3]` va de la posición 1 a la 2. `lista[:2]` son las dos primeras y `lista[::-1]` la da al revés.\nUna **tupla** es una lista que no se puede cambiar: `(3, 7)`. Sus valores se reparten así: `x, y = (3, 7)`.\n```example\nruta = ["plaza", "torre", "muelle", "faro"]\nprint(ruta[1:3])\nx, y = (4, 9)\nprint(x + y)\n```\n\n## predict El corte\n```code\nn = [10, 20, 30, 40, 50]\nprint(n[1:4])\nprint(n[-2:])\n```\n```why\nDe la posición 1 a la 3, sin llegar a la 4. `-2:` toma los dos últimos.\n```\n## parsons Intercambio\nOrdena el programa para que escriba `7 3`.\n```code\nizquierda, derecha = 3, 7\nizquierda, derecha = derecha, izquierda\nprint(izquierda, derecha)\n```\n## write El podio\nCompleta `podio(puntos)`: devuelve una tupla con el mayor, el menor y la cantidad de puntajes.\nSi la lista está vacía devuelve `(0, 0, 0)`.\n```starter\ndef podio(puntos: list[int]) -> tuple[int, int, int]:\n    pass\n```\n```solution\ndef podio(puntos: list[int]) -> tuple[int, int, int]:\n    if not puntos:\n        return (0, 0, 0)\n    return (max(puntos), min(puntos), len(puntos))\n```\n```tests\npodio([5, 9, 2]) => (9, 2, 3)\npodio([4]) => (4, 4, 1)\npodio([]) => (0, 0, 0)\npodio([-3, -8]) => (-3, -8, 2)\n```\n```hints\n- `max` y `min` también aceptan una lista entera.\n- Revisa primero si la lista está vacía.\n- `if not puntos:`\n```\n```mistakes\nerr~max\\(\\)|min\\(\\)|empty | Una lista vacía no tiene mayor | `max([])` no sabe qué contestar y da un error. | Devuelve `(0, 0, 0)` antes de llamar a `max`.\nfail=4 | Los negativos también cuentan | Si empezaste comparando con 0, ningún negativo lo supera. | Usa `max(puntos)` o empieza con el primer valor.\n```\n```why\nUna lista vacía se toma como falsa, por eso basta con `if not puntos`.\n```\n\n# El libro de cuentas\nUn **diccionario** une claves con valores: `precios = {"pan": 3}`. Se lee con `precios["pan"]`.\nSi la clave puede no estar, `precios.get("uva", 0)` da 0 en lugar de un error.\nCon `for clave, valor in precios.items()` se recorren los dos.\n```example\nprecios = {"pan": 3, "miel": 8}\nprecios["queso"] = 5\nfor producto, precio in precios.items():\n    print(f"{producto}: {precio}")\nprint(precios.get("vino", 0))\n```\n\n## predict La cuenta cambia\n```code\nbolsa = {"oro": 5, "plata": 2}\nbolsa["oro"] += 3\nbolsa["jade"] = 1\nprint(bolsa["oro"], len(bolsa))\n```\n```why\n`oro` ya existía y pasa a 8. `jade` es nueva, así que ahora hay 3 claves.\n```\n## complete Buscar sin tropezar\n```code\nstock = {"flechas": 20}\nprint(stock.[[get]]("arcos", 0))\nif "flechas" [[in]] stock:\n    print(stock["flechas"])\n```\n## write La mochila del aventurero\nCompleta `count_loot(drops)`: recibe una lista de objetos y devuelve un diccionario con cuántos hay de cada uno.\n```starter\ndef count_loot(drops: list[str]) -> dict[str, int]:\n    pass\n```\n```solution\ndef count_loot(drops: list[str]) -> dict[str, int]:\n    cuenta: dict[str, int] = {}\n    for objeto in drops:\n        cuenta[objeto] = cuenta.get(objeto, 0) + 1\n    return cuenta\n```\n```tests\ncount_loot(["poción", "gema", "poción"]) => {\'poción\': 2, \'gema\': 1}\ncount_loot([]) => {}\ncount_loot(["a", "a", "a"]) => {\'a\': 3}\n```\n```hints\n- La clave es el objeto y el valor es cuántos llevas.\n- La primera vez que aparece un objeto todavía no hay cuenta: empieza en 0.\n- `cuenta.get(objeto, 0) + 1`\n```\n```mistakes\nerr~KeyError | La primera vez no existe | `cuenta[objeto] += 1` lee la clave antes de sumarle, y la primera vez no está. | Usa `cuenta.get(objeto, 0) + 1`.\ncode~= 1$ && fail=1 | Siempre vale uno | Guardas un 1 cada vez, sin mirar lo que había. | Suma 1 a la cuenta anterior.\n```\n```why\n`collections.Counter` hace esto mismo. Conviene saber qué hay dentro.\n```\n\n# El trueque | respiro\nUn **set** guarda valores sin repetir y sin orden. `|` une dos sets, `&` da lo común y `-` da lo que falta.\nEs la forma más rápida de preguntar si algo ya está.\n```example\nmio = {"mapa", "soga"}\ntuyo = {"soga", "farol"}\nprint(sorted(mio | tuyo))\nprint(mio & tuyo)\n```\n\n## predict Sin repetidos\n```code\nhuellas = [3, 1, 3, 3, 2]\nprint(len(set(huellas)))\nprint(sorted(set(huellas)))\n```\n```why\nEl set se queda con 1, 2 y 3. `sorted` devuelve una lista en orden.\n```\n## complete Lo que falta comprar\n```code\nreceta = {"harina", "miel", "huevo"}\ndespensa = {"miel"}\nfalta = receta [[-]] despensa\nprint([[sorted]](falta))\n```\n## write Cartas repetidas\nCompleta `tiene_repetidas(cartas)`: devuelve `True` si alguna carta aparece más de una vez.\n```starter\ndef tiene_repetidas(cartas: list[str]) -> bool:\n    return False\n```\n```solution\ndef tiene_repetidas(cartas: list[str]) -> bool:\n    return len(set(cartas)) != len(cartas)\n```\n```tests\ntiene_repetidas(["sol", "luna", "sol"]) => True\ntiene_repetidas(["sol", "luna"]) => False\ntiene_repetidas([]) => False\n```\n```hints\n- Un set tira lo repetido.\n- Compara cuántas cartas hay con cuántas quedan en el set.\n- `len(set(cartas))`\n```\n```mistakes\ncode~set\\(cartas\\) == cartas | Un set nunca es igual a una lista | Son tipos distintos, así que la comparación siempre es falsa. | Compara sus tamaños con `len`.\nfail=2 | Sin repetidas la respuesta es False | Si los tamaños coinciden, no se perdió nada. | Usa `!=`.\n```\n```why\nSi el set es más pequeño, algo estaba repetido.\n```\n\n# El cartel de una línea\nUna **comprensión** crea una lista en una línea: `[p * 2 for p in precios if p > 3]`.\nSe lee: "p por 2, para cada p de precios, si p es mayor que 3".\nTambién hay de diccionarios: `{x: len(x) for x in nombres}`.\n```example\nprecios = [3, 10, 6]\nprint([p + 1 for p in precios])\nprint({p: p * p for p in precios if p < 10})\n```\n\n## predict Filtrar y cambiar\n```code\nn = [1, 2, 3, 4, 5]\nprint([x * 10 for x in n if x % 2 == 1])\n```\n```why\nSolo pasan 1, 3 y 5, y cada uno se multiplica por 10.\n```\n## parsons Rebajas\nOrdena el programa.\n```code\nprecios = {"arco": 20, "capa": 8, "casco": 14}\nbaratos = {k: v for k, v in precios.items() if v < 15}\nnombres = sorted(baratos)\nprint(nombres)\n```\n## write Los nombres más largos\nCompleta `gritos(nombres, minimo)`: devuelve en mayúsculas los nombres con `minimo` letras o más, ordenados por alfabeto.\n```starter\ndef gritos(nombres: list[str], minimo: int) -> list[str]:\n    pass\n```\n```solution\ndef gritos(nombres: list[str], minimo: int) -> list[str]:\n    return sorted(n.upper() for n in nombres if len(n) >= minimo)\n```\n```tests\ngritos(["lia", "bruno", "tomas"], 4) => [\'BRUNO\', \'TOMAS\']\ngritos(["zoe", "ana"], 3) => [\'ANA\', \'ZOE\']\ngritos(["al"], 5) => []\n```\n```hints\n- `upper()` pasa a mayúsculas y `len` cuenta letras.\n- Filtra, transforma y ordena.\n- `[n.upper() for n in nombres if ...]`\n```\n```mistakes\ncode~return .*\\.sort\\(\\) | sort devuelve None | `.sort()` ordena la lista en su sitio y no entrega nada. | Usa `sorted(...)`, que devuelve una lista nueva.\nfail=2 && code~> minimo | El mínimo también vale | "`minimo` letras o más" incluye el número exacto. | Usa `>=`.\n```\n```why\n`sorted` acepta directamente la expresión, sin crear una lista intermedia.\n```\n\n# Jefe: El inventario | jefe\nEl mercado cierra y hay que dejar las cuentas claras.\n\n## boss Inventario de aventurero\nLee `n` y luego `n` movimientos: `+ poción 3`, `- poción 1`.\nNo se puede quitar más de lo que hay: en ese caso no cambies nada y escribe `No hay suficiente poción`.\nAl final escribe cada objeto con cantidad mayor que 0, en orden alfabético: `poción: 2`. Si no queda nada, `Vacío`.\n```starter\nn = int(input())\nbolsa: dict[str, int] = {}\n```\n```solution\nn = int(input())\nbolsa: dict[str, int] = {}\nfor _ in range(n):\n    signo, objeto, texto = input().split()\n    cantidad = int(texto)\n    tengo = bolsa.get(objeto, 0)\n    if signo == "+":\n        bolsa[objeto] = tengo + cantidad\n    elif cantidad > tengo:\n        print(f"No hay suficiente {objeto}")\n    else:\n        bolsa[objeto] = tengo - cantidad\n\nquedan = sorted(objeto for objeto, cantidad in bolsa.items() if cantidad > 0)\nif not quedan:\n    print("Vacío")\nfor objeto in quedan:\n    print(f"{objeto}: {bolsa[objeto]}")\n```\n```tests\n> 3\\n+ poción 3\\n- poción 1\\n+ arco 1 => arco: 1\\npoción: 2\n> 2\\n+ gema 1\\n- gema 2 => No hay suficiente gema\\ngema: 1\n> 2\\n+ gema 1\\n- gema 1 => Vacío\n> 1\\n- oro 5 => No hay suficiente oro\\nVacío\n```\n```hints\n- `input().split()` separa una línea en palabras.\n- Lee cuánto hay con `get`, y decide según el signo.\n- `signo, objeto, texto = input().split()`\n```\n```mistakes\nerr~KeyError | Quitaste algo que nunca tuviste | La clave no existe en el diccionario. | Lee con `bolsa.get(objeto, 0)`.\nfail=3 | Quedó un objeto en cero | Al quitar todo, la clave sigue ahí con valor 0. | Muestra solo los que tienen más de 0.\n```\n```why\nLeer la cantidad una vez con `get` cubre los tres casos: sumar, restar y no tener.\n```\n',k='# Limpiar el pergamino\nLos textos tienen métodos: `strip()` quita los espacios de los bordes, `lower()` pasa a minúsculas y `replace(a, b)` cambia trozos.\nUn texto no se puede modificar: cada método devuelve uno nuevo.\n```example\ntitulo = "  El Dragón Azul "\nprint(titulo.strip())\nprint(titulo.strip().lower().replace("azul", "rojo"))\n```\n\n## predict El texto no cambia\n```code\nnombre = "lía"\nnombre.upper()\nprint(nombre)\nprint(nombre.upper())\n```\n```why\nLa segunda línea crea `"LÍA"` y lo tira. `nombre` sigue igual hasta que guardes el resultado.\n```\n## complete Contraseña del bibliotecario\n```code\nescrito = "  LUNA "\nlimpio = escrito.[[strip]]().[[lower]]()\nprint(limpio == "luna")\n```\n## write Nombre de archivo\nCompleta `slug(titulo)`: sin espacios en los bordes, en minúsculas, y con `-` en lugar de cada espacio.\n```starter\ndef slug(titulo: str) -> str:\n    return titulo\n```\n```solution\ndef slug(titulo: str) -> str:\n    return "-".join(titulo.lower().split())\n```\n```tests\nslug("El Mapa Perdido") => \'el-mapa-perdido\'\nslug("  Runas  ") => \'runas\'\nslug("") => \'\'\nslug("uno   dos") => \'uno-dos\'\n```\n```hints\n- Son varios pasos seguidos sobre el mismo texto.\n- `split()` sin nada separa por espacios, aunque haya varios. `join` vuelve a unir.\n- `"-".join(...)`\n```\n```mistakes\nfail=4 | Varios espacios seguidos | `replace(" ", "-")` pone un guion por cada espacio: salen tres. | Usa `split()` y luego `"-".join(...)`.\nfail=2 | Quedaron los bordes | Los espacios de los lados también se volvieron guiones. | Límpialos antes con `strip()`, o usa `split()`.\n```\n```why\n`split()` sin argumentos ya ignora los bordes y los espacios repetidos.\n```\n\n# Palabras y listas\n`split(",")` parte un texto por comas y da una lista. `", ".join(lista)` hace lo contrario.\n`in` busca dentro de un texto, y `startswith` y `endswith` miran los extremos.\n```example\nlinea = "espada,escudo,poción"\nobjetos = linea.split(",")\nprint(objetos[1])\nprint(" + ".join(objetos))\n```\n\n## predict Partir y contar\n```code\nfrase = "el gato y el ratón"\npalabras = frase.split()\nprint(len(palabras))\nprint(palabras.count("el"))\n```\n```why\nHay cinco palabras, y dos de ellas son `el`.\n```\n## parsons Del revés\nOrdena el programa para que escriba `fin al principio del`.\n```code\nfrase = "del principio al fin"\npalabras = frase.split()\npalabras.reverse()\nprint(" ".join(palabras))\n```\n## write La palabra más repetida\nCompleta `mas_repetida(texto)`: devuelve la palabra que más aparece, sin distinguir mayúsculas.\nSi hay empate, la primera por alfabeto. Con un texto vacío devuelve `""`.\n```starter\ndef mas_repetida(texto: str) -> str:\n    pass\n```\n```solution\ndef mas_repetida(texto: str) -> str:\n    cuenta: dict[str, int] = {}\n    for palabra in texto.lower().split():\n        cuenta[palabra] = cuenta.get(palabra, 0) + 1\n    if not cuenta:\n        return ""\n    mayor = max(cuenta.values())\n    return min(palabra for palabra, veces in cuenta.items() if veces == mayor)\n```\n```tests\nmas_repetida("sol luna Sol") => \'sol\'\nmas_repetida("b a b a") => \'a\'\nmas_repetida("") => \'\'\n```\n```hints\n- Es la mochila del aventurero, con palabras.\n- Cuenta primero. Después busca la cuenta mayor y, entre las que la tienen, la primera por alfabeto.\n- `mayor = max(cuenta.values())`\n```\n```mistakes\nerr~max\\(\\)|empty | Un texto vacío no tiene palabras | `max` de nada da un error. | Devuelve `""` si la cuenta está vacía.\nfail=2 | El empate | `max(cuenta, key=cuenta.get)` se queda con la que apareció primero, no con la primera por alfabeto. | Junta las empatadas y toma `min`.\n```\n```why\nEntre textos, `min` da el primero por alfabeto.\n```\n\n# Guardar en el estante\nUn archivo se abre con `with open(nombre, "w") as f`. El `with` lo cierra solo, aunque algo falle.\n`"w"` escribe desde cero, `"a"` agrega al final y `"r"` lee. Usa `encoding="utf-8"` para que las tildes salgan bien.\n```example\nwith open("diario.txt", "w", encoding="utf-8") as f:\n    f.write("Día 1: llegué\\n")\nwith open("diario.txt", encoding="utf-8") as f:\n    print(f.read().strip())\n```\n\n## predict Escribir dos veces\n```code\nwith open("nota.txt", "w") as f:\n    f.write("uno")\nwith open("nota.txt", "w") as f:\n    f.write("dos")\nwith open("nota.txt") as f:\n    print(f.read())\n```\n```why\n`"w"` borra lo que había antes de escribir. Para conservarlo se usa `"a"`.\n```\n## complete Agregar al diario\n```code\nwith open("diario.txt", "w") as f:\n    f.write("lunes\\n")\nwith open("diario.txt", "[[a]]") as f:\n    f.write("martes\\n")\n[[with]] open("diario.txt") as f:\n    for linea in f:\n        print(linea.strip())\n```\n## write Las líneas que importan\nCompleta `importantes(nombre)`: lee el archivo y devuelve las líneas que no están vacías ni empiezan con `#`, sin espacios en los bordes.\n```starter\ndef importantes(nombre: str) -> list[str]:\n    pass\n\n\ndef preparar(texto: str) -> str:\n    with open("prueba.txt", "w", encoding="utf-8") as f:\n        f.write(texto)\n    return "prueba.txt"\n```\n```solution\ndef importantes(nombre: str) -> list[str]:\n    with open(nombre, encoding="utf-8") as f:\n        lineas = [linea.strip() for linea in f]\n    return [linea for linea in lineas if linea and not linea.startswith("#")]\n\n\ndef preparar(texto: str) -> str:\n    with open("prueba.txt", "w", encoding="utf-8") as f:\n        f.write(texto)\n    return "prueba.txt"\n```\n```tests\nimportantes(preparar("oro=5\\n# nota\\n\\nvida=9\\n")) => [\'oro=5\', \'vida=9\']\nimportantes(preparar("")) => []\nimportantes(preparar("  # espacio\\n  a  \\n")) => [\'a\']\n```\n```hints\n- Un archivo se recorre línea por línea con `for`.\n- Limpia cada línea antes de decidir si vale.\n- `[linea.strip() for linea in f]`\n```\n```mistakes\nfail=3 | Había espacios antes del # | La línea `"  # espacio"` no empieza con `#` hasta que la limpias. | Usa `strip()` antes de `startswith`.\nfail=1 | Se colaron saltos de línea | Cada línea del archivo termina en `\\n`. | Límpiala con `strip()`.\n```\n```why\nLimpiar primero y decidir después evita tratar cada caso raro por separado.\n```\n\n# Sala de lectura | respiro\n**JSON** es un formato de texto para guardar datos. `json.dumps` convierte datos en texto y `json.loads` hace lo contrario.\nSe parece mucho a los diccionarios y listas de Python.\n```example\nimport json\n\nheroe = {"nombre": "Lía", "nivel": 4}\ntexto = json.dumps(heroe, ensure_ascii=False)\nprint(texto)\nprint(json.loads(texto)["nivel"] + 1)\n```\n\n## predict Ida y vuelta\n```code\nimport json\n\ndatos = json.loads(\'{"oro": 5, "mapas": ["sur", "este"]}\')\nprint(datos["oro"] * 2)\nprint(datos["mapas"][1])\n```\n```why\nEl texto se vuelve un diccionario normal: `oro` es un número y `mapas` una lista.\n```\n## complete Partida guardada\n```code\nimport json\n\npartida = {"vida": 30}\ntexto = json.[[dumps]](partida)\ncopia = json.[[loads]](texto)\nprint(copia == partida)\n```\n## write Subir de nivel en el archivo\nCompleta `subir(texto)`: recibe un JSON con `nombre` y `nivel`, suma 1 al nivel y devuelve el JSON nuevo con las claves en orden (`sort_keys=True`).\nSi no hay `nivel`, cuenta como 0.\n```starter\nimport json\n\n\ndef subir(texto: str) -> str:\n    return texto\n```\n```solution\nimport json\n\n\ndef subir(texto: str) -> str:\n    heroe = json.loads(texto)\n    heroe["nivel"] = heroe.get("nivel", 0) + 1\n    return json.dumps(heroe, sort_keys=True)\n```\n```tests\nsubir(\'{"nombre": "Bo", "nivel": 4}\') => \'{"nivel": 5, "nombre": "Bo"}\'\nsubir(\'{"nombre": "Al"}\') => \'{"nivel": 1, "nombre": "Al"}\'\nsubir(\'{"nivel": 0}\') => \'{"nivel": 1}\'\n```\n```hints\n- Convierte el texto en diccionario, cámbialo y vuelve a convertirlo.\n- `get` sirve para la clave que puede faltar.\n- `json.dumps(heroe, sort_keys=True)`\n```\n```mistakes\nerr~KeyError | Un héroe sin nivel | El segundo caso no trae la clave. | Usa `heroe.get("nivel", 0)`.\ncode~return heroe$ | Devolviste el diccionario | Se pide texto en formato JSON. | Pásalo por `json.dumps`.\n```\n```why\nLeer, cambiar y escribir: el mismo recorrido de cualquier partida guardada.\n```\n\n# Descifrar runas\n**Parsear** es convertir un texto con forma conocida en datos.\n`partition("=")` parte un texto en tres: lo de antes, el separador y lo de después. `isdigit()` dice si solo hay dígitos.\n```example\nclave, _, valor = "vida=30".partition("=")\nprint(clave, int(valor) if valor.isdigit() else valor)\n```\n\n## predict Partir una vez\n```code\nantes, sep, despues = "a=b=c".partition("=")\nprint(antes)\nprint(despues)\n```\n```why\n`partition` corta solo en el primer `=`. Lo demás queda entero.\n```\n## parsons Sumar los valores\nOrdena el programa.\n```code\ntexto = "oro:5;plata:7"\ntotal = 0\nfor par in texto.split(";"):\n    nombre, valor = par.split(":")\n    total += int(valor)\nprint(total)\n```\n## write Leer una configuración\nCompleta `leer(texto)`: cada línea es `clave = valor`. Devuelve un diccionario.\nLimpia los espacios, convierte en número los valores con solo dígitos y salta las líneas sin `=`.\n```starter\ndef leer(texto: str) -> dict:\n    return {}\n```\n```solution\ndef leer(texto: str) -> dict:\n    datos = {}\n    for linea in texto.splitlines():\n        clave, igual, valor = linea.partition("=")\n        if not igual:\n            continue\n        valor = valor.strip()\n        datos[clave.strip()] = int(valor) if valor.isdigit() else valor\n    return datos\n```\n```tests\nleer("vida = 30\\nnombre = Lía") => {\'vida\': 30, \'nombre\': \'Lía\'}\nleer("sin igual\\na=1") => {\'a\': 1}\nleer("ruta = x=y") => {\'ruta\': \'x=y\'}\nleer("") => {}\n```\n```hints\n- `splitlines()` separa el texto en líneas.\n- `partition` da el separador vacío cuando no lo encuentra.\n- `clave, igual, valor = linea.partition("=")`\n```\n```mistakes\nerr~not enough values|too many values | split no siempre da dos trozos | Una línea sin `=` da uno, y una con dos `=` da tres. | Usa `partition("=")`.\nfail=1 | Falta limpiar o convertir | `" 30"` tiene un espacio, y `isdigit` dice que no. | Usa `strip()` antes de preguntar.\n```\n```why\n`partition` siempre da tres trozos, así que nunca falla al repartirlos.\n```\n\n# Jefe: Partida guardada | jefe\nUna partida antigua está en un formato que nadie recuerda.\n\n## boss Lector de partidas\n`cargar(texto)` recibe líneas: `[héroe]` abre una sección y `clave=valor` pertenece a la última sección abierta.\nDevuelve un diccionario de secciones. Los valores con solo dígitos son números y los que llevan `,` son listas de textos.\nSe ignoran las líneas vacías y lo que venga antes de la primera sección.\n```starter\ndef cargar(texto: str) -> dict:\n    return {}\n```\n```solution\ndef cargar(texto: str) -> dict:\n    def convertir(valor: str):\n        if "," in valor:\n            return [parte.strip() for parte in valor.split(",")]\n        return int(valor) if valor.isdigit() else valor\n\n    partida: dict = {}\n    seccion = None\n    for linea in texto.splitlines():\n        linea = linea.strip()\n        if linea.startswith("[") and linea.endswith("]"):\n            seccion = partida.setdefault(linea[1:-1], {})\n        elif "=" in linea and seccion is not None:\n            clave, _, valor = linea.partition("=")\n            seccion[clave.strip()] = convertir(valor.strip())\n    return partida\n```\n```tests\ncargar("[héroe]\\nnombre=Lía\\nnivel=4") => {\'héroe\': {\'nombre\': \'Lía\', \'nivel\': 4}}\ncargar("[bolsa]\\nobjetos=mapa, soga\\n\\n[mundo]\\nzona=2") => {\'bolsa\': {\'objetos\': [\'mapa\', \'soga\']}, \'mundo\': {\'zona\': 2}}\ncargar("perdido=1\\n[a]") => {\'a\': {}}\ncargar("") => {}\n```\n```hints\n- Recuerda cuál es la sección abierta mientras recorres las líneas.\n- Separa el problema: una función que convierte valores y un bucle que reparte líneas.\n- `seccion = partida[linea[1:-1]] = {}`\n```\n```mistakes\nerr~UnboundLocalError|NameError|TypeError | Llegó un dato sin sección | La primera línea puede venir antes de cualquier sección. | Empieza con `seccion = None` y revisa antes de guardar.\nfail=2 | La lista no se partió | Los valores con coma son listas de textos sin espacios. | Usa `split(",")` y `strip()` en cada parte.\n```\n```why\nGuardar el diccionario de la sección abierta, y no su nombre, ahorra buscarlo en cada línea.\n```\n',A=`# Dos etiquetas, un cofre
En Python una variable no guarda el objeto: **apunta** a él. \`b = a\` pone una segunda etiqueta al mismo cofre.
Si el objeto se puede cambiar, como una lista, el cambio se ve desde las dos.
\`\`\`example
a = [1, 2]
b = a
b.append(3)
print(a)
\`\`\`

## predict El cofre compartido
\`\`\`code
equipo = ["Lía"]
respaldo = equipo
respaldo.append("Bruno")
equipo = ["Tomo"]
print(respaldo)
\`\`\`
\`\`\`why
Las dos etiquetas veían la misma lista. La última línea mueve \`equipo\` a otra lista nueva, y \`respaldo\` se queda con la vieja.
\`\`\`
## complete Una copia de verdad
\`\`\`code
original = [1, 2, 3]
copia = original.[[copy]]()
copia.append(4)
print(len(original), len(copia))
\`\`\`
## fix La poción que envenena
\`curados(vidas, puntos)\` debe devolver una lista nueva sin tocar la original, pero la modifica. Arréglala.
\`\`\`starter
def curados(vidas: list[int], puntos: int) -> list[int]:
    for i in range(len(vidas)):
        vidas[i] += puntos
    return vidas


def prueba(vidas: list[int], puntos: int):
    nueva = curados(vidas, puntos)
    return vidas, nueva
\`\`\`
\`\`\`solution
def curados(vidas: list[int], puntos: int) -> list[int]:
    return [v + puntos for v in vidas]


def prueba(vidas: list[int], puntos: int):
    nueva = curados(vidas, puntos)
    return vidas, nueva
\`\`\`
\`\`\`tests
prueba([10, 20], 5) => ([10, 20], [15, 25])
prueba([], 5) => ([], [])
prueba([1], 0) => ([1], [1])
\`\`\`
\`\`\`hints
- La función recibe la misma lista, no una copia.
- Construye una lista nueva con los valores curados.
- \`[v + puntos for v in vidas]\`
\`\`\`
\`\`\`mistakes
code~nueva = vidas$|= vidas$ | Eso no copia | \`nueva = vidas\` es otra etiqueta para la misma lista. | Usa \`vidas.copy()\` o una comprensión.
fail=1 | La original cambió | Escribir en \`vidas[i]\` toca la lista de quien llamó. | Crea una lista nueva.
\`\`\`
\`\`\`why
Una función que no cambia lo que recibe es más fácil de usar: no hay sorpresas.
\`\`\`

# ¿Iguales o el mismo?
\`==\` pregunta si valen lo mismo. \`is\` pregunta si son **el mismo objeto**.
Se usa \`is\` para \`None\`: \`if x is None\`. Para comparar valores, siempre \`==\`.
\`\`\`example
a = [1, 2]
b = [1, 2]
print(a == b, a is b)
\`\`\`

## predict Gemelos
\`\`\`code
x = {"oro": 1}
y = {"oro": 1}
z = x
print(x == y)
print(x is y)
print(x is z)
\`\`\`
\`\`\`why
\`x\` y \`y\` tienen lo mismo dentro, pero son dos cofres. \`z\` es otra etiqueta de \`x\`.
\`\`\`
## parsons Buscar con cuidado
Ordena el programa.
\`\`\`code
def buscar(mapa, clave):
    valor = mapa.get(clave)
    if valor is None:
        return "nada"
    return valor
print(buscar({"a": 0}, "a"))
\`\`\`
## write El primero que sirve
Completa \`primero(valores)\`: devuelve el primer valor que no sea \`None\`. Si todos lo son, devuelve \`None\`.
Cuidado: \`0\` y \`""\` sí sirven.
\`\`\`starter
def primero(valores: list):
    pass
\`\`\`
\`\`\`solution
def primero(valores: list):
    for valor in valores:
        if valor is not None:
            return valor
    return None
\`\`\`
\`\`\`tests
primero([None, 5, 6]) => 5
primero([None, 0, 7]) => 0
primero([None, None]) => None
primero(["", None]) => ''
\`\`\`
\`\`\`hints
- La pregunta es si algo es exactamente \`None\`.
- Recorre y devuelve en cuanto encuentres uno que valga.
- \`if valor is not None:\`
\`\`\`
\`\`\`mistakes
code~if valor: | El cero también es un valor | \`if valor\` toma como falsos el \`0\` y el texto vacío. | Pregunta \`valor is not None\`.
code~!= None | Funciona, pero no es lo habitual | Un objeto puede redefinir \`!=\`. \`is not\` no se deja engañar. | Usa \`is not None\`.
\`\`\`
\`\`\`why
Lo vacío y lo ausente son cosas distintas, y \`None\` significa ausente.
\`\`\`

# Cofres dentro de cofres
\`copy()\` copia solo el nivel de fuera. Lo que hay dentro sigue compartido: es una copia **superficial**.
\`copy.deepcopy()\` copia todo, hasta el fondo.
\`\`\`example
import copy

mapa = [[0, 0], [0, 0]]
superficial = mapa.copy()
profunda = copy.deepcopy(mapa)
mapa[0][0] = 9
print(superficial[0][0], profunda[0][0])
\`\`\`

## predict La fila repetida
\`\`\`code
tablero = [[0] * 2] * 2
tablero[0][0] = 1
print(tablero)
\`\`\`
\`\`\`why
\`* 2\` no crea dos filas: pone dos veces la misma. Al cambiar una, cambian las dos.
\`\`\`
## complete Un tablero sano
\`\`\`code
tablero = [ [0] * 3 [[for]] _ in [[range]](2)]
tablero[0][0] = 1
print(tablero)
\`\`\`
## write Deshacer un golpe
Completa \`golpear(mapa, fila, columna)\`: devuelve un mapa nuevo con un \`"X"\` en esa casilla. El original no cambia.
\`\`\`starter
def golpear(mapa: list[list[str]], fila: int, columna: int) -> list[list[str]]:
    pass


def prueba(fila: int, columna: int):
    mapa = [[".", "."], [".", "."]]
    nuevo = golpear(mapa, fila, columna)
    return mapa, nuevo
\`\`\`
\`\`\`solution
import copy


def golpear(mapa: list[list[str]], fila: int, columna: int) -> list[list[str]]:
    nuevo = copy.deepcopy(mapa)
    nuevo[fila][columna] = "X"
    return nuevo


def prueba(fila: int, columna: int):
    mapa = [[".", "."], [".", "."]]
    nuevo = golpear(mapa, fila, columna)
    return mapa, nuevo
\`\`\`
\`\`\`tests
prueba(0, 1) => ([['.', '.'], ['.', '.']], [['.', 'X'], ['.', '.']])
prueba(1, 0) => ([['.', '.'], ['.', '.']], [['.', '.'], ['X', '.']])
prueba(1, 1) => ([['.', '.'], ['.', '.']], [['.', '.'], ['.', 'X']])
\`\`\`
\`\`\`hints
- El mapa es una lista de listas: hay dos niveles que copiar.
- Copia todo, cambia una casilla de la copia y devuélvela.
- \`copy.deepcopy(mapa)\` o \`[fila[:] for fila in mapa]\`
\`\`\`
\`\`\`mistakes
code~mapa\\.copy\\(\\)|mapa\\[:\\]|list\\(mapa\\) | Copia a medias | La lista de fuera es nueva, pero las filas son las mismas. | Copia también cada fila, o usa \`deepcopy\`.
code~= mapa$ | Es el mismo mapa | Esa línea solo crea otra etiqueta. | Usa \`copy.deepcopy(mapa)\`.
\`\`\`
\`\`\`why
En un mapa de dos niveles, \`[fila[:] for fila in mapa]\` también basta y es más rápido.
\`\`\`

# El descanso del sepulturero | respiro
Los números, los textos y las tuplas **no se pueden cambiar**. Las listas, diccionarios y sets, sí.
Solo lo que no cambia sirve como clave de un diccionario: una tupla sí, una lista no.
\`\`\`example
visitas = {(0, 1): 3}
visitas[(2, 2)] = 1
print(visitas[(0, 1)])
\`\`\`

## predict Sumar a un número
\`\`\`code
def subir(n):
    n += 1

vida = 5
subir(vida)
print(vida)
\`\`\`
\`\`\`why
Un entero no cambia: \`n += 1\` crea otro número y mueve la etiqueta \`n\`, que solo existe dentro de la función.
\`\`\`
## complete Coordenadas como clave
\`\`\`code
mapa = {}
casilla = [[tuple]]([1, 2])
mapa[casilla] = "cofre"
print(mapa[(1, 2)])
\`\`\`
## write Casillas únicas
Completa \`distintas(pasos)\`: recibe una lista de casillas \`[x, y]\` y devuelve cuántas distintas se pisaron.
\`\`\`starter
def distintas(pasos: list[list[int]]) -> int:
    return 0
\`\`\`
\`\`\`solution
def distintas(pasos: list[list[int]]) -> int:
    return len({tuple(paso) for paso in pasos})
\`\`\`
\`\`\`tests
distintas([[0, 0], [0, 1], [0, 0]]) => 2
distintas([]) => 0
distintas([[1, 2], [2, 1]]) => 2
\`\`\`
\`\`\`hints
- Un set cuenta sin repetir, pero no acepta listas.
- Convierte cada casilla en algo que no cambie.
- \`tuple(paso)\`
\`\`\`
\`\`\`mistakes
err~unhashable | Una lista no cabe en un set | Como puede cambiar, Python no puede ubicarla. | Conviértela con \`tuple(paso)\`.
fail=3 | El orden importa | \`(1, 2)\` y \`(2, 1)\` son casillas diferentes. | No ordenes las coordenadas.
\`\`\`
\`\`\`why
Las tuplas se comparan por su contenido y nunca cambian, por eso sirven como clave.
\`\`\`

# La trampa de la lápida
Los valores de costumbre se crean **una sola vez**, cuando se define la función.
Si es una lista, todas las llamadas comparten la misma. La solución es usar \`None\` y crear la lista dentro.
\`\`\`example
def anotar(nombre, lista=None):
    if lista is None:
        lista = []
    lista.append(nombre)
    return lista

print(anotar("a"))
print(anotar("b"))
\`\`\`

## predict La lista que recuerda
\`\`\`code
def agregar(x, bolsa=[]):
    bolsa.append(x)
    return bolsa

agregar(1)
print(agregar(2))
\`\`\`
\`\`\`why
Las dos llamadas usan la misma lista, creada al definir la función.
\`\`\`
## parsons La versión sana
Ordena el programa.
\`\`\`code
def agregar(x, bolsa=None):
    if bolsa is None:
        bolsa = []
    bolsa.append(x)
    return bolsa
print(agregar(1), agregar(2))
\`\`\`
## fix El registro contaminado
\`contar(letra, cuenta)\` suma 1 a una letra. Las cuentas nuevas salen con datos de otras llamadas. Arréglala.
\`\`\`starter
def contar(letra: str, cuenta: dict = {}) -> dict:
    cuenta[letra] = cuenta.get(letra, 0) + 1
    return cuenta


def prueba(letras: str) -> list[dict]:
    return [dict(contar(letra)) for letra in letras]
\`\`\`
\`\`\`solution
def contar(letra: str, cuenta: dict | None = None) -> dict:
    if cuenta is None:
        cuenta = {}
    cuenta[letra] = cuenta.get(letra, 0) + 1
    return cuenta


def prueba(letras: str) -> list[dict]:
    return [dict(contar(letra)) for letra in letras]
\`\`\`
\`\`\`tests
prueba("ab") => [{'a': 1}, {'b': 1}]
prueba("aa") => [{'a': 1}, {'a': 1}]
contar("x", {"x": 4}) => {'x': 5}
\`\`\`
\`\`\`hints
- ¿Cuántas veces se crea ese diccionario de costumbre?
- Usa \`None\` como valor de costumbre y crea el diccionario dentro.
- \`if cuenta is None:\`
\`\`\`
\`\`\`mistakes
code~if not cuenta: | Cuidado con el vacío | Si alguien te pasa un diccionario vacío suyo, lo cambiarías por otro y no vería el resultado. | Pregunta \`cuenta is None\`.
code~cuenta: dict = \\{\\} | El valor de costumbre sigue ahí | Ese \`{}\` se crea una vez y se comparte. | Cámbialo por \`None\`.
\`\`\`
\`\`\`why
\`None\` no se puede modificar, así que compartirlo no hace daño.
\`\`\`

# Jefe: El gestor de partículas | jefe
Las partículas de la cripta se multiplican solas. Alguien comparte lo que debía copiar.

## boss Partículas con memoria
\`nueva(plantilla)\` devuelve una copia independiente de la plantilla.
\`avanzar(particulas)\` devuelve una lista nueva: cada partícula se mueve (\`pos\` más \`vel\`, en x y en y) y pierde 1 de \`vida\`. Las que llegan a 0 desaparecen.
Ni la plantilla ni la lista original pueden cambiar.
\`\`\`starter
def nueva(plantilla: dict) -> dict:
    return plantilla


def avanzar(particulas: list[dict]) -> list[dict]:
    return particulas


P = {"pos": [0, 0], "vel": [1, 2], "vida": 2}


def simular(pasos: int):
    grupo = [nueva(P), nueva(P)]
    grupo[0]["vel"][0] = 5
    for _ in range(pasos):
        grupo = avanzar(grupo)
    return grupo
\`\`\`
\`\`\`solution
import copy


def nueva(plantilla: dict) -> dict:
    return copy.deepcopy(plantilla)


def avanzar(particulas: list[dict]) -> list[dict]:
    return [
        {
            "pos": [p["pos"][0] + p["vel"][0], p["pos"][1] + p["vel"][1]],
            "vel": p["vel"][:],
            "vida": p["vida"] - 1,
        }
        for p in particulas
        if p["vida"] > 1
    ]


P = {"pos": [0, 0], "vel": [1, 2], "vida": 2}


def simular(pasos: int):
    grupo = [nueva(P), nueva(P)]
    grupo[0]["vel"][0] = 5
    for _ in range(pasos):
        grupo = avanzar(grupo)
    return grupo
\`\`\`
\`\`\`tests
simular(0) => [{'pos': [0, 0], 'vel': [5, 2], 'vida': 2}, {'pos': [0, 0], 'vel': [1, 2], 'vida': 2}]
simular(1) => [{'pos': [5, 2], 'vel': [5, 2], 'vida': 1}, {'pos': [1, 2], 'vel': [1, 2], 'vida': 1}]
simular(2) => []
(simular(1), P)[1] => {'pos': [0, 0], 'vel': [1, 2], 'vida': 2}
avanzar([P]) and P["pos"] => [0, 0]
\`\`\`
\`\`\`hints
- La plantilla tiene listas dentro: una copia superficial las comparte.
- Copia a fondo en \`nueva\`, y en \`avanzar\` construye diccionarios nuevos.
- \`copy.deepcopy(plantilla)\`
\`\`\`
\`\`\`mistakes
code~\\.copy\\(\\)$|dict\\(plantilla\\) | Copia superficial | \`pos\` y \`vel\` siguen siendo las mismas listas en todas las partículas. | Usa \`copy.deepcopy\`.
fail=5 | avanzar cambió la original | Modificaste la partícula recibida en lugar de crear otra. | Arma un diccionario nuevo para cada una.
\`\`\`
\`\`\`why
Con datos que nadie modifica, el estado anterior sigue disponible para deshacer o comparar.
\`\`\`
`,j=`# El plano y la torre
Una **clase** es un plano, y un **objeto** es lo que construyes con él. \`__init__\` corre al crearlo y guarda sus datos en \`self\`.
Las funciones de dentro se llaman **métodos** y reciben \`self\`: el objeto con el que trabajan.
\`\`\`example
class Torre:
    def __init__(self, pisos: int) -> None:
        self.pisos = pisos

    def crecer(self) -> None:
        self.pisos += 1

norte = Torre(3)
norte.crecer()
print(norte.pisos)
\`\`\`

## predict Dos torres
\`\`\`code
class Torre:
    def __init__(self, pisos):
        self.pisos = pisos

    def crecer(self):
        self.pisos += 1

a = Torre(2)
b = Torre(2)
a.crecer()
print(a.pisos, b.pisos)
\`\`\`
\`\`\`why
Cada objeto guarda sus propios datos. Crecer \`a\` no toca a \`b\`.
\`\`\`
## complete El guardia
\`\`\`code
class Guardia:
    def [[__init__]](self, nombre):
        [[self]].nombre = nombre

    def saludar(self):
        return f"Alto, soy {self.nombre}"

print(Guardia("Bo").saludar())
\`\`\`
## write El cofre con límite
Crea la clase \`Cofre\` con \`__init__(self, limite)\`, el método \`guardar(oro)\` y el atributo \`oro\`, que empieza en 0.
\`guardar\` suma sin pasar del límite y devuelve lo que no cupo.
\`\`\`starter
class Cofre:
    pass


def prueba(limite: int, montos: list[int]):
    cofre = Cofre(limite)
    return [cofre.guardar(m) for m in montos], cofre.oro
\`\`\`
\`\`\`solution
class Cofre:
    def __init__(self, limite: int) -> None:
        self.limite = limite
        self.oro = 0

    def guardar(self, oro: int) -> int:
        cabe = min(oro, self.limite - self.oro)
        self.oro += cabe
        return oro - cabe


def prueba(limite: int, montos: list[int]):
    cofre = Cofre(limite)
    return [cofre.guardar(m) for m in montos], cofre.oro
\`\`\`
\`\`\`tests
prueba(100, [30, 50]) => ([0, 0], 80)
prueba(100, [80, 50]) => ([0, 30], 100)
prueba(10, [25, 5]) => ([15, 5], 10)
prueba(5, []) => ([], 0)
\`\`\`
\`\`\`hints
- El objeto debe recordar su límite y su oro.
- Calcula cuánto cabe antes de sumar.
- \`cabe = min(oro, self.limite - self.oro)\`
\`\`\`
\`\`\`mistakes
err~missing 1 required positional argument: 'self'|takes \\d+ positional | Falta self | Python pasa el objeto como primer dato de cada método. | Escribe \`def guardar(self, oro):\`.
err~has no attribute 'oro'|name 'oro' | El oro no nació | \`self.oro\` se crea en \`__init__\`. | Agrega \`self.oro = 0\`.
\`\`\`
\`\`\`why
\`min\` cubre los dos casos, cuando cabe todo y cuando no, sin un \`if\`.
\`\`\`

# Puertas con regla
\`@property\` hace que un método se lea como un dato: \`heroe.vivo\`, sin paréntesis.
Sirve para valores que se calculan a partir de otros, y así nunca quedan desactualizados.
Un guion bajo al principio, \`_vida\`, avisa: "esto es interno, no lo toques desde fuera".
\`\`\`example
class Heroe:
    def __init__(self, vida: int) -> None:
        self._vida = vida

    @property
    def vivo(self) -> bool:
        return self._vida > 0

print(Heroe(5).vivo)
\`\`\`

## predict Siempre al día
\`\`\`code
class Sala:
    def __init__(self, ancho, alto):
        self.ancho = ancho
        self.alto = alto

    @property
    def area(self):
        return self.ancho * self.alto

s = Sala(2, 3)
s.ancho = 10
print(s.area)
\`\`\`
\`\`\`why
\`area\` se calcula cuando se lee, así que ya ve el ancho nuevo.
\`\`\`
## parsons Porcentaje de vida
Ordena la clase.
\`\`\`code
class Jefe:
    def __init__(self, vida, total):
        self.vida, self.total = vida, total
    @property
    def porcentaje(self):
        return self.vida * 100 // self.total
print(Jefe(30, 120).porcentaje)
\`\`\`
## write Vida que no se sale
Completa \`Heroe\`: \`vida\` es una propiedad que empieza en \`maximo\`. \`cambiar(puntos)\` suma o resta, y la vida queda siempre entre 0 y \`maximo\`.
\`vivo\` es una propiedad que dice si la vida es mayor que 0.
\`\`\`starter
class Heroe:
    def __init__(self, maximo: int) -> None:
        self.maximo = maximo


def prueba(maximo: int, cambios: list[int]):
    heroe = Heroe(maximo)
    for c in cambios:
        heroe.cambiar(c)
    return heroe.vida, heroe.vivo
\`\`\`
\`\`\`solution
class Heroe:
    def __init__(self, maximo: int) -> None:
        self.maximo = maximo
        self._vida = maximo

    @property
    def vida(self) -> int:
        return self._vida

    @property
    def vivo(self) -> bool:
        return self._vida > 0

    def cambiar(self, puntos: int) -> None:
        self._vida = max(0, min(self.maximo, self._vida + puntos))


def prueba(maximo: int, cambios: list[int]):
    heroe = Heroe(maximo)
    for c in cambios:
        heroe.cambiar(c)
    return heroe.vida, heroe.vivo
\`\`\`
\`\`\`tests
prueba(20, [-5]) => (15, True)
prueba(20, [-50]) => (0, False)
prueba(20, [-5, 100]) => (20, True)
prueba(20, [-50, 3]) => (3, True)
\`\`\`
\`\`\`hints
- La vida real va en \`self._vida\` y se lee por la propiedad.
- Limita con \`max\` y \`min\` en un solo lugar: \`cambiar\`.
- \`max(0, min(self.maximo, ...))\`
\`\`\`
\`\`\`mistakes
err~bound method|not callable | Falta @property | Sin él, \`heroe.vida\` es el método y no su resultado. | Escribe \`@property\` encima.
err~RecursionError | La propiedad se llama a sí misma | \`self.vida\` dentro de \`vida\` vuelve a entrar en la misma propiedad. | Guarda el dato en \`self._vida\`.
\`\`\`
\`\`\`why
La regla vive en un solo método, y nadie puede dejar la vida fuera de rango.
\`\`\`

# Linajes
Una clase puede **heredar** de otra: \`class Mago(Heroe)\`. Recibe todos sus métodos y puede cambiar los que quiera.
\`super()\` llama a la versión del padre.
Que cada clase responda a su manera al mismo método se llama **polimorfismo**.
\`\`\`example
class Unidad:
    def atacar(self) -> str:
        return "golpe"

class Mago(Unidad):
    def atacar(self) -> str:
        return "rayo y " + super().atacar()

for u in [Unidad(), Mago()]:
    print(u.atacar())
\`\`\`

## predict Quién contesta
\`\`\`code
class Animal:
    def voz(self):
        return "..."

    def hablar(self):
        return self.voz() + "!"

class Lobo(Animal):
    def voz(self):
        return "auuu"

print(Lobo().hablar())
\`\`\`
\`\`\`why
\`hablar\` es del padre, pero \`self\` es un lobo, así que \`self.voz()\` usa la versión de Lobo.
\`\`\`
## complete El constructor del padre
\`\`\`code
class Unidad:
    def __init__(self, vida):
        self.vida = vida

class Arquero([[Unidad]]):
    def __init__(self, vida, flechas):
        [[super]]().__init__(vida)
        self.flechas = flechas

a = Arquero(10, 5)
print(a.vida + a.flechas)
\`\`\`
## write Tropas distintas
\`Unidad(fuerza)\` tiene \`dano()\`, que devuelve su fuerza.
Crea \`Caballero\`, cuyo daño es el doble, y \`Curandero\`, cuyo daño es siempre 0.
Completa \`dano_total(tropas)\`, que suma el daño de todas.
\`\`\`starter
class Unidad:
    def __init__(self, fuerza: int) -> None:
        self.fuerza = fuerza

    def dano(self) -> int:
        return self.fuerza


def dano_total(tropas: list[Unidad]) -> int:
    return 0
\`\`\`
\`\`\`solution
class Unidad:
    def __init__(self, fuerza: int) -> None:
        self.fuerza = fuerza

    def dano(self) -> int:
        return self.fuerza


class Caballero(Unidad):
    def dano(self) -> int:
        return super().dano() * 2


class Curandero(Unidad):
    def dano(self) -> int:
        return 0


def dano_total(tropas: list[Unidad]) -> int:
    return sum(t.dano() for t in tropas)
\`\`\`
\`\`\`tests
dano_total([Unidad(3), Caballero(5)]) => 13
dano_total([Curandero(9)]) => 0
dano_total([]) => 0
isinstance(Caballero(1), Unidad) => True
\`\`\`
\`\`\`hints
- Las dos clases nuevas heredan de \`Unidad\` y solo cambian \`dano\`.
- \`dano_total\` no pregunta qué tipo es cada una: solo llama a \`dano()\`.
- \`class Caballero(Unidad):\`
\`\`\`
\`\`\`mistakes
code~isinstance\\(t|type\\(t | No preguntes el tipo | Con un \`if\` por clase, cada tropa nueva te obliga a volver aquí. | Llama a \`t.dano()\` y deja que cada una responda.
fail=4 | No es una Unidad | La clase no hereda. | Escribe \`class Caballero(Unidad):\`.
\`\`\`
\`\`\`why
\`dano_total\` funciona también con tropas que todavía no existen.
\`\`\`

# El patio de armas | respiro
\`@dataclass\` escribe por ti el \`__init__\` y la comparación, a partir de los campos.
Es ideal para clases que sobre todo guardan datos.
\`\`\`example
from dataclasses import dataclass

@dataclass
class Carta:
    nombre: str
    poder: int = 1

print(Carta("Lobo", 3))
print(Carta("Rata") == Carta("Rata"))
\`\`\`

## predict Iguales por dentro
\`\`\`code
from dataclasses import dataclass

@dataclass
class Punto:
    x: int
    y: int = 0

print(Punto(3) == Punto(3, 0))
print(Punto(1, 2).y)
\`\`\`
\`\`\`why
Los dos puntos tienen los mismos campos, y \`@dataclass\` compara campo por campo.
\`\`\`
## complete Un inventario por persona
\`\`\`code
from dataclasses import dataclass, field

@[[dataclass]]
class Heroe:
    nombre: str
    bolsa: list = field(default_factory=[[list]])

a, b = Heroe("Lía"), Heroe("Bo")
a.bolsa.append("mapa")
print(len(a.bolsa), len(b.bolsa))
\`\`\`
## write La mejor carta
Crea la dataclass \`Carta\` con \`nombre: str\` y \`poder: int\`.
Completa \`mejor(cartas)\`: devuelve la de más poder. Si hay empate, la primera. Si no hay cartas, \`None\`.
\`\`\`starter
from dataclasses import dataclass


def mejor(cartas):
    pass
\`\`\`
\`\`\`solution
from dataclasses import dataclass


@dataclass
class Carta:
    nombre: str
    poder: int


def mejor(cartas: list[Carta]) -> Carta | None:
    return max(cartas, key=lambda c: c.poder, default=None)
\`\`\`
\`\`\`tests
mejor([Carta("Rata", 1), Carta("Lobo", 5)]) => Carta(nombre='Lobo', poder=5)
mejor([Carta("A", 2), Carta("B", 2)]) => Carta(nombre='A', poder=2)
mejor([]) => None
\`\`\`
\`\`\`hints
- \`max\` acepta \`key\`, una función que dice qué comparar.
- \`key=lambda c: c.poder\`. Falta el caso sin cartas.
- \`max(cartas, key=..., default=None)\`
\`\`\`
\`\`\`mistakes
err~empty|max\\(\\) | Sin cartas | \`max\` de una lista vacía da un error. | Usa \`default=None\`.
err~'>' not supported | Python no sabe comparar cartas | No le dijiste qué campo mirar. | Pasa \`key=lambda c: c.poder\`.
\`\`\`
\`\`\`why
\`max\` se queda con el primero de los empatados.
\`\`\`

# Objetos que se comportan
Los métodos con doble guion, o **dunder**, conectan tu clase con Python: \`__len__\` con \`len()\`, \`__add__\` con \`+\`, \`__contains__\` con \`in\`, \`__str__\` con \`print\` y \`__repr__\` con la vista técnica.
\`\`\`example
class Mochila:
    def __init__(self, *cosas: str) -> None:
        self.cosas = list(cosas)

    def __len__(self) -> int:
        return len(self.cosas)

    def __contains__(self, cosa: str) -> bool:
        return cosa in self.cosas

m = Mochila("soga", "pan")
print(len(m), "pan" in m)
\`\`\`

## predict La bolsa habla
\`\`\`code
class Bolsa:
    def __init__(self, oro):
        self.oro = oro

    def __add__(self, otra):
        return Bolsa(self.oro + otra.oro)

    def __str__(self):
        return f"{self.oro} monedas"

print(Bolsa(3) + Bolsa(4))
\`\`\`
\`\`\`why
\`+\` llama a \`__add__\`, que crea una bolsa nueva, y \`print\` la escribe con \`__str__\`.
\`\`\`
## parsons Vida que se compara
Ordena la clase.
\`\`\`code
class Rango:
    def __init__(self, n):
        self.n = n
    def __lt__(self, otro):
        return self.n < otro.n
print(Rango(2) < Rango(5))
\`\`\`
## write Vectores
Completa \`Vec\`: \`+\` suma dos vectores, \`*\` lo multiplica por un número, \`==\` los compara y su vista es \`Vec(1, 2)\`.
\`\`\`starter
class Vec:
    def __init__(self, x: int, y: int) -> None:
        self.x, self.y = x, y
\`\`\`
\`\`\`solution
class Vec:
    def __init__(self, x: int, y: int) -> None:
        self.x, self.y = x, y

    def __add__(self, otro: "Vec") -> "Vec":
        return Vec(self.x + otro.x, self.y + otro.y)

    def __mul__(self, n: int) -> "Vec":
        return Vec(self.x * n, self.y * n)

    def __eq__(self, otro: object) -> bool:
        return isinstance(otro, Vec) and (self.x, self.y) == (otro.x, otro.y)

    def __repr__(self) -> str:
        return f"Vec({self.x}, {self.y})"
\`\`\`
\`\`\`tests
Vec(1, 2) + Vec(3, 4) => Vec(4, 6)
Vec(1, 2) * 3 => Vec(3, 6)
Vec(1, 2) == Vec(1, 2) => True
Vec(1, 2) == "otra cosa" => False
\`\`\`
\`\`\`hints
- Cada operador tiene su método: \`__add__\`, \`__mul__\`, \`__eq__\` y \`__repr__\`.
- Los dos primeros devuelven un \`Vec\` nuevo.
- \`return Vec(self.x + otro.x, ...)\`
\`\`\`
\`\`\`mistakes
err~unsupported operand | Falta un operador | Python buscó el método de ese signo y no lo encontró. | Define \`__add__\` y \`__mul__\`.
err~has no attribute 'x' | Comparaste con algo que no es Vec | Un texto no tiene \`x\`. | Revisa antes con \`isinstance(otro, Vec)\`.
\`\`\`
\`\`\`why
Devolver objetos nuevos hace que \`a + b\` no cambie ni a \`a\` ni a \`b\`, igual que con los números.
\`\`\`

# Jefe: Sistema de entidades | jefe
La ciudadela necesita un motor pequeño donde convivan criaturas distintas.

## boss El mundo vivo
\`Entidad(nombre, vida)\` tiene \`actuar(mundo)\`, que no hace nada, y la propiedad \`viva\`.
\`Veneno\` quita 2 de vida a todas las demás al actuar. \`Curador\` cura 3 a la entidad con menos vida (en empate, la primera).
\`Mundo(entidades).turno()\` hace actuar en orden a las que siguen vivas y luego retira a las muertas. \`estado()\` devuelve \`{nombre: vida}\`.
\`\`\`starter
class Entidad:
    def __init__(self, nombre: str, vida: int) -> None:
        self.nombre, self.vida = nombre, vida


def simular(entidades, turnos: int) -> dict[str, int]:
    mundo = Mundo(entidades)
    for _ in range(turnos):
        mundo.turno()
    return mundo.estado()
\`\`\`
\`\`\`solution
class Entidad:
    def __init__(self, nombre: str, vida: int) -> None:
        self.nombre, self.vida = nombre, vida

    @property
    def viva(self) -> bool:
        return self.vida > 0

    def actuar(self, mundo: "Mundo") -> None:
        pass


class Veneno(Entidad):
    def actuar(self, mundo: "Mundo") -> None:
        for otra in mundo.entidades:
            if otra is not self:
                otra.vida -= 2


class Curador(Entidad):
    def actuar(self, mundo: "Mundo") -> None:
        min(mundo.entidades, key=lambda e: e.vida).vida += 3


class Mundo:
    def __init__(self, entidades: list[Entidad]) -> None:
        self.entidades = list(entidades)

    def turno(self) -> None:
        for entidad in self.entidades:
            if entidad.viva:
                entidad.actuar(self)
        self.entidades = [e for e in self.entidades if e.viva]

    def estado(self) -> dict[str, int]:
        return {e.nombre: e.vida for e in self.entidades}


def simular(entidades, turnos: int) -> dict[str, int]:
    mundo = Mundo(entidades)
    for _ in range(turnos):
        mundo.turno()
    return mundo.estado()
\`\`\`
\`\`\`tests
simular([Entidad("roca", 5)], 3) => {'roca': 5}
simular([Veneno("moho", 4), Entidad("rata", 5)], 2) => {'moho': 4, 'rata': 1}
simular([Veneno("moho", 4), Entidad("rata", 5)], 3) => {'moho': 4}
simular([Curador("ana", 6), Entidad("bo", 1)], 1) => {'ana': 6, 'bo': 4}
simular([Veneno("a", 9), Veneno("b", 2)], 1) => {'a': 9}
\`\`\`
\`\`\`hints
- Cada criatura hereda de \`Entidad\` y solo cambia \`actuar\`.
- \`actuar\` recibe el mundo, y por ahí llega a las demás.
- \`min(mundo.entidades, key=lambda e: e.vida)\`
\`\`\`
\`\`\`mistakes
fail=5 | Una muerta actuó | \`b\` queda en 0 por el veneno de \`a\`, y ya no le toca. | Revisa \`viva\` antes de cada \`actuar\`.
code~remove\\( | Quitar mientras recorres | Borrar de la lista que estás recorriendo se salta elementos. | Arma una lista nueva con las vivas al final del turno.
\`\`\`
\`\`\`why
\`Mundo\` no conoce el veneno ni las curas: agregar una criatura nueva no lo toca.
\`\`\`
`,M=`# El frasco que explota
Un error en marcha se llama **excepción** y detiene el programa. Con \`try\` y \`except\` lo atrapas y sigues.
Atrapa solo la excepción que esperas: un \`except:\` vacío esconde errores que no conoces.
\`\`\`example
def leer_nivel(texto: str) -> int:
    try:
        return int(texto)
    except ValueError:
        return 1

print(leer_nivel("7"), leer_nivel("siete"))
\`\`\`

## predict Lo que se salta
\`\`\`code
try:
    print("uno")
    print(10 / 0)
    print("dos")
except ZeroDivisionError:
    print("humo")
print("fin")
\`\`\`
\`\`\`why
Al fallar la división, el resto del \`try\` se abandona. Se atiende el error y el programa sigue.
\`\`\`
## complete Con limpieza
\`\`\`code
try:
    mezcla = ["agua"][3]
[[except]] IndexError:
    print("No hay tantos frascos")
[[finally]]:
    print("Apagas el fuego")
\`\`\`
## write Dividir el botín
Completa \`repartir(oro, personas)\`: devuelve la parte entera de cada uno.
Si \`personas\` es 0 devuelve 0. Si alguno de los datos no es un número, devuelve -1.
Usa \`try\` y \`except\`.
\`\`\`starter
def repartir(oro, personas) -> int:
    return oro // personas
\`\`\`
\`\`\`solution
def repartir(oro, personas) -> int:
    try:
        return oro // personas
    except ZeroDivisionError:
        return 0
    except TypeError:
        return -1
\`\`\`
\`\`\`tests
repartir(100, 3) => 33
repartir(100, 0) => 0
repartir("mucho", 3) => -1
repartir(10, None) => -1
\`\`\`
\`\`\`rules
forbid except\\s*: :: Di qué excepción esperas: \`except ZeroDivisionError:\`.
\`\`\`
\`\`\`hints
- Hay dos fallos distintos, y cada uno tiene su respuesta.
- Pueden ir dos \`except\` seguidos.
- \`except ZeroDivisionError:\` y luego \`except TypeError:\`
\`\`\`
\`\`\`mistakes
err~TypeError | Falta un tipo de error | Dividir un texto da \`TypeError\`, no \`ZeroDivisionError\`. | Agrega otro \`except\`.
code~except Exception | Demasiado ancho | Así también escondes los errores que no habías pensado. | Nombra cada excepción.
\`\`\`
\`\`\`why
Cada \`except\` responde a un problema concreto, y lo inesperado se sigue viendo.
\`\`\`

# Dar la alarma
Con \`raise\` lanzas tú la excepción cuando algo no tiene sentido: \`raise ValueError("la vida no puede ser negativa")\`.
Es mejor fallar pronto y claro que seguir con datos malos.
Puedes crear las tuyas: \`class SinMana(Exception): pass\`.
\`\`\`example
class SinMana(Exception):
    pass

def lanzar(mana: int) -> int:
    if mana < 10:
        raise SinMana(f"tienes {mana}")
    return mana - 10

try:
    lanzar(4)
except SinMana as error:
    print(f"No alcanza: {error}")
\`\`\`

## predict Sube por la escalera
\`\`\`code
def fondo():
    raise ValueError("grieta")

def medio():
    fondo()
    print("medio")

try:
    medio()
except ValueError as e:
    print(e)
\`\`\`
\`\`\`why
La excepción sale de \`fondo\`, atraviesa \`medio\` sin terminarla y llega al \`except\`.
\`\`\`
## parsons La puerta exigente
Ordena el programa.
\`\`\`code
def abrir(llaves):
    if llaves < 3:
        raise ValueError("faltan llaves")
    return "abierta"
try:
    print(abrir(1))
except ValueError as error:
    print(error)
\`\`\`
## write Retirar del banco
Crea la excepción \`FondosInsuficientes\`. Completa \`retirar(saldo, monto)\`: devuelve el saldo nuevo.
Con un monto de 0 o menos lanza \`ValueError\`. Si no alcanza, lanza \`FondosInsuficientes\`.
\`\`\`starter
def retirar(saldo: int, monto: int) -> int:
    return saldo - monto


def prueba(saldo: int, monto: int):
    try:
        return retirar(saldo, monto)
    except Exception as error:
        return type(error).__name__
\`\`\`
\`\`\`solution
class FondosInsuficientes(Exception):
    pass


def retirar(saldo: int, monto: int) -> int:
    if monto <= 0:
        raise ValueError("el monto debe ser mayor que 0")
    if monto > saldo:
        raise FondosInsuficientes(f"faltan {monto - saldo}")
    return saldo - monto


def prueba(saldo: int, monto: int):
    try:
        return retirar(saldo, monto)
    except Exception as error:
        return type(error).__name__
\`\`\`
\`\`\`tests
prueba(100, 30) => 70
prueba(100, 100) => 0
prueba(100, 101) => 'FondosInsuficientes'
prueba(100, -5) => 'ValueError'
prueba(100, 0) => 'ValueError'
\`\`\`
\`\`\`hints
- Una excepción propia es una clase que hereda de \`Exception\`.
- Revisa lo que está mal antes de hacer la cuenta.
- \`raise FondosInsuficientes(...)\`
\`\`\`
\`\`\`mistakes
code~return (Value|Fondos) | Devolver no es lanzar | \`return ValueError\` entrega la clase como si fuera un resultado. | Usa \`raise\`.
err~must derive from BaseException|TypeError | No es una excepción | Solo se puede lanzar algo que herede de \`Exception\`. | Escribe \`class FondosInsuficientes(Exception):\`.
\`\`\`
\`\`\`why
Las comprobaciones van al principio, y la cuenta queda sola y sin sangría.
\`\`\`

# Lupas y pruebas
\`assert condición\` detiene el programa si la condición es falsa. Es la forma más simple de escribir un **test**.
Un buen test tiene tres partes: prepara, ejecuta y comprueba. Y prueba los bordes: vacío, cero, el último.
\`pytest\` busca las funciones que empiezan con \`test_\` y las corre todas.
\`\`\`example
def doble(n: int) -> int:
    return n * 2

def test_doble() -> None:
    assert doble(3) == 6
    assert doble(0) == 0

test_doble()
print("todo bien")
\`\`\`

## predict El test que falla
\`\`\`code
def media(n):
    return sum(n) / len(n)

try:
    assert media([2, 4]) == 3
    print("primera")
    assert media([1]) == 2
    print("segunda")
except AssertionError:
    print("falla")
\`\`\`
\`\`\`why
La media de 2 y 4 es 3. La de un solo 1 es 1, no 2, y ahí salta el \`assert\`.
\`\`\`
## complete Un mensaje útil
\`\`\`code
def maximo(n):
    return sorted(n)[-1]

def test_maximo():
    [[assert]] maximo([3, 9, 4]) [[==]] 9, "debía dar el mayor"

test_maximo()
print("ok")
\`\`\`
## write Atrapa el bug
Escribe \`revisar(funcion)\`: prueba una función que debería decir si un año es bisiesto.
Devuelve \`True\` si la función es correcta y \`False\` si falla en algún caso. Las pruebas le darán una correcta y tres con bugs.
\`\`\`starter
def revisar(funcion) -> bool:
    return funcion(2024) is True


BUENA = lambda y: y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
SIN_SIGLOS = lambda y: y % 4 == 0
SIN_400 = lambda y: y % 4 == 0 and y % 100 != 0
SIEMPRE = lambda y: True
\`\`\`
\`\`\`solution
def revisar(funcion) -> bool:
    casos = {2024: True, 2023: False, 1900: False, 2000: True}
    return all(funcion(year) == esperado for year, esperado in casos.items())


BUENA = lambda y: y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)
SIN_SIGLOS = lambda y: y % 4 == 0
SIN_400 = lambda y: y % 4 == 0 and y % 100 != 0
SIEMPRE = lambda y: True
\`\`\`
\`\`\`tests
revisar(BUENA) => True
revisar(SIN_SIGLOS) => False
revisar(SIN_400) => False
revisar(SIEMPRE) => False
\`\`\`
\`\`\`hints
- Cada bug se nota en un año distinto. Busca uno para cada regla.
- Guarda los años con su respuesta esperada y compáralos todos.
- \`casos = {2024: True, 2023: False, ...}\`
\`\`\`
\`\`\`mistakes
fail=2 | Falta un siglo | 1900 se divide entre 4 y no es bisiesto. | Agrega 1900 con \`False\`.
fail=3 | Falta el siglo especial | 2000 sí es bisiesto, porque se divide entre 400. | Agrega 2000 con \`True\`.
\`\`\`
\`\`\`why
Cuatro casos bien elegidos distinguen la función buena de las otras tres. Más años iguales no aportan nada.
\`\`\`

# La hora del café | respiro
Para encontrar un bug: reprodúcelo, mira los valores y reduce el caso hasta lo mínimo.
\`breakpoint()\` detiene el programa y abre el **depurador**, donde puedes ver cada variable y avanzar línea por línea.
Un \`print(f"{x=}")\` escribe el nombre y el valor.
\`\`\`example
vida = 7
print(f"{vida=}")
print(f"{vida * 2 = }")
\`\`\`

## predict Leer un error
\`\`\`code
def pagar(oro, precio):
    return oro - precio

try:
    pagar(10)
except TypeError as e:
    print("precio" in str(e))
\`\`\`
\`\`\`why
El mensaje dice qué falta: \`missing 1 required positional argument: 'precio'\`. Leerlo ahorra mucho tiempo.
\`\`\`
## complete La pista
\`\`\`code
total = 0
for n in [4, 5]:
    total += n
    print(f"{total[[=]]}")
\`\`\`
## fix El promedio tramposo
\`promedio(notas)\` falla con una lista vacía y da mal cuando hay ceros. Debe devolver 0 si no hay notas, y contar los ceros como notas.
\`\`\`starter
def promedio(notas: list[int]) -> float:
    validas = [n for n in notas if n]
    return sum(validas) / len(validas)
\`\`\`
\`\`\`solution
def promedio(notas: list[int]) -> float:
    return sum(notas) / len(notas) if notas else 0
\`\`\`
\`\`\`tests
promedio([10, 0]) => 5.0
promedio([]) => 0
promedio([4, 6]) => 5.0
promedio([0, 0]) => 0.0
\`\`\`
\`\`\`hints
- Imprime \`validas\` con \`[10, 0]\` y mira qué falta.
- \`if n\` deja fuera los ceros. Quita ese filtro y cuida la lista vacía.
- \`... if notas else 0\`
\`\`\`
\`\`\`mistakes
err~ZeroDivisionError | Divides entre cero | Con la lista vacía, \`len\` es 0. | Devuelve 0 antes de dividir.
fail=1 | El cero desapareció | \`if n\` es falso cuando \`n\` vale 0. | Usa la lista completa.
\`\`\`
\`\`\`why
Un filtro que nadie pidió era la causa de los dos fallos.
\`\`\`

# El caso mínimo
Un buen programa separa lo que calcula de lo que lee y escribe. Así lo que calcula se puede probar solo.
Si una función usa el reloj o el azar, dáselos como parámetro: el test pasa uno fijo.
\`\`\`example
import random

def tirar(azar: random.Random) -> int:
    return azar.randint(1, 6)

print(tirar(random.Random(1)) == tirar(random.Random(1)))
\`\`\`

## predict Un doble de pruebas
\`\`\`code
def precio_final(base, descuento_de_hoy):
    return base - descuento_de_hoy()

print(precio_final(20, lambda: 5))
\`\`\`
\`\`\`why
En lugar del descuento real se pasa una función que siempre da 5. El test ya no depende del día.
\`\`\`
## parsons Un reloj falso
Ordena el programa.
\`\`\`code
def saludo(hora):
    if hora() < 12:
        return "Buenos días"
    return "Buenas tardes"
print(saludo(lambda: 9))
print(saludo(lambda: 18))
\`\`\`
## write Reintentar
Completa \`reintentar(accion, veces)\`: llama a \`accion()\` y devuelve su resultado. Si lanza \`ConnectionError\`, prueba otra vez, hasta \`veces\` intentos en total.
Si todos fallan, deja salir la última excepción. Los otros errores salen enseguida.
\`\`\`starter
def reintentar(accion, veces: int):
    return accion()


def prueba(fallos: int, veces: int, tipo=ConnectionError):
    llamadas = 0

    def accion():
        nonlocal llamadas
        llamadas += 1
        if llamadas <= fallos:
            raise tipo()
        return "ok"

    try:
        return reintentar(accion, veces), llamadas
    except Exception as error:
        return type(error).__name__, llamadas
\`\`\`
\`\`\`solution
def reintentar(accion, veces: int):
    for intento in range(veces):
        try:
            return accion()
        except ConnectionError:
            if intento == veces - 1:
                raise


def prueba(fallos: int, veces: int, tipo=ConnectionError):
    llamadas = 0

    def accion():
        nonlocal llamadas
        llamadas += 1
        if llamadas <= fallos:
            raise tipo()
        return "ok"

    try:
        return reintentar(accion, veces), llamadas
    except Exception as error:
        return type(error).__name__, llamadas
\`\`\`
\`\`\`tests
prueba(0, 3) => ('ok', 1)
prueba(2, 3) => ('ok', 3)
prueba(5, 3) => ('ConnectionError', 3)
prueba(1, 3, KeyError) => ('KeyError', 1)
\`\`\`
\`\`\`hints
- Un \`for\` con un \`try\` dentro: si sale bien, \`return\` termina todo.
- En el último intento, vuelve a lanzar lo que atrapaste.
- \`raise\` solo, sin nada detrás, relanza la excepción actual.
\`\`\`
\`\`\`mistakes
fail=3 | Se tragó el error | Al terminar los intentos la función devuelve \`None\`, como si nada. | En el último intento usa \`raise\`.
fail=4 | Reintentó lo que no debía | Un \`KeyError\` es un bug del programa: repetirlo no lo arregla. | Atrapa solo \`ConnectionError\`.
\`\`\`
\`\`\`why
\`raise\` sin argumentos conserva la excepción original con todos sus detalles.
\`\`\`

# Jefe: Suite de combate | jefe
El laboratorio tiene cinco versiones del sistema de combate. Solo una es sana.

## boss Caza de mutantes
Escribe \`detectar(combate)\`: devuelve \`True\` si la versión es correcta.
\`combate(vida, golpes)\` resta cada golpe, ignora los que son 0 o negativos, nunca baja de 0 y no modifica la lista que recibe.
Con una \`vida\` negativa debe lanzar \`ValueError\`.
\`\`\`starter
def detectar(combate) -> bool:
    return True


def base(vida, golpes):
    if vida < 0:
        raise ValueError("vida")
    return max(0, vida - sum(g for g in golpes if g > 0))


def m_cura(vida, golpes):
    if vida < 0:
        raise ValueError("vida")
    return max(0, vida - sum(golpes))


def m_negativo(vida, golpes):
    if vida < 0:
        raise ValueError("vida")
    return vida - sum(g for g in golpes if g > 0)


def m_calla(vida, golpes):
    return max(0, vida - sum(g for g in golpes if g > 0))


def m_ensucia(vida, golpes):
    resultado = base(vida, golpes)
    golpes.clear()
    return resultado
\`\`\`
\`\`\`solution
def detectar(combate) -> bool:
    casos = [(20, [5, 3], 12), (20, [], 20), (10, [-5, 4], 6), (5, [50], 0)]
    for vida, golpes, esperado in casos:
        copia = list(golpes)
        if combate(vida, golpes) != esperado or golpes != copia:
            return False
    try:
        combate(-1, [])
    except ValueError:
        return True
    return False


def base(vida, golpes):
    if vida < 0:
        raise ValueError("vida")
    return max(0, vida - sum(g for g in golpes if g > 0))


def m_cura(vida, golpes):
    if vida < 0:
        raise ValueError("vida")
    return max(0, vida - sum(golpes))


def m_negativo(vida, golpes):
    if vida < 0:
        raise ValueError("vida")
    return vida - sum(g for g in golpes if g > 0)


def m_calla(vida, golpes):
    return max(0, vida - sum(g for g in golpes if g > 0))


def m_ensucia(vida, golpes):
    resultado = base(vida, golpes)
    golpes.clear()
    return resultado
\`\`\`
\`\`\`tests
detectar(base) => True
detectar(m_cura) => False
detectar(m_negativo) => False
detectar(m_calla) => False
detectar(m_ensucia) => False
\`\`\`
\`\`\`hints
- Hay una regla por versión rota. Escribe un caso para cada una.
- Compara el resultado y también que la lista siga igual. Para la excepción hace falta un \`try\`.
- \`copia = list(golpes)\` antes de llamar.
\`\`\`
\`\`\`mistakes
err~ValueError | Tu detector se cayó | La versión sana lanza \`ValueError\` a propósito. | Rodea esa llamada con \`try\` y \`except ValueError\`.
fail=5 | Nadie miró la lista | El resultado es correcto, pero la lista quedó vacía. | Guarda una copia y compárala después.
\`\`\`
\`\`\`why
Un test que nunca falla no prueba nada. Medir cuántas versiones rotas detecta se llama *mutation testing*.
\`\`\`
`,N=`# La pila de platos
Una **pila** se usa por un solo extremo: lo último que entra es lo primero que sale. En Python basta una lista con \`append\` y \`pop\`.
Sirve para deshacer, para volver atrás y para comprobar que algo se abre y se cierra bien.
\`\`\`example
pila = []
pila.append("base")
pila.append("copa")
print(pila.pop())
print(pila)
\`\`\`

## predict Lo último primero
\`\`\`code
p = [1, 2]
p.append(3)
p.pop()
p.append(4)
print(p.pop() + p.pop())
\`\`\`
\`\`\`why
Se va el 3 y entra el 4. Luego salen 4 y 2: suman 6.
\`\`\`
## complete Volver atrás
\`\`\`code
camino = ["plaza", "torre", "sótano"]
camino.[[pop]]()
print("Estás en", camino[ [[-1]] ])
\`\`\`
## write Runas bien cerradas
Completa \`cerradas(texto)\`: dice si cada \`(\`, \`[\` y \`{\` se cierra con su pareja y en orden. Lo demás se ignora.
\`\`\`starter
def cerradas(texto: str) -> bool:
    return texto.count("(") == texto.count(")")
\`\`\`
\`\`\`solution
def cerradas(texto: str) -> bool:
    pareja = {")": "(", "]": "[", "}": "{"}
    pila = []
    for c in texto:
        if c in "([{":
            pila.append(c)
        elif c in pareja:
            if not pila or pila.pop() != pareja[c]:
                return False
    return not pila
\`\`\`
\`\`\`tests
cerradas("(a[b]{c})") => True
cerradas("([)]") => False
cerradas(")(") => False
cerradas("((") => False
cerradas("") => True
\`\`\`
\`\`\`hints
- Lo último que se abrió es lo primero que debe cerrarse.
- Al abrir, guarda. Al cerrar, saca y compara. Al final no debe quedar nada.
- \`pareja = {")": "(", ...}\`
\`\`\`
\`\`\`mistakes
err~IndexError | Cerraste sin abrir | \`pop\` de una pila vacía da un error. | Pregunta antes \`if not pila\`.
fail=4 | Quedaron abiertas | El recorrido terminó bien, pero la pila no está vacía. | Devuelve \`not pila\`.
\`\`\`
\`\`\`why
Contar no basta: \`([)]\` tiene los mismos de cada uno y aun así está mal.
\`\`\`

# La fila del ascensor
En una **cola** sale primero quien llegó primero. Con una lista, \`pop(0)\` obliga a mover todos los demás.
\`collections.deque\` saca y mete por los dos lados al instante: \`append\`, \`popleft\`, \`appendleft\`.
\`\`\`example
from collections import deque

fila = deque(["Lía", "Bo"])
fila.append("Tomo")
print(fila.popleft())
print(len(fila))
\`\`\`

## predict Quién sigue
\`\`\`code
from collections import deque

f = deque([1, 2, 3])
f.append(f.popleft())
print(list(f))
\`\`\`
\`\`\`why
El 1 sale por delante y vuelve a entrar por detrás.
\`\`\`
## parsons Turnos
Ordena el programa.
\`\`\`code
from collections import deque
fila = deque(["a", "b", "c"])
while len(fila) > 1:
    fila.append(fila.popleft())
    print("sale", fila.popleft())
print("gana", fila[0])
\`\`\`
## optimize La fila de cien mil
\`atender(n)\` simula una fila de \`n\` personas: la primera pasa al final y la siguiente se va, hasta que queda una. Devuelve su número (empiezan en 1).
Es correcta, pero demasiado lenta. Haz que termine a tiempo.
\`\`\`starter
def atender(n: int) -> int:
    fila = list(range(1, n + 1))
    while len(fila) > 1:
        fila.append(fila.pop(0))
        fila.pop(0)
    return fila[0]
\`\`\`
\`\`\`solution
from collections import deque


def atender(n: int) -> int:
    fila = deque(range(1, n + 1))
    while len(fila) > 1:
        fila.append(fila.popleft())
        fila.popleft()
    return fila[0]
\`\`\`
\`\`\`tests
atender(5) => 3
atender(1) => 1
? atender(1000000) => 951425
\`\`\`
\`\`\`hints
- ¿Cuánto trabajo hace \`pop(0)\` en una lista muy larga?
- Mover todos los elementos en cada paso es lo que cuesta. Hay una estructura que no lo hace.
- \`from collections import deque\`
\`\`\`
\`\`\`mistakes
code~pop\\(0\\) | pop(0) mueve a todos | Al quitar el primero, la lista corre a todos los demás un lugar. | Usa un \`deque\` y \`popleft()\`.
* | Todavía tarda | Cada vuelta debe costar siempre lo mismo, sin importar el largo de la fila. | Evita \`insert(0, ...)\` y los cortes dentro del bucle.
\`\`\`
\`\`\`why
\`popleft\` cuesta lo mismo con diez personas que con un millón.
\`\`\`

# Eslabones
En una **lista enlazada** cada nodo guarda un valor y la dirección del siguiente. El último apunta a \`None\`.
Agregar al principio es inmediato. Llegar al medio obliga a recorrer.
\`\`\`example
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor, self.siguiente = valor, siguiente

n = Nodo(1, Nodo(2, Nodo(3)))
while n:
    print(n.valor)
    n = n.siguiente
\`\`\`

## predict Saltarse uno
\`\`\`code
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor, self.siguiente = valor, siguiente

a = Nodo("a", Nodo("b", Nodo("c")))
a.siguiente = a.siguiente.siguiente
print(a.siguiente.valor)
\`\`\`
\`\`\`why
\`a\` ahora apunta directo a \`c\`. \`b\` se quedó sin nadie que lo señale.
\`\`\`
## complete Contar eslabones
\`\`\`code
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor, self.siguiente = valor, siguiente

cadena = Nodo(5, Nodo(6))
total = 0
while cadena is not [[None]]:
    total += 1
    cadena = cadena.[[siguiente]]
print(total)
\`\`\`
## write Dar la vuelta a la cadena
Completa \`invertir(nodo)\`: devuelve el primer nodo de la misma cadena al revés.
\`\`\`starter
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor, self.siguiente = valor, siguiente


def invertir(nodo):
    return nodo


def prueba(valores):
    cadena = None
    for v in reversed(valores):
        cadena = Nodo(v, cadena)
    cadena, salida = invertir(cadena), []
    while cadena and len(salida) < 20:
        salida.append(cadena.valor)
        cadena = cadena.siguiente
    return salida
\`\`\`
\`\`\`solution
class Nodo:
    def __init__(self, valor, siguiente=None):
        self.valor, self.siguiente = valor, siguiente


def invertir(nodo):
    anterior = None
    while nodo:
        nodo.siguiente, anterior, nodo = anterior, nodo, nodo.siguiente
    return anterior


def prueba(valores):
    cadena = None
    for v in reversed(valores):
        cadena = Nodo(v, cadena)
    cadena, salida = invertir(cadena), []
    while cadena and len(salida) < 20:
        salida.append(cadena.valor)
        cadena = cadena.siguiente
    return salida
\`\`\`
\`\`\`tests
prueba([1, 2, 3]) => [3, 2, 1]
prueba([7]) => [7]
prueba([]) => []
\`\`\`
\`\`\`hints
- Cada flecha tiene que señalar al nodo de antes.
- Guarda el siguiente antes de cambiar la flecha, o pierdes el resto.
- Tres nombres: \`anterior\`, \`nodo\` y \`siguiente\`.
\`\`\`
\`\`\`mistakes
fail=1 && code~return nodo$ | Devolviste el final del recorrido | Al terminar, \`nodo\` es \`None\`. | Devuelve \`anterior\`, que es el último nodo visitado.
err~NoneType | Una cadena puede estar vacía | \`None\` no tiene \`siguiente\`. | Usa \`while nodo:\`.
\`\`\`
\`\`\`why
Se recorre una sola vez y no se crea ningún nodo nuevo.
\`\`\`

# El mirador | respiro
Un **árbol** es un nodo con hijos. En un árbol binario de búsqueda, los menores van a la izquierda y los mayores a la derecha.
Buscar descarta la mitad en cada paso.
\`\`\`example
arbol = ((None, 3, None), 8, (None, 10, None))

def suma(nodo):
    if nodo is None:
        return 0
    izq, valor, der = nodo
    return suma(izq) + valor + suma(der)

print(suma(arbol))
\`\`\`

## predict Cuál es la altura
\`\`\`code
def altura(nodo):
    if nodo is None:
        return 0
    izq, der = nodo
    return 1 + max(altura(izq), altura(der))

print(altura(((None, None), None)))
\`\`\`
\`\`\`why
La raíz tiene un hijo a la izquierda y nada a la derecha: dos niveles.
\`\`\`
## parsons Visitar en orden
Ordena la función: primero lo de la izquierda, luego el valor y luego lo de la derecha.
\`\`\`code
def en_orden(nodo):
    if nodo is None:
        return []
    izq, valor, der = nodo
    return en_orden(izq) + [valor] + en_orden(der)
print(en_orden(((None, 1, None), 2, (None, 3, None))))
\`\`\`
## write ¿Está en el árbol?
Cada nodo es \`(izq, valor, der)\` o \`None\`. Completa \`contiene(nodo, x)\` aprovechando el orden: menores a la izquierda, mayores a la derecha.
\`\`\`starter
def contiene(nodo, x: int) -> bool:
    return False


ARBOL = (((None, 1, None), 3, (None, 6, None)), 8, (None, 10, (None, 14, None)))
\`\`\`
\`\`\`solution
def contiene(nodo, x: int) -> bool:
    while nodo is not None:
        izq, valor, der = nodo
        if x == valor:
            return True
        nodo = izq if x < valor else der
    return False


ARBOL = (((None, 1, None), 3, (None, 6, None)), 8, (None, 10, (None, 14, None)))
\`\`\`
\`\`\`tests
contiene(ARBOL, 6) => True
contiene(ARBOL, 7) => False
contiene(ARBOL, 14) => True
contiene(None, 1) => False
\`\`\`
\`\`\`hints
- En cada nodo solo hay tres casos: es ese, es menor o es mayor.
- Baja por un solo lado hasta encontrarlo o quedarte sin nodo.
- \`nodo = izq if x < valor else der\`
\`\`\`
\`\`\`mistakes
err~NoneType|cannot unpack | Llegaste al final | Un nodo \`None\` no se puede repartir en tres. | Comprueba \`nodo is not None\` antes.
fail=1,3 | Te quedaste en la raíz | Hay que seguir bajando. | Repite con el hijo que toca.
\`\`\`
\`\`\`why
Con mil nodos bien repartidos bastan unas diez comparaciones.
\`\`\`

# La cola con prisa
Un **montón** da siempre el menor al instante. En Python es el módulo \`heapq\`, que trabaja sobre una lista.
\`heappush\` agrega y \`heappop\` saca el menor. Con tuplas \`(prioridad, dato)\` se vuelve una cola de prioridad.
\`\`\`example
import heapq

tareas = []
heapq.heappush(tareas, (3, "barrer"))
heapq.heappush(tareas, (1, "apagar el fuego"))
print(heapq.heappop(tareas))
\`\`\`

## predict El orden de salida
\`\`\`code
import heapq

m = [5, 2, 9]
heapq.heapify(m)
heapq.heappush(m, 1)
print(heapq.heappop(m), heapq.heappop(m))
\`\`\`
\`\`\`why
Siempre sale el menor de los que quedan: primero 1 y luego 2.
\`\`\`
## complete Los tres mejores
\`\`\`code
import heapq

puntos = [40, 95, 12, 88, 70]
print(heapq.[[nlargest]](3, puntos))
print(heapq.[[nsmallest]](1, puntos))
\`\`\`
## optimize Unir las colas
\`tiempo(cuerdas)\`: unir dos cuerdas cuesta la suma de sus largos. Devuelve el costo mínimo para unirlas todas.
Conviene unir siempre las dos más cortas. La versión actual ordena en cada paso y no llega a tiempo.
\`\`\`starter
def tiempo(cuerdas: list[int]) -> int:
    cuerdas = list(cuerdas)
    total = 0
    while len(cuerdas) > 1:
        cuerdas.sort(reverse=True)
        nueva = cuerdas.pop() + cuerdas.pop()
        total += nueva
        cuerdas.insert(0, nueva)
    return total
\`\`\`
\`\`\`solution
import heapq


def tiempo(cuerdas: list[int]) -> int:
    monton = list(cuerdas)
    heapq.heapify(monton)
    total = 0
    while len(monton) > 1:
        nueva = heapq.heappop(monton) + heapq.heappop(monton)
        total += nueva
        heapq.heappush(monton, nueva)
    return total
\`\`\`
\`\`\`tests
tiempo([4, 3, 2, 6]) => 29
tiempo([5]) => 0
tiempo([]) => 0
? tiempo(list(range(1, 60001))) => 28112863584
\`\`\`
\`\`\`hints
- En cada paso solo hacen falta las dos más cortas, no la lista entera ordenada.
- Un montón entrega el menor y acepta nuevos sin reordenar todo.
- \`nueva = heapq.heappop(m) + heapq.heappop(m)\`
\`\`\`
\`\`\`mistakes
code~\\.sort\\(|sorted\\( | Ordenas en cada vuelta | Con 60 000 cuerdas, eso son 60 000 ordenamientos. | Usa \`heapq.heapify\` una vez y luego \`heappop\` y \`heappush\`.
err~index out of range | Faltan cuerdas | Se sacaron dos cuando quedaba una. | Repite solo mientras haya más de una.
\`\`\`
\`\`\`why
Sacar el menor de un montón cuesta el logaritmo de su tamaño, en vez de repasarlo todo.
\`\`\`

# Jefe: Deshacer y rehacer | jefe
El editor de niveles de la torre perdió su memoria.

## boss Editor con memoria
\`Editor()\` tiene \`escribir(texto)\`, \`borrar(n)\` (quita las últimas \`n\` letras), \`deshacer()\`, \`rehacer()\` y el atributo \`texto\`.
Escribir o borrar después de deshacer elimina lo que se podía rehacer. Deshacer o rehacer sin nada pendiente no hace nada.
\`\`\`starter
class Editor:
    def __init__(self) -> None:
        self.texto = ""


def simular(ordenes):
    editor = Editor()
    for orden in ordenes:
        if isinstance(orden, str) and orden not in ("<", ">"):
            editor.escribir(orden)
        elif isinstance(orden, int):
            editor.borrar(orden)
        else:
            editor.deshacer() if orden == "<" else editor.rehacer()
    return editor.texto
\`\`\`
\`\`\`solution
class Editor:
    def __init__(self) -> None:
        self.texto = ""
        self._pasado: list[str] = []
        self._futuro: list[str] = []

    def _cambiar(self, nuevo: str) -> None:
        self._pasado.append(self.texto)
        self._futuro.clear()
        self.texto = nuevo

    def escribir(self, texto: str) -> None:
        self._cambiar(self.texto + texto)

    def borrar(self, n: int) -> None:
        self._cambiar(self.texto[: max(0, len(self.texto) - n)])

    def deshacer(self) -> None:
        if self._pasado:
            self._futuro.append(self.texto)
            self.texto = self._pasado.pop()

    def rehacer(self) -> None:
        if self._futuro:
            self._pasado.append(self.texto)
            self.texto = self._futuro.pop()


def simular(ordenes):
    editor = Editor()
    for orden in ordenes:
        if isinstance(orden, str) and orden not in ("<", ">"):
            editor.escribir(orden)
        elif isinstance(orden, int):
            editor.borrar(orden)
        else:
            editor.deshacer() if orden == "<" else editor.rehacer()
    return editor.texto
\`\`\`
\`\`\`tests
simular(["torre", " alta"]) => 'torre alta'
simular(["torre", 2, "<"]) => 'torre'
simular(["a", "b", "<", "<", ">"]) => 'a'
simular(["a", "b", "<", "c", ">"]) => 'ac'
simular(["<", ">", "x"]) => 'x'
? simular(["abc", 0, 9]) => ''
\`\`\`
\`\`\`hints
- Hacen falta dos pilas: una con el pasado y otra con el futuro.
- Todo cambio nuevo guarda el texto actual en el pasado y vacía el futuro.
- Deshacer mueve el actual al futuro y recupera el último del pasado.
\`\`\`
\`\`\`mistakes
fail=4 | El futuro seguía vivo | Después de escribir algo nuevo, lo deshecho ya no se puede rehacer. | Vacía la pila del futuro en cada cambio.
err~IndexError | No había nada que deshacer | \`pop\` de una pila vacía falla. | Revisa antes si hay algo.
\`\`\`
\`\`\`why
Un solo método, \`_cambiar\`, guarda la regla. \`escribir\` y \`borrar\` no pueden olvidarla.
\`\`\`
`,P=`# Cuánto cuesta un camino
**Big-O** dice cómo crece el trabajo cuando crecen los datos. \`O(1)\` no crece, \`O(n)\` crece igual que los datos y \`O(n²)\` se dispara.
Con 1 000 datos, \`O(n²)\` son un millón de pasos. Con 100 000, diez mil millones.
\`\`\`example
def pasos(n: int) -> int:
    total = 0
    for i in range(n):
        for j in range(n):
            total += 1
    return total

print(pasos(10), pasos(20))
\`\`\`

## predict Cuántas veces
\`\`\`code
pasos = 0
n = 64
while n > 1:
    n //= 2
    pasos += 1
print(pasos)
\`\`\`
\`\`\`why
64 se parte a la mitad 6 veces. Eso es \`O(log n)\`: duplicar los datos solo agrega un paso.
\`\`\`
## complete Preguntar rápido
Buscar en un set es \`O(1)\`. En una lista es \`O(n)\`.
\`\`\`code
visitados = [[set]]()
for casilla in [3, 5, 3, 8, 5]:
    if casilla in visitados:
        print("repetida", casilla)
    visitados.[[add]](casilla)
\`\`\`
## optimize Dos que suman
\`pareja(numeros, meta)\` dice si dos números distintos de la lista suman \`meta\`. Compara todos con todos y no llega a tiempo.
\`\`\`starter
def pareja(numeros: list[int], meta: int) -> bool:
    for i in range(len(numeros)):
        for j in range(i + 1, len(numeros)):
            if numeros[i] + numeros[j] == meta:
                return True
    return False
\`\`\`
\`\`\`solution
def pareja(numeros: list[int], meta: int) -> bool:
    vistos = set()
    for n in numeros:
        if meta - n in vistos:
            return True
        vistos.add(n)
    return False
\`\`\`
\`\`\`tests
pareja([3, 8, 5], 13) => True
pareja([4], 8) => False
pareja([4, 4], 8) => True
? pareja(list(range(0, 200000, 2)), 7) => False
\`\`\`
\`\`\`hints
- Para cada número ya sabes cuál le falta.
- Recuerda los que ya viste en algo que responda al instante.
- \`if meta - n in vistos:\`
\`\`\`
\`\`\`mistakes
fail=2 | Un número no es su propia pareja | Guardaste el 4 antes de preguntar por su pareja. | Pregunta primero y guarda después.
code~\\[\\][\\s\\S]*in vistos | Una lista también se recorre | \`in\` sobre una lista mira uno por uno. | Usa \`set()\`.
\`\`\`
\`\`\`why
Cambiar memoria por tiempo: el set crece, pero cada pregunta cuesta lo mismo.
\`\`\`

# La mitad de la mitad
La **búsqueda binaria** encuentra un valor en una lista ordenada: mira el del medio y descarta la mitad que no sirve.
Un millón de datos se resuelven en 20 pasos. El módulo \`bisect\` ya la trae.
\`\`\`example
from bisect import bisect_left

niveles = [2, 5, 9, 14, 20]
print(bisect_left(niveles, 9))
print(bisect_left(niveles, 10))
\`\`\`

## predict El centro
\`\`\`code
datos = [1, 4, 6, 9, 12, 15]
bajo, alto = 0, len(datos) - 1
while bajo <= alto:
    medio = (bajo + alto) // 2
    print(datos[medio])
    if datos[medio] < 12:
        bajo = medio + 1
    elif datos[medio] > 12:
        alto = medio - 1
    else:
        break
\`\`\`
\`\`\`why
Empieza en la posición 2, el 6. Es menor, así que sigue por la derecha: posición 4, el 12.
\`\`\`
## parsons Adivinar el número
Ordena la búsqueda.
\`\`\`code
bajo, alto = 1, 100
while bajo < alto:
    medio = (bajo + alto) // 2
    if medio < 70:
        bajo = medio + 1
    else:
        alto = medio
print(bajo)
\`\`\`
## write La primera grieta
\`primera(rota, n)\`: las piedras van de 1 a \`n\`, y desde alguna en adelante todas están rotas. \`rota(i)\` dice si la piedra \`i\` lo está.
Devuelve la primera rota, con pocas preguntas. Siempre hay al menos una.
\`\`\`starter
def primera(rota, n: int) -> int:
    pass


def prueba(grieta: int, n: int):
    preguntas = 0

    def rota(i: int) -> bool:
        nonlocal preguntas
        preguntas += 1
        return i >= grieta

    return primera(rota, n), preguntas <= 22
\`\`\`
\`\`\`solution
def primera(rota, n: int) -> int:
    bajo, alto = 1, n
    while bajo < alto:
        medio = (bajo + alto) // 2
        if rota(medio):
            alto = medio
        else:
            bajo = medio + 1
    return bajo


def prueba(grieta: int, n: int):
    preguntas = 0

    def rota(i: int) -> bool:
        nonlocal preguntas
        preguntas += 1
        return i >= grieta

    return primera(rota, n), preguntas <= 22
\`\`\`
\`\`\`tests
prueba(4, 10) => (4, True)
prueba(1, 1) => (1, True)
prueba(1000000, 1000000) => (1000000, True)
prueba(1, 1000000) => (1, True)
\`\`\`
\`\`\`hints
- Si la del medio está rota, la primera está ahí o antes.
- Guarda un rango que siempre contenga la respuesta y pártelo.
- Rota: \`alto = medio\`. Sana: \`bajo = medio + 1\`.
\`\`\`
\`\`\`mistakes
code~alto = medio - 1 | Quizá era esa | Si la del medio está rota puede ser la primera. Al restar 1 la descartas. | Usa \`alto = medio\`.
code~bajo = medio$ | El rango no se achica | Con dos piedras, \`medio\` es \`bajo\` y el bucle no termina. | Usa \`bajo = medio + 1\`.
\`\`\`
\`\`\`why
El rango siempre contiene la respuesta, y se achica en cada vuelta. Esas dos cosas prueban que funciona.
\`\`\`

# Ordenar a los perdidos
\`sorted\` ordena en \`O(n log n)\`. Con \`key\` decides por qué: \`sorted(gente, key=lambda p: p.edad)\`.
El orden de Python es **estable**: los que empatan conservan el orden que traían.
Para ordenar por dos cosas, usa una tupla.
\`\`\`example
equipo = [("Bo", 3), ("Ana", 5), ("Lía", 3)]
print(sorted(equipo, key=lambda p: (-p[1], p[0])))
\`\`\`

## predict Dos criterios
\`\`\`code
cartas = ["bb", "a", "cc", "ddd"]
print(sorted(cartas, key=len))
print(sorted(cartas, key=len, reverse=True)[0])
\`\`\`
\`\`\`why
Por largo: \`a\`, luego \`bb\` y \`cc\` en el orden que traían, y \`ddd\`.
\`\`\`
## complete La tabla de posiciones
Más puntos primero. En empate, por nombre.
\`\`\`code
tabla = {"Lía": 9, "Bo": 12, "Ana": 9}
orden = sorted(tabla.items(), [[key]]=lambda p: ([[-]]p[1], p[0]))
print([nombre for nombre, _ in orden])
\`\`\`
## write Salas sin choque
\`salas(reservas)\`: cada reserva es \`(inicio, fin)\`. Devuelve cuántas salas hacen falta como mínimo.
Una reserva que empieza justo cuando otra termina puede usar la misma sala.
\`\`\`starter
def salas(reservas: list[tuple[int, int]]) -> int:
    return len(reservas)
\`\`\`
\`\`\`solution
def salas(reservas: list[tuple[int, int]]) -> int:
    cambios = sorted([(i, 1) for i, _ in reservas] + [(f, -1) for _, f in reservas])
    ocupadas = maximo = 0
    for _, cambio in cambios:
        ocupadas += cambio
        maximo = max(maximo, ocupadas)
    return maximo
\`\`\`
\`\`\`tests
salas([(9, 11), (10, 12), (11, 13)]) => 2
salas([(9, 10), (10, 11)]) => 1
salas([]) => 0
salas([(1, 9), (2, 8), (3, 7)]) => 3
\`\`\`
\`\`\`hints
- Piensa en una línea de tiempo: cada inicio suma una sala y cada fin la libera.
- Ordena todos los cambios y lleva la cuenta de las ocupadas.
- Con \`(hora, -1)\` y \`(hora, 1)\`, los finales van antes en caso de empate.
\`\`\`
\`\`\`mistakes
fail=2 | Contaste el cambio de turno | A las 10 una termina y otra empieza: caben en la misma sala. | Procesa los finales antes que los inicios.
fail=1 | No todas se cruzan | La primera y la tercera no coinciden en ningún momento. | Cuenta cuántas hay ocupadas a la vez.
\`\`\`
\`\`\`why
Ordenar los momentos convierte un problema de comparar todos con todos en un solo recorrido.
\`\`\`

# El claro tranquilo | respiro
Dos dedos sobre una lista: a veces basta con mover un índice desde cada punta, o una ventana que avanza.
La técnica se llama **dos punteros** y suele convertir \`O(n²)\` en \`O(n)\`.
\`\`\`example
texto = "reconocer"
i, j = 0, len(texto) - 1
while i < j and texto[i] == texto[j]:
    i, j = i + 1, j - 1
print("capicúa" if i >= j else "no")
\`\`\`

## predict La ventana
\`\`\`code
n = [2, 1, 5, 1, 3]
suma = sum(n[:2])
mejor = suma
for i in range(2, len(n)):
    suma += n[i] - n[i - 2]
    mejor = max(mejor, suma)
print(mejor)
\`\`\`
\`\`\`why
Cada paso suma el que entra y resta el que sale: 3, 6, 6, 4. El mejor par suma 6.
\`\`\`
## parsons Juntar filas ordenadas
Ordena el programa.
\`\`\`code
a, b, salida = [1, 4], [2, 3, 9], []
while a and b:
    salida.append(a.pop(0) if a[0] < b[0] else b.pop(0))
salida += a + b
print(salida)
\`\`\`
## write La racha sin repetir
\`racha(texto)\`: devuelve el largo del trozo seguido más largo sin letras repetidas.
\`\`\`starter
def racha(texto: str) -> int:
    return len(set(texto))
\`\`\`
\`\`\`solution
def racha(texto: str) -> int:
    ultima: dict[str, int] = {}
    inicio = mejor = 0
    for i, letra in enumerate(texto):
        inicio = max(inicio, ultima.get(letra, -1) + 1)
        ultima[letra] = i
        mejor = max(mejor, i - inicio + 1)
    return mejor
\`\`\`
\`\`\`tests
racha("abcabcbb") => 3
racha("bbbb") => 1
racha("pwwkew") => 3
racha("") => 0
racha("abba") => 2
\`\`\`
\`\`\`hints
- Imagina una ventana que crece por la derecha.
- Al repetir una letra, la ventana empieza justo después de su aparición anterior.
- \`inicio = max(inicio, ultima[letra] + 1)\`
\`\`\`
\`\`\`mistakes
fail=5 | La ventana retrocedió | En \`abba\`, la segunda \`a\` apareció antes del inicio actual. | Usa \`max(inicio, ...)\` para no volver atrás.
fail=3 | Tiene que ser seguido | \`pwke\` no está junto en el texto. | Mide una ventana, no el set de letras.
\`\`\`
\`\`\`why
Cada letra entra y sale de la ventana una sola vez.
\`\`\`

# Hilos en el laberinto
Un **grafo** son puntos unidos por caminos. **BFS** explora por capas con una cola: encuentra el camino más corto.
**DFS** sigue un camino hasta el final con una pila: sirve para recorrerlo todo.
Marca lo visitado o darás vueltas para siempre.
\`\`\`example
from collections import deque

mapa = {"a": ["b", "c"], "b": ["d"], "c": ["d"], "d": []}
cola, vistos = deque(["a"]), {"a"}
while cola:
    lugar = cola.popleft()
    print(lugar)
    for otro in mapa[lugar]:
        if otro not in vistos:
            vistos.add(otro)
            cola.append(otro)
\`\`\`

## predict En profundidad
\`\`\`code
mapa = {1: [2, 3], 2: [4], 3: [], 4: []}

def recorrer(n):
    print(n)
    for otro in mapa[n]:
        recorrer(otro)

recorrer(1)
\`\`\`
\`\`\`why
Baja por el 2 hasta el final, que es el 4, antes de volver por el 3.
\`\`\`
## complete Contar islas
\`\`\`code
islas = {"a": ["b"], "b": ["a"], "c": []}
vistos, grupos = set(), 0
for lugar in islas:
    if lugar in vistos:
        [[continue]]
    grupos += 1
    pila = [lugar]
    while pila:
        actual = pila.[[pop]]()
        if actual not in vistos:
            vistos.add(actual)
            pila += islas[actual]
print(grupos)
\`\`\`
## write El slime te persigue
\`pasos(mapa)\`: el mapa es una lista de textos con \`S\` (slime), \`T\` (tú), \`.\` (libre) y \`#\` (muro). El slime se mueve en cuatro direcciones.
Devuelve la menor cantidad de pasos hasta ti, o -1 si no llega.
\`\`\`starter
def pasos(mapa: list[str]) -> int:
    return -1
\`\`\`
\`\`\`solution
from collections import deque


def pasos(mapa: list[str]) -> int:
    casillas = {(f, c): x for f, fila in enumerate(mapa) for c, x in enumerate(fila)}
    inicio = next(pos for pos, x in casillas.items() if x == "S")
    cola, vistos = deque([(inicio, 0)]), {inicio}
    while cola:
        (f, c), n = cola.popleft()
        if casillas[f, c] == "T":
            return n
        for otra in ((f + 1, c), (f - 1, c), (f, c + 1), (f, c - 1)):
            if casillas.get(otra, "#") != "#" and otra not in vistos:
                vistos.add(otra)
                cola.append((otra, n + 1))
    return -1
\`\`\`
\`\`\`tests
pasos(["S.T"]) => 2
pasos(["S#T"]) => -1
pasos(["S..", ".#.", "..T"]) => 4
pasos(["S...", ".##.", "...T"]) => 5
? pasos(["S" + "." * 60] + ["." * 61] * 59 + ["." * 60 + "T"]) => 120
\`\`\`
\`\`\`hints
- El camino más corto pide explorar por capas.
- La cola guarda la casilla y cuántos pasos llevas. Marca al meter, no al sacar.
- \`cola.append((otra, n + 1))\`
\`\`\`
\`\`\`mistakes
code~\\.pop\\(\\) | Eso es DFS | Sacar del final explora un camino hasta el fondo, y el primero que llega no es el más corto. | Usa \`popleft()\`.
err~IndexError | Te saliste del mapa | Las casillas del borde tienen vecinas que no existen. | Comprueba los límites, o usa un diccionario con \`get\`.
\`\`\`
\`\`\`why
BFS visita primero todo lo que está a 1 paso, luego a 2. Cuando llega a ti, no puede haber un camino más corto.
\`\`\`

# Jefe: El camino barato | jefe
En el laberinto hay barro, y cruzarlo cuesta más.

## boss Buscador de caminos
\`camino(mapa)\`: cada casilla es un dígito, lo que cuesta entrar en ella, o \`#\`, un muro. Sales de la esquina superior izquierda, sin pagarla, y vas a la inferior derecha en cuatro direcciones.
Devuelve el menor costo, o -1 si no se puede.
\`\`\`starter
def camino(mapa: list[str]) -> int:
    return -1
\`\`\`
\`\`\`solution
import heapq


def camino(mapa: list[str]) -> int:
    alto, ancho = len(mapa), len(mapa[0])
    mejor = {(0, 0): 0}
    monton = [(0, 0, 0)]
    while monton:
        costo, f, c = heapq.heappop(monton)
        if (f, c) == (alto - 1, ancho - 1):
            return costo
        if costo > mejor[f, c]:
            continue
        for nf, nc in ((f + 1, c), (f - 1, c), (f, c + 1), (f, c - 1)):
            if 0 <= nf < alto and 0 <= nc < ancho and mapa[nf][nc] != "#":
                nuevo = costo + int(mapa[nf][nc])
                if nuevo < mejor.get((nf, nc), nuevo + 1):
                    mejor[nf, nc] = nuevo
                    heapq.heappush(monton, (nuevo, nf, nc))
    return -1
\`\`\`
\`\`\`tests
camino(["11", "11"]) => 2
camino(["191", "111"]) => 3
camino(["1#1", "##1"]) => -1
camino(["199", "111", "991"]) => 4
camino(["5"]) => 0
? camino(["1" * 120] * 120) => 238
? camino(["19111", "19191", "11191"]) => 10
\`\`\`
\`\`\`hints
- BFS cuenta pasos, y aquí cada paso cuesta distinto.
- Explora siempre la casilla más barata alcanzada hasta ahora: es el algoritmo de Dijkstra.
- Un montón con \`(costo, fila, columna)\`.
\`\`\`
\`\`\`mistakes
code~popleft | Una cola no mira el precio | BFS trata igual el barro y la piedra. | Usa \`heapq\` ordenado por costo.
fail=5 | La salida puede ser la entrada | Con una sola casilla no te mueves. | El costo de la primera es 0.
\`\`\`
\`\`\`why
Al sacar una casilla del montón, su costo ya es el definitivo: cualquier otro camino hasta ella pasa por algo igual o más caro.
\`\`\`
`,F='# El eco\nUna función **recursiva** se llama a sí misma con un problema más pequeño.\nNecesita un **caso base**, que contesta sin llamar a nadie. Sin él, nunca termina.\n```example\ndef cuenta(n: int) -> None:\n    if n == 0:\n        print("¡Cima!")\n        return\n    print(n)\n    cuenta(n - 1)\n\ncuenta(3)\n```\n\n## predict El eco al volver\n```code\ndef eco(n):\n    if n == 0:\n        return\n    eco(n - 1)\n    print(n)\n\neco(3)\n```\n```why\nEl `print` va después de la llamada, así que se escribe al volver: primero la más profunda.\n```\n## complete Factorial\n```code\ndef factorial(n):\n    if n == [[0]]:\n        return 1\n    return n * factorial([[n - 1]])\n\nprint(factorial(5))\n```\n## write Cajas dentro de cajas\n`total(caja)`: una caja es una lista con números y otras cajas. Devuelve la suma de todos los números.\n```starter\ndef total(caja: list) -> int:\n    return sum(caja)\n```\n```solution\ndef total(caja: list) -> int:\n    return sum(total(x) if isinstance(x, list) else x for x in caja)\n```\n```tests\ntotal([1, [2, 3], [4, [5]]]) => 15\ntotal([]) => 0\ntotal([[[7]]]) => 7\ntotal([1, []]) => 1\n```\n```hints\n- Cada elemento es un número o una caja más pequeña.\n- Si es una lista, la respuesta es `total` de esa lista. Si no, el propio número.\n- `isinstance(x, list)`\n```\n```mistakes\nerr~unsupported operand | Sumaste una lista | `sum` se encontró una caja donde esperaba un número. | Llama a `total` con cada caja de dentro.\ncode~sum\\(sum | Solo un nivel | Las cajas pueden tener cualquier profundidad. | Deja que la función se llame a sí misma.\n```\n```why\nEl caso base está escondido: una caja vacía suma 0 sin llamar a nadie.\n```\n\n# Partir la montaña\n**Divide y vencerás**: parte el problema, resuelve cada parte y une las respuestas. Así funcionan los mejores ordenamientos.\n```example\ndef mayor(n: list[int]) -> int:\n    if len(n) == 1:\n        return n[0]\n    medio = len(n) // 2\n    return max(mayor(n[:medio]), mayor(n[medio:]))\n\nprint(mayor([4, 9, 2, 7]))\n```\n\n## predict Potencia rápida\n```code\nllamadas = 0\n\ndef potencia(b, e):\n    global llamadas\n    llamadas += 1\n    if e == 0:\n        return 1\n    mitad = potencia(b, e // 2)\n    return mitad * mitad * (b if e % 2 else 1)\n\nprint(potencia(2, 10), llamadas)\n```\n```why\n10, 5, 2, 1 y 0: cinco llamadas en lugar de diez multiplicaciones.\n```\n## parsons Torres de Hanói\nOrdena la función que cuenta los movimientos.\n```code\ndef hanoi(discos):\n    if discos == 0:\n        return 0\n    arriba = hanoi(discos - 1)\n    return arriba + 1 + arriba\nprint(hanoi(4))\n```\n## write Ordenar por mezcla\n`ordenar(n)`: devuelve la lista ordenada. Parte por la mitad, ordena cada una y mézclalas. Sin `sorted` ni `sort`.\n```starter\ndef ordenar(n: list[int]) -> list[int]:\n    return n\n```\n```solution\ndef ordenar(n: list[int]) -> list[int]:\n    if len(n) <= 1:\n        return n[:]\n    medio = len(n) // 2\n    a, b = ordenar(n[:medio]), ordenar(n[medio:])\n    salida, i, j = [], 0, 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]:\n            salida.append(a[i])\n            i += 1\n        else:\n            salida.append(b[j])\n            j += 1\n    return salida + a[i:] + b[j:]\n```\n```tests\nordenar([5, 2, 9, 1]) => [1, 2, 5, 9]\nordenar([]) => []\nordenar([3, 3, 1]) => [1, 3, 3]\nordenar([-1, -5, 0]) => [-5, -1, 0]\n? ordenar(list(range(20000, 0, -1)))[:3] => [1, 2, 3]\n```\n```rules\nforbid sorted\\(|\\.sort\\( :: Esta vez el orden lo pones tú.\n```\n```hints\n- Una lista de 0 o 1 elementos ya está ordenada.\n- Para mezclar, compara el primero de cada mitad y toma el menor.\n- Al terminar una mitad, agrega lo que quede de la otra.\n```\n```mistakes\nerr~RecursionError | No hay caso base | La lista vacía se parte en dos listas vacías, para siempre. | Devuelve la lista si tiene 1 elemento o menos.\nfail=1 | Se perdieron elementos | Cuando una mitad se acaba, la otra todavía tiene. | Suma `a[i:] + b[j:]` al final.\n```\n```why\nHay `log n` niveles y cada uno mezcla `n` elementos: `O(n log n)`.\n```\n\n# Volver sobre tus pasos\nEl **backtracking** prueba una opción, sigue, y si no lleva a nada la deshace y prueba otra.\nLa forma es siempre la misma: elegir, explorar, deshacer.\n```example\ndef combinar(letras: str, elegidas: str = "") -> None:\n    if len(elegidas) == 2:\n        print(elegidas)\n        return\n    for letra in letras:\n        if letra not in elegidas:\n            combinar(letras, elegidas + letra)\n\ncombinar("abc")\n```\n\n## predict Todos los subconjuntos\n```code\ndef grupos(n):\n    if not n:\n        return [[]]\n    resto = grupos(n[1:])\n    return resto + [ [n[0]] + g for g in resto]\n\nprint(len(grupos([1, 2, 3])))\n```\n```why\nCada elemento está o no está: 2 × 2 × 2 = 8 grupos, contando el vacío.\n```\n## complete Elegir y deshacer\n```code\ndef caminos(actual, faltan, salida):\n    if faltan == 0:\n        salida.append("".join(actual))\n        return\n    for paso in "ab":\n        actual.[[append]](paso)\n        caminos(actual, faltan - 1, salida)\n        actual.[[pop]]()\n\nsalida = []\ncaminos([], 2, salida)\nprint(salida)\n```\n## write Las reinas de la cima\n`reinas(n)`: ¿de cuántas formas se pueden poner `n` reinas en un tablero de `n` por `n` sin que se ataquen? Se atacan en fila, columna y diagonal.\n```starter\ndef reinas(n: int) -> int:\n    return 0\n```\n```solution\ndef reinas(n: int) -> int:\n    def poner(fila: int, columnas: set, suma: set, resta: set) -> int:\n        if fila == n:\n            return 1\n        return sum(\n            poner(fila + 1, columnas | {c}, suma | {fila + c}, resta | {fila - c})\n            for c in range(n)\n            if c not in columnas and fila + c not in suma and fila - c not in resta\n        )\n\n    return poner(0, set(), set(), set())\n```\n```tests\nreinas(1) => 1\nreinas(3) => 0\nreinas(4) => 2\nreinas(6) => 4\n? reinas(8) => 92\n```\n```hints\n- Hay exactamente una reina por fila, así que decide una columna en cada fila.\n- Dos casillas comparten diagonal si `fila + columna` o `fila - columna` coinciden.\n- Si llegas a la fila `n`, encontraste una forma.\n```\n```mistakes\nfail=3 | Las diagonales también atacan | Sin mirar las diagonales salen todas las combinaciones de columnas. | Guarda `fila + c` y `fila - c`.\nfail=1 | Una reina sola cabe | Con `n = 1` hay una forma. | Devuelve 1 al completar todas las filas.\n```\n```why\nCrear sets nuevos en cada llamada deshace la elección sin escribir nada.\n```\n\n# El refugio | respiro\n**Memoización**: guarda cada respuesta para no calcularla dos veces. En Python basta `@cache` encima de la función.\nSirve cuando el mismo subproblema aparece muchas veces.\n```example\nfrom functools import cache\n\n@cache\ndef fib(n: int) -> int:\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(80))\n```\n\n## predict Cuántas veces se calcula\n```code\nfrom functools import cache\n\nveces = 0\n\n@cache\ndef doble(n):\n    global veces\n    veces += 1\n    return n * 2\n\nprint(doble(4) + doble(4) + doble(5))\nprint(veces)\n```\n```why\nLa segunda `doble(4)` ya estaba guardada. Solo se calculan la del 4 y la del 5.\n```\n## complete Memoria a mano\n```code\nmemoria = {}\n\ndef fib(n):\n    if n < 2:\n        return n\n    if n not in [[memoria]]:\n        memoria[ [[n]] ] = fib(n - 1) + fib(n - 2)\n    return memoria[n]\n\nprint(fib(40))\n```\n## optimize Subir la escalera\n`formas(n)`: ¿de cuántas maneras se sube una escalera de `n` escalones, dando pasos de 1, 2 o 3? La función es correcta, pero nunca termina con 60.\n```starter\ndef formas(n: int) -> int:\n    if n < 0:\n        return 0\n    if n == 0:\n        return 1\n    return formas(n - 1) + formas(n - 2) + formas(n - 3)\n```\n```solution\nfrom functools import cache\n\n\n@cache\ndef formas(n: int) -> int:\n    if n < 0:\n        return 0\n    if n == 0:\n        return 1\n    return formas(n - 1) + formas(n - 2) + formas(n - 3)\n```\n```tests\nformas(3) => 4\nformas(0) => 1\nformas(5) => 13\n? formas(60) => 4680045560037375\n```\n```hints\n- `formas(10)` se calcula miles de veces con la misma respuesta.\n- Guarda cada resultado la primera vez.\n- `from functools import cache`\n```\n```mistakes\nerr~NameError.*cache | Falta el import | `cache` vive en el módulo `functools`. | Escribe `from functools import cache`.\n* | Sigue recalculando | El árbol de llamadas crece casi al doble con cada escalón. | Pon `@cache` encima de `def`, o usa un bucle con tres variables.\n```\n```why\nCon memoria hay 60 respuestas distintas que calcular, en lugar de billones de llamadas.\n```\n\n# Desde abajo\nLa **programación dinámica** llena una tabla desde los casos pequeños hasta el grande.\nPara diseñarla: di qué significa `mejor[i]`, cómo sale de los anteriores y cuánto vale el primero.\n```example\nmonedas = [1, 5, 10]\nmejor = [0]\nfor monto in range(1, 13):\n    mejor.append(1 + min(mejor[monto - m] for m in monedas if m <= monto))\nprint(mejor[12])\n```\n\n## predict Caminos en el mapa\n```code\nfila = [1, 1, 1]\nfor _ in range(2):\n    for c in range(1, 3):\n        fila[c] += fila[c - 1]\nprint(fila)\n```\n```why\nCada casilla suma los caminos que llegan de arriba y de la izquierda: 1, 2, 3 y luego 1, 3, 6.\n```\n## parsons Robar sin despertar\nNo puedes tomar dos cofres seguidos. Ordena el programa que halla el mayor botín.\n```code\ncofres = [5, 1, 1, 9]\ncon, sin = 0, 0\nfor oro in cofres:\n    con, sin = sin + oro, max(con, sin)\nprint(max(con, sin))\n```\n## write La cadena que sube\n`subida(alturas)`: devuelve el largo de la subsecuencia creciente más larga. No tienen que estar seguidas, pero sí en orden.\n```starter\ndef subida(alturas: list[int]) -> int:\n    return len(alturas)\n```\n```solution\nfrom bisect import bisect_left\n\n\ndef subida(alturas: list[int]) -> int:\n    colas: list[int] = []\n    for altura in alturas:\n        lugar = bisect_left(colas, altura)\n        colas[lugar : lugar + 1] = [altura]\n    return len(colas)\n```\n```tests\nsubida([10, 9, 2, 5, 3, 7]) => 3\nsubida([1, 2, 3]) => 3\nsubida([5, 5, 5]) => 1\nsubida([]) => 0\n```\n```hints\n- `mejor[i]` puede ser la subida más larga que termina en la posición `i`.\n- Para cada `i`, mira las anteriores más bajas y toma la mejor más 1.\n- `mejor[i] = 1 + max(mejor[j] for j ... if alturas[j] < alturas[i])`\n```\n```mistakes\nerr~empty|max\\(\\) | Nadie delante | El primero no tiene anteriores, y una lista vacía tampoco. | Usa `max(..., default=0)`.\nfail=3 | Tiene que subir | Dos alturas iguales no suben. | Compara con `<`.\n```\n```why\nLa versión con tabla es `O(n²)` y es suficiente. La de referencia usa búsqueda binaria y es `O(n log n)`.\n```\n\n# Jefe: La mochila óptima | jefe\nEn la cima está el tesoro, y tu mochila aguanta un peso limitado.\n\n## boss El botín perfecto\n`botin(objetos, limite)`: cada objeto es `(nombre, peso, valor)` y solo hay uno de cada uno.\nDevuelve `(valor_total, nombres)` con el mayor valor que cabe. Los nombres van en el orden de la lista. No habrá empates.\n```starter\ndef botin(objetos: list[tuple[str, int, int]], limite: int) -> tuple[int, list[str]]:\n    return 0, []\n```\n```solution\ndef botin(objetos: list[tuple[str, int, int]], limite: int) -> tuple[int, list[str]]:\n    mejor: list[tuple[int, list[str]]] = [(0, [])] * (limite + 1)\n    for nombre, peso, valor in objetos:\n        for cabe in range(limite, peso - 1, -1):\n            total, nombres = mejor[cabe - peso]\n            if total + valor > mejor[cabe][0]:\n                mejor[cabe] = (total + valor, nombres + [nombre])\n    return mejor[limite]\n```\n```tests\nbotin([("gema", 1, 10), ("arpa", 5, 40), ("yunque", 6, 45)], 7) => (55, [\'gema\', \'yunque\'])\nbotin([("roca", 9, 1)], 5) => (0, [])\nbotin([("a", 3, 30), ("b", 3, 31), ("c", 5, 50)], 6) => (61, [\'a\', \'b\'])\nbotin([], 10) => (0, [])\n? botin([(f"o{i}", i % 9 + 1, i * 7 % 50 + i) for i in range(60)], 100)[0] => 1960\n```\n```hints\n- Tomar siempre lo de más valor no funciona: mira la tercera prueba.\n- `mejor[p]` es lo mejor que cabe en un peso `p`. Cada objeto mejora la tabla.\n- Recorre los pesos de mayor a menor, o usarás el mismo objeto dos veces.\n```\n```mistakes\ncode~sorted\\(|\\.sort\\( | El codicioso pierde | Elegir por valor o por valor entre peso deja huecos que otra combinación llena mejor. | Llena una tabla con todos los pesos.\nfail=1 && code~range\\(peso, limite | Usaste algo dos veces | Al subir por los pesos, la casilla anterior ya incluye el mismo objeto. | Recorre de `limite` hacia abajo.\n```\n```why\nSon `objetos × limite` pasos, en lugar de probar las 2⁶⁰ combinaciones.\n```\n',re=`# El yunque perezoso
Un **generador** entrega valores uno por uno con \`yield\`, solo cuando se los piden. No guarda la lista entera.
Sirve para datos enormes o infinitos. \`(x * 2 for x in datos)\` es un generador en una línea.
\`\`\`example
from itertools import islice

def pares():
    n = 0
    while True:
        yield n
        n += 2

print(list(islice(pares(), 4)))
\`\`\`

## predict Cuándo corre
\`\`\`code
def chispas():
    print("enciende")
    yield 1
    yield 2

g = chispas()
print("listo")
print(next(g))
\`\`\`
\`\`\`why
Llamar a la función no ejecuta nada. El código empieza con el primer \`next\`.
\`\`\`
## complete Leer por partes
\`\`\`code
def lotes(datos, n):
    for i in range(0, len(datos), n):
        [[yield]] datos[i:i + n]

for lote in lotes([1, 2, 3, 4, 5], 2):
    print(lote)
\`\`\`
## write Ventanas
\`ventanas(datos, n)\`: generador que entrega tuplas de \`n\` elementos seguidos. \`datos\` puede ser cualquier cosa que se recorra, incluso infinita.
\`\`\`starter
from itertools import count, islice


def ventanas(datos, n: int):
    yield tuple(datos)
\`\`\`
\`\`\`solution
from collections import deque
from itertools import count, islice


def ventanas(datos, n: int):
    ventana = deque(maxlen=n)
    for x in datos:
        ventana.append(x)
        if len(ventana) == n:
            yield tuple(ventana)
\`\`\`
\`\`\`tests
list(ventanas([1, 2, 3, 4], 2)) => [(1, 2), (2, 3), (3, 4)]
list(ventanas("ab", 3)) => []
list(islice(ventanas(count(), 3), 2)) => [(0, 1, 2), (1, 2, 3)]
\`\`\`
\`\`\`hints
- No puedes convertir en lista algo infinito.
- Guarda solo los últimos \`n\` y entrega cuando haya suficientes.
- \`deque(maxlen=n)\` descarta el más viejo sin que se lo pidas.
\`\`\`
\`\`\`mistakes
code~list\\(datos\\)|len\\(datos\\) | Lo infinito no cabe | \`count()\` nunca termina, así que tampoco \`list(count())\`. | Recorre con \`for\` y ve entregando.
code~yield ventana$ | Siempre es el mismo objeto | Todos los resultados terminan mostrando la última ventana. | Entrega una copia: \`tuple(ventana)\`.
\`\`\`
\`\`\`why
Solo hay \`n\` elementos en memoria, aunque los datos no terminen nunca.
\`\`\`

# Envolver el acero
Un **decorador** es una función que recibe otra y devuelve una versión envuelta. \`@medir\` encima de \`def f\` equivale a \`f = medir(f)\`.
\`functools.wraps\` conserva el nombre original.
\`\`\`example
from functools import wraps

def ruidoso(f):
    @wraps(f)
    def envuelta(*args, **kwargs):
        print("¡clang!")
        return f(*args, **kwargs)
    return envuelta

@ruidoso
def forjar(n):
    return n * 2

print(forjar(4))
\`\`\`

## predict Dos capas
\`\`\`code
def a(f):
    return lambda: "a" + f()

def b(f):
    return lambda: "b" + f()

@a
@b
def base():
    return "."

print(base())
\`\`\`
\`\`\`why
El de abajo envuelve primero: \`a(b(base))\`. Por fuera queda \`a\`.
\`\`\`
## parsons Contar llamadas
Ordena el programa.
\`\`\`code
def contar(f):
    def envuelta(*args):
        envuelta.veces += 1
        return f(*args)
    envuelta.veces = 0
    return envuelta
@contar
def golpe(n):
    return n
golpe(1), golpe(2)
print(golpe.veces)
\`\`\`
## write Un decorador con datos
Escribe \`limitar(maximo)\`: un decorador que deja llamar a la función \`maximo\` veces. Después devuelve \`None\` sin ejecutarla.
Debe conservar el nombre de la función.
\`\`\`starter
from functools import wraps


def limitar(maximo: int):
    def decorador(f):
        return f

    return decorador


def prueba(maximo: int, llamadas: int):
    @limitar(maximo)
    def golpe(n, fuerza=1):
        return n * fuerza

    return [golpe(i, fuerza=2) for i in range(1, llamadas + 1)], golpe.__name__
\`\`\`
\`\`\`solution
from functools import wraps


def limitar(maximo: int):
    def decorador(f):
        quedan = maximo

        @wraps(f)
        def envuelta(*args, **kwargs):
            nonlocal quedan
            if quedan == 0:
                return None
            quedan -= 1
            return f(*args, **kwargs)

        return envuelta

    return decorador


def prueba(maximo: int, llamadas: int):
    @limitar(maximo)
    def golpe(n, fuerza=1):
        return n * fuerza

    return [golpe(i, fuerza=2) for i in range(1, llamadas + 1)], golpe.__name__
\`\`\`
\`\`\`tests
prueba(2, 3) => ([2, 4, None], 'golpe')
prueba(0, 1) => ([None], 'golpe')
prueba(5, 1) => ([2], 'golpe')
\`\`\`
\`\`\`hints
- Son tres funciones, una dentro de otra: recibe el dato, recibe la función y hace el trabajo.
- La cuenta vive en la de en medio, y la de dentro la cambia con \`nonlocal\`.
- \`@wraps(f)\` encima de la función que envuelve.
\`\`\`
\`\`\`mistakes
err~UnboundLocalError | Falta nonlocal | Al asignar \`quedan\`, Python lo toma como una variable nueva. | Escribe \`nonlocal quedan\`.
err~unexpected keyword | Se perdieron los argumentos | La envoltura debe aceptar lo mismo que la original. | Usa \`*args, **kwargs\`.
\`\`\`
\`\`\`why
Cada función decorada tiene su propia cuenta, porque \`quedan\` nace dentro de \`decorador\`.
\`\`\`

# Abrir y cerrar
Un **context manager** garantiza que algo se cierre, pase lo que pase: es lo que hay detrás de \`with\`.
Con \`@contextmanager\`, lo de antes del \`yield\` abre y lo de después cierra.
\`\`\`example
from contextlib import contextmanager

@contextmanager
def horno():
    print("enciende")
    try:
        yield 900
    finally:
        print("apaga")

with horno() as grados:
    print(grados)
\`\`\`

## predict Se cierra aunque falle
\`\`\`code
from contextlib import contextmanager

@contextmanager
def puerta():
    print("abre")
    try:
        yield
    finally:
        print("cierra")

try:
    with puerta():
        raise ValueError("fuego")
except ValueError as e:
    print(e)
\`\`\`
\`\`\`why
El \`finally\` cierra antes de que el error siga su camino hacia el \`except\`.
\`\`\`
## complete La versión con clase
\`\`\`code
class Horno:
    def [[__enter__]](self):
        print("enciende")
        return self

    def [[__exit__]](self, *detalles):
        print("apaga")

with Horno():
    print("forja")
\`\`\`
## write Cambiar y devolver
\`cambiado(datos, **nuevos)\`: dentro del \`with\`, el diccionario tiene los valores nuevos. Al salir queda exactamente como estaba, también si hubo un error o si había claves que no existían.
\`\`\`starter
from contextlib import contextmanager


@contextmanager
def cambiado(datos: dict, **nuevos):
    datos.update(nuevos)
    yield datos


def prueba(datos: dict, falla: bool = False, **nuevos):
    dentro = None
    try:
        with cambiado(datos, **nuevos):
            dentro = dict(datos)
            if falla:
                raise RuntimeError
    except RuntimeError:
        pass
    return dentro, datos
\`\`\`
\`\`\`solution
from contextlib import contextmanager


@contextmanager
def cambiado(datos: dict, **nuevos):
    antes = dict(datos)
    datos.update(nuevos)
    try:
        yield datos
    finally:
        datos.clear()
        datos.update(antes)


def prueba(datos: dict, falla: bool = False, **nuevos):
    dentro = None
    try:
        with cambiado(datos, **nuevos):
            dentro = dict(datos)
            if falla:
                raise RuntimeError
    except RuntimeError:
        pass
    return dentro, datos
\`\`\`
\`\`\`tests
prueba({"modo": "día"}, modo="noche") => ({'modo': 'noche'}, {'modo': 'día'})
prueba({}, luz=1) => ({'luz': 1}, {})
prueba({"a": 1}, True, a=2) => ({'a': 2}, {'a': 1})
\`\`\`
\`\`\`hints
- Guarda una copia antes de tocar nada.
- Lo que va después del \`yield\` no corre si hubo un error, salvo dentro de un \`finally\`.
- \`datos.clear()\` y luego \`datos.update(antes)\`
\`\`\`
\`\`\`mistakes
fail=3 | Con error no se restauró | La excepción sale por el \`yield\`, y lo de abajo se salta. | Rodea el \`yield\` con \`try\` y \`finally\`.
fail=2 && code~update | Quedó la clave nueva | \`update\` no borra lo que sobra. | Vacía el diccionario antes de restaurarlo.
\`\`\`
\`\`\`why
Cambiar el mismo diccionario, en vez de reemplazarlo, hace que todos los que lo tenían vean el valor restaurado.
\`\`\`

# El té del maestro | respiro
\`map\`, \`filter\` y \`zip\` trabajan con funciones. \`functools.partial\` fija algunos datos y \`reduce\` acumula.
\`itertools\` trae piezas para combinar secuencias. Úsalas cuando se lean mejor que un bucle.
\`\`\`example
from functools import partial
from itertools import pairwise

doble = partial(pow, exp=2)
print([doble(n) for n in [2, 3]])
print([b - a for a, b in pairwise([1, 4, 9])])
\`\`\`

## predict Emparejar
\`\`\`code
nombres = ["Lía", "Bo", "Ana"]
puntos = [9, 7]
print(dict(zip(nombres, puntos)))
\`\`\`
\`\`\`why
\`zip\` se detiene con la lista más corta: Ana se queda sin pareja.
\`\`\`
## complete Agrupar por letra
\`\`\`code
from itertools import [[groupby]]

palabras = sorted(["arco", "bota", "ancla"])
for letra, grupo in groupby(palabras, key=[[lambda]] p: p[0]):
    print(letra, list(grupo))
\`\`\`
## write Tubería
\`tuberia(*pasos)\`: devuelve una función que aplica los pasos en orden, de izquierda a derecha.
\`\`\`starter
def tuberia(*pasos):
    return pasos[0]
\`\`\`
\`\`\`solution
from functools import reduce


def tuberia(*pasos):
    return lambda valor: reduce(lambda v, paso: paso(v), pasos, valor)
\`\`\`
\`\`\`tests
tuberia(str.strip, str.upper)("  hola ") => 'HOLA'
tuberia(lambda x: x + 1, lambda x: x * 10)(2) => 30
tuberia()(5) => 5
\`\`\`
\`\`\`hints
- Hay que devolver una función, no un resultado.
- El resultado de cada paso entra en el siguiente.
- \`for paso in pasos: valor = paso(valor)\`
\`\`\`
\`\`\`mistakes
fail=2 | El orden importa | \`(2 + 1) * 10\` no es lo mismo que \`2 * 10 + 1\`. | Aplica los pasos de izquierda a derecha.
err~IndexError | Sin pasos también vale | Una tubería vacía devuelve lo que recibe. | No des por hecho que existe \`pasos[0]\`.
\`\`\`
\`\`\`why
Sin pasos, \`reduce\` devuelve el valor inicial, que es justo lo correcto.
\`\`\`

# Tipos que ayudan
El **tipado** moderno describe formas. \`list[int]\`, \`str | None\`, \`Callable[[int], str]\`.
Un **genérico** funciona con cualquier tipo sin perder cuál es: \`def primero[T](x: list[T]) -> T\`.
Un \`Protocol\` dice "cualquier cosa que tenga este método", sin herencia.
\`\`\`example
from typing import Protocol

class Sonoro(Protocol):
    def sonar(self) -> str: ...

class Yunque:
    def sonar(self) -> str:
        return "clang"

def tocar(x: Sonoro) -> str:
    return x.sonar()

print(tocar(Yunque()))
\`\`\`

## predict Los tipos no obligan
\`\`\`code
def doble(n: int) -> int:
    return n * 2

print(doble("ja"))
\`\`\`
\`\`\`why
Python no revisa los tipos al correr. Eso lo hacen el editor, \`mypy\` o \`ty\` antes de ejecutar.
\`\`\`
## parsons Una caja genérica
Ordena la clase.
\`\`\`code
from typing import Generic, TypeVar
T = TypeVar("T")
class Caja(Generic[T]):
    def __init__(self, dentro: T) -> None:
        self.dentro = dentro
    def abrir(self) -> T:
        return self.dentro
print(Caja(7).abrir())
\`\`\`
## write Agrupar lo que sea
\`agrupar(cosas, clave)\`: devuelve un diccionario de listas, según lo que diga \`clave\` de cada cosa. Conserva el orden de llegada.
Ponle tipos: recibe una lista de cualquier \`T\` y una función de \`T\` a \`K\`.
\`\`\`starter
from collections.abc import Callable
from typing import TypeVar

T = TypeVar("T")
K = TypeVar("K")


def agrupar(cosas, clave):
    pass
\`\`\`
\`\`\`solution
from collections.abc import Callable
from typing import TypeVar

T = TypeVar("T")
K = TypeVar("K")


def agrupar(cosas: list[T], clave: Callable[[T], K]) -> dict[K, list[T]]:
    grupos: dict[K, list[T]] = {}
    for cosa in cosas:
        grupos.setdefault(clave(cosa), []).append(cosa)
    return grupos
\`\`\`
\`\`\`tests
agrupar([1, 2, 3, 4], lambda n: n % 2 == 0) => {False: [1, 3], True: [2, 4]}
agrupar(["sol", "sal", "mar"], lambda p: p[0]) => {'s': ['sol', 'sal'], 'm': ['mar']}
agrupar([], len) => {}
\`\`\`
\`\`\`rules
require def agrupar\\([^)]*:[^)]* :: Agrega los tipos de los parámetros.
\`\`\`
\`\`\`hints
- \`clave\` es una función: llámala con cada cosa.
- La primera vez que aparece un grupo hay que crear su lista.
- \`grupos.setdefault(clave(cosa), []).append(cosa)\`
\`\`\`
\`\`\`mistakes
err~KeyError | El grupo no existía | La primera cosa de cada grupo no encuentra su lista. | Usa \`setdefault\` o \`defaultdict(list)\`.
code~groupby | groupby solo junta vecinos | \`itertools.groupby\` no une elementos separados. | Usa un diccionario.
\`\`\`
\`\`\`why
Con \`T\` y \`K\`, el editor sabe que agrupar textos por su largo da \`dict[int, list[str]]\`.
\`\`\`

# Jefe: El sistema de eventos | jefe
La forja necesita que sus máquinas se avisen sin conocerse.

## boss Campanas de la forja
\`Bus()\` tiene \`al(evento, prioridad=0)\`, un decorador que registra una función y la devuelve intacta. \`emitir(evento, *datos)\` llama a las registradas, de mayor a menor prioridad y, en empate, por orden de registro, y devuelve la lista de resultados.
Si una falla, su resultado es la excepción y las demás siguen. \`una_vez(evento)\` registra una que solo se ejecuta la primera vez.
\`\`\`starter
class Bus:
    pass


def prueba(caso: str):
    bus = Bus()

    @bus.al("golpe")
    def suave(n):
        return n

    @bus.al("golpe", prioridad=5)
    def fuerte(n):
        return n * 10

    if caso == "falla":

        @bus.al("golpe", prioridad=3)
        def rota(n):
            raise ValueError("grieta")

        return [r if isinstance(r, int) else type(r).__name__ for r in bus.emitir("golpe", 2)]
    if caso == "una vez":

        @bus.una_vez("golpe")
        def primera(n):
            return -n

        return bus.emitir("golpe", 1), bus.emitir("golpe", 1)
    if caso == "intacta":
        return suave(7)
    return bus.emitir(caso, 2) if caso == "golpe" else bus.emitir(caso)
\`\`\`
\`\`\`solution
class Bus:
    def __init__(self) -> None:
        self._oyentes: dict[str, list] = {}

    def al(self, evento: str, prioridad: int = 0):
        def registrar(f):
            oyentes = self._oyentes.setdefault(evento, [])
            oyentes.append((prioridad, f))
            oyentes.sort(key=lambda par: -par[0])
            return f

        return registrar

    def una_vez(self, evento: str):
        def registrar(f):
            def envuelta(*datos):
                self._oyentes[evento] = [p for p in self._oyentes[evento] if p[1] is not envuelta]
                return f(*datos)

            self.al(evento)(envuelta)
            return f

        return registrar

    def emitir(self, evento: str, *datos) -> list:
        resultados = []
        for _, f in list(self._oyentes.get(evento, [])):
            try:
                resultados.append(f(*datos))
            except Exception as error:
                resultados.append(error)
        return resultados


def prueba(caso: str):
    bus = Bus()

    @bus.al("golpe")
    def suave(n):
        return n

    @bus.al("golpe", prioridad=5)
    def fuerte(n):
        return n * 10

    if caso == "falla":

        @bus.al("golpe", prioridad=3)
        def rota(n):
            raise ValueError("grieta")

        return [r if isinstance(r, int) else type(r).__name__ for r in bus.emitir("golpe", 2)]
    if caso == "una vez":

        @bus.una_vez("golpe")
        def primera(n):
            return -n

        return bus.emitir("golpe", 1), bus.emitir("golpe", 1)
    if caso == "intacta":
        return suave(7)
    return bus.emitir(caso, 2) if caso == "golpe" else bus.emitir(caso)
\`\`\`
\`\`\`tests
prueba("golpe") => [20, 2]
prueba("falla") => [20, 'ValueError', 2]
prueba("una vez") => ([10, 1, -1], [10, 1])
prueba("intacta") => 7
prueba("silencio") => []
\`\`\`
\`\`\`hints
- Guarda por evento una lista de pares \`(prioridad, función)\`.
- \`al\` es un decorador con datos: devuelve una función que registra y devuelve la misma \`f\`.
- \`una_vez\` puede envolver la función para que se quite sola antes de ejecutarse.
\`\`\`
\`\`\`mistakes
err~not callable|NoneType | El decorador no devolvió nada | Si \`registrar\` termina sin \`return f\`, el nombre decorado pasa a valer \`None\`. | Devuelve \`f\`.
fail=3 | La lista cambió mientras la recorrías | Al quitarse, \`una_vez\` modifica la lista en uso y se salta un elemento. | Recorre una copia: \`list(...)\`.
\`\`\`
\`\`\`why
\`sort\` es estable, así que dentro de la misma prioridad se conserva el orden de registro.
\`\`\`
`,ie=`# Una máquina, un trabajo
**Responsabilidad única**: cada pieza cambia por un solo motivo. Si una función calcula, imprime y guarda, tres cambios distintos la tocan.
**Abierto/cerrado**: agregar un caso nuevo no debería obligar a editar el código que ya funciona.
\`\`\`example
PRECIOS = {"madera": 2, "hierro": 5}

def costo(piezas: dict[str, int]) -> int:
    return sum(PRECIOS[m] * n for m, n in piezas.items())

def recibo(piezas: dict[str, int]) -> str:
    return f"Total: {costo(piezas)}"

print(recibo({"madera": 3, "hierro": 1}))
\`\`\`

## predict Agregar sin tocar
\`\`\`code
EFECTOS = {"fuego": lambda v: v - 5, "cura": lambda v: v + 3}

def aplicar(vida, efectos):
    for e in efectos:
        vida = EFECTOS[e](vida)
    return vida

EFECTOS["veneno"] = lambda v: v - 1
print(aplicar(10, ["fuego", "veneno", "cura"]))
\`\`\`
\`\`\`why
10 − 5 − 1 + 3 = 7. El veneno entró en la tabla sin cambiar \`aplicar\`.
\`\`\`
## review El informe que hace de todo
Este código llegó a revisión. Señala las 3 líneas con problemas.
\`\`\`code
def informe(ventas, archivo="informe.txt"):
    total = 0
    for v in ventas:
        total = total + v["precio"] * v["cantidad"]
        print("sumando", v)  !! Un mensaje de depuración olvidado, dentro de una función que calcula.
    try:
        with open(archivo, "w") as f:  !! Calcular y guardar en disco son dos trabajos: así no se puede probar el total sin crear un archivo.
            f.write(str(total))
    except:  !! Un \`except\` vacío esconde cualquier error, también los que no esperabas.
        pass
    return total
\`\`\`
## write Descuentos sin escalera
\`precio(base, codigos)\` aplica cada descuento en orden y nunca baja de 0. Los códigos que no existen se ignoran.
\`MITAD\` divide entre 2 (\`//\`), \`MENOS10\` resta 10 y \`DOSPORUNO\` no cambia nada si la base es menor que 20, y la divide entre 2 si no.
Usa un diccionario de funciones, sin una cadena de \`if\` con los códigos.
\`\`\`starter
def precio(base: int, codigos: list[str]) -> int:
    return base
\`\`\`
\`\`\`solution
DESCUENTOS = {
    "MITAD": lambda p: p // 2,
    "MENOS10": lambda p: p - 10,
    "DOSPORUNO": lambda p: p // 2 if p >= 20 else p,
}


def precio(base: int, codigos: list[str]) -> int:
    for codigo in codigos:
        base = max(0, DESCUENTOS.get(codigo, lambda p: p)(base))
    return base
\`\`\`
\`\`\`tests
precio(100, ["MITAD", "MENOS10"]) => 40
precio(100, ["MENOS10", "MITAD"]) => 45
precio(5, ["MENOS10"]) => 0
precio(18, ["DOSPORUNO", "NADA"]) => 18
\`\`\`
\`\`\`rules
forbid (if|elif) \\w+ == ["'](MITAD|MENOS10|DOSPORUNO) :: Guarda cada descuento en un diccionario.
\`\`\`
\`\`\`hints
- Un diccionario puede guardar funciones.
- La función solo recorre los códigos y aplica lo que diga la tabla.
- \`DESCUENTOS.get(codigo, lambda p: p)(base)\`
\`\`\`
\`\`\`mistakes
err~KeyError | Un código inventado | \`NADA\` no está en la tabla. | Usa \`get\` con una función que no cambia nada.
fail=3 | Bajó de cero | 5 − 10 da −5. | Limita con \`max(0, ...)\`.
\`\`\`
\`\`\`why
Un descuento nuevo es una línea en la tabla, y \`precio\` no se vuelve a tocar.
\`\`\`

# Cambiar de humor
**State**: cuando algo se comporta distinto según su estado, cada estado sabe qué hacer y cuál es el siguiente.
Evita los \`if\` repartidos por todo el código. Una tabla de transiciones suele bastar.
\`\`\`example
PASOS = {("dormido", "ruido"): "alerta", ("alerta", "silencio"): "dormido", ("alerta", "ruido"): "ataque"}

estado = "dormido"
for evento in ["ruido", "ruido"]:
    estado = PASOS.get((estado, evento), estado)
    print(estado)
\`\`\`

## predict La puerta terca
\`\`\`code
PASOS = {("cerrada", "abrir"): "abierta", ("abierta", "cerrar"): "cerrada", ("cerrada", "llave"): "trancada"}
estado = "cerrada"
for e in ["llave", "abrir", "cerrar"]:
    estado = PASOS.get((estado, e), estado)
print(estado)
\`\`\`
\`\`\`why
Trancada no tiene transición para \`abrir\` ni \`cerrar\`, así que se queda como está.
\`\`\`
## complete Un semáforo
\`\`\`code
SIGUIENTE = {"verde": "ámbar", "ámbar": "rojo", "rojo": [["verde"]]}
luz = "verde"
for _ in range(4):
    luz = SIGUIENTE[ [[luz]] ]
print(luz)
\`\`\`
## write El guardia con estados
\`Guardia\` empieza patrullando. \`sentir(evento)\` cambia de estado, y \`estado\` dice cuál es.
patrulla + \`ruido\` → alerta. alerta + \`intruso\` → persecución. alerta + \`nada\` → patrulla. persecución + \`perdido\` → alerta.
Con cualquier otra combinación se queda igual. \`historia\` guarda los estados por los que pasó, empezando por el primero y sin repetir cuando no cambia.
\`\`\`starter
class Guardia:
    def __init__(self) -> None:
        self.estado = "patrulla"


def prueba(eventos: list[str]) -> list[str]:
    g = Guardia()
    for e in eventos:
        g.sentir(e)
    return g.historia
\`\`\`
\`\`\`solution
class Guardia:
    PASOS = {
        ("patrulla", "ruido"): "alerta",
        ("alerta", "intruso"): "persecución",
        ("alerta", "nada"): "patrulla",
        ("persecución", "perdido"): "alerta",
    }

    def __init__(self) -> None:
        self.historia = ["patrulla"]

    @property
    def estado(self) -> str:
        return self.historia[-1]

    def sentir(self, evento: str) -> None:
        nuevo = self.PASOS.get((self.estado, evento))
        if nuevo:
            self.historia.append(nuevo)


def prueba(eventos: list[str]) -> list[str]:
    g = Guardia()
    for e in eventos:
        g.sentir(e)
    return g.historia
\`\`\`
\`\`\`tests
prueba(["ruido", "intruso", "perdido", "nada"]) => ['patrulla', 'alerta', 'persecución', 'alerta', 'patrulla']
prueba(["intruso"]) => ['patrulla']
prueba([]) => ['patrulla']
prueba(["ruido", "ruido", "nada"]) => ['patrulla', 'alerta', 'patrulla']
\`\`\`
\`\`\`hints
- Una tabla con claves \`(estado, evento)\` lo dice todo.
- Si la pareja no está en la tabla, no pasa nada.
- \`self.PASOS.get((self.estado, evento))\`
\`\`\`
\`\`\`mistakes
fail=2 | Persiguió sin estar alerta | El evento depende del estado en que estás. | Busca la pareja completa, no solo el evento.
fail=4 | Se repitió un estado | Un evento sin efecto no debe agregarse a la historia. | Agrega solo cuando haya un cambio.
\`\`\`
\`\`\`why
Las reglas quedan juntas y se leen como una tabla. Agregar un estado no toca el método.
\`\`\`

# Avisar a los demás
**Observer**: un objeto avisa a quienes se suscribieron, sin saber quiénes son.
La vida del jugador no conoce la barra de la pantalla ni el sonido: solo dice "cambié".
\`\`\`example
class Vida:
    def __init__(self, n: int) -> None:
        self._n, self._oyentes = n, []

    def al_cambiar(self, f) -> None:
        self._oyentes.append(f)

    def golpe(self, d: int) -> None:
        self._n -= d
        for f in self._oyentes:
            f(self._n)

v = Vida(10)
v.al_cambiar(lambda n: print("barra", n))
v.golpe(3)
\`\`\`

## predict Quién se entera
\`\`\`code
oyentes = []
oyentes.append(lambda n: print("A", n))
def avisar(n):
    for f in oyentes:
        f(n)
avisar(1)
oyentes.append(lambda n: print("B", n))
avisar(2)
\`\`\`
\`\`\`why
B se suscribió después del primer aviso, así que solo ve el segundo.
\`\`\`
## parsons Dejar de escuchar
Ordena el programa: suscribirse devuelve la forma de irse.
\`\`\`code
oyentes = []
def suscribir(f):
    oyentes.append(f)
    return lambda: oyentes.remove(f)
salir = suscribir(print)
salir()
print(len(oyentes))
\`\`\`
## write Un valor que avisa
\`Observable(valor)\`: \`valor\` se lee y se cambia como un atributo normal. \`al_cambiar(f)\` registra \`f(antes, ahora)\` y devuelve una función para darse de baja.
Solo avisa si el valor cambia de verdad.
\`\`\`starter
class Observable:
    def __init__(self, valor) -> None:
        self.valor = valor


def prueba(cambios: list, baja_en: int = 99):
    o, vistos = Observable(0), []
    baja = o.al_cambiar(lambda a, b: vistos.append((a, b)))
    for i, c in enumerate(cambios):
        if i == baja_en:
            baja()
        o.valor = c
    return vistos, o.valor
\`\`\`
\`\`\`solution
class Observable:
    def __init__(self, valor) -> None:
        self._valor = valor
        self._oyentes: list = []

    @property
    def valor(self):
        return self._valor

    @valor.setter
    def valor(self, nuevo) -> None:
        antes, self._valor = self._valor, nuevo
        if antes != nuevo:
            for f in list(self._oyentes):
                f(antes, nuevo)

    def al_cambiar(self, f):
        self._oyentes.append(f)
        return lambda: self._oyentes.remove(f)


def prueba(cambios: list, baja_en: int = 99):
    o, vistos = Observable(0), []
    baja = o.al_cambiar(lambda a, b: vistos.append((a, b)))
    for i, c in enumerate(cambios):
        if i == baja_en:
            baja()
        o.valor = c
    return vistos, o.valor
\`\`\`
\`\`\`tests
prueba([1, 5]) => ([(0, 1), (1, 5)], 5)
prueba([1, 1, 2]) => ([(0, 1), (1, 2)], 2)
prueba([1, 2, 3], 1) => ([(0, 1)], 3)
prueba([]) => ([], 0)
\`\`\`
\`\`\`hints
- Para enterarte de un cambio de atributo necesitas una propiedad con setter.
- Guarda el valor viejo antes de cambiarlo y avisa solo si son distintos.
- \`@valor.setter\` y \`def valor(self, nuevo):\`
\`\`\`
\`\`\`mistakes
err~RecursionError | El setter se llama a sí mismo | \`self.valor = nuevo\` dentro del setter vuelve a entrar en él. | Guarda en \`self._valor\`.
fail=2 | Avisó sin cambio | Poner el mismo valor no es un cambio. | Compara antes de avisar.
\`\`\`
\`\`\`why
Recorrer una copia permite que alguien se dé de baja mientras se está avisando.
\`\`\`

# La sala de planos | respiro
**Factory**: una función o tabla que crea el objeto correcto a partir de un dato.
**Inyección de dependencias**: en lugar de crear lo que necesitas, lo recibes. Así un test puede darte uno falso.
\`\`\`example
class Lobo:
    voz = "auuu"

class Rana:
    voz = "croac"

CRIATURAS = {"bosque": Lobo, "pantano": Rana}

def crear(zona: str):
    return CRIATURAS[zona]()

print(crear("pantano").voz)
\`\`\`

## predict El reloj prestado
\`\`\`code
class Tienda:
    def __init__(self, hora):
        self._hora = hora

    def abierta(self):
        return 9 <= self._hora() < 18

print(Tienda(lambda: 8).abierta(), Tienda(lambda: 9).abierta())
\`\`\`
\`\`\`why
Cada tienda recibe su propio reloj. No hay que esperar a las 9 para probarla.
\`\`\`
## complete Un almacén de mentira
\`\`\`code
class EnMemoria:
    def __init__(self):
        self.datos = {}

    def guardar(self, k, v):
        self.datos[k] = v

class Partida:
    def __init__(self, [[almacen]]):
        self.almacen = almacen

    def terminar(self, puntos):
        self.[[almacen]].guardar("puntos", puntos)

falso = EnMemoria()
Partida(falso).terminar(40)
print(falso.datos)
\`\`\`
## write Fábrica que se amplía
\`registrar(nombre)\` es un decorador que anota una clase en la fábrica. \`crear(texto)\` recibe \`"arquero vida=5 flechas=3"\` y devuelve la clase con esos datos, como números.
Si el nombre no existe, lanza \`ValueError\`.
\`\`\`starter
def registrar(nombre: str):
    return lambda clase: clase


def crear(texto: str):
    pass


@registrar("arquero")
class Arquero:
    def __init__(self, vida: int, flechas: int = 10) -> None:
        self.vida, self.flechas = vida, flechas


@registrar("muro")
class Muro:
    def __init__(self, vida: int) -> None:
        self.vida = vida


def prueba(texto: str):
    try:
        x = crear(texto)
    except ValueError:
        return "no existe"
    return type(x).__name__, vars(x)
\`\`\`
\`\`\`solution
FABRICA: dict[str, type] = {}


def registrar(nombre: str):
    def anotar(clase):
        FABRICA[nombre] = clase
        return clase

    return anotar


def crear(texto: str):
    nombre, *campos = texto.split()
    if nombre not in FABRICA:
        raise ValueError(f"no conozco {nombre}")
    datos = dict(campo.split("=") for campo in campos)
    return FABRICA[nombre](**{k: int(v) for k, v in datos.items()})


@registrar("arquero")
class Arquero:
    def __init__(self, vida: int, flechas: int = 10) -> None:
        self.vida, self.flechas = vida, flechas


@registrar("muro")
class Muro:
    def __init__(self, vida: int) -> None:
        self.vida = vida


def prueba(texto: str):
    try:
        x = crear(texto)
    except ValueError:
        return "no existe"
    return type(x).__name__, vars(x)
\`\`\`
\`\`\`tests
prueba("arquero vida=5 flechas=3") => ('Arquero', {'vida': 5, 'flechas': 3})
prueba("arquero vida=5") => ('Arquero', {'vida': 5, 'flechas': 10})
prueba("muro vida=90") => ('Muro', {'vida': 90})
prueba("dragón vida=1") => 'no existe'
\`\`\`
\`\`\`hints
- El decorador guarda la clase en un diccionario y la devuelve igual.
- Separa el nombre de los campos y arma un diccionario con ellos.
- \`clase(**datos)\` pasa un diccionario como argumentos con nombre.
\`\`\`
\`\`\`mistakes
err~KeyError | El nombre no está | Un \`KeyError\` no explica nada a quien usa la fábrica. | Comprueba y lanza \`ValueError\`.
fail=1,2 | Siguen siendo textos | \`"5"\` no es \`5\`. | Convierte cada valor con \`int\`.
\`\`\`
\`\`\`why
Una criatura nueva se registra sola en su propio archivo. La fábrica no cambia.
\`\`\`

# Órdenes en papel
**Command**: guarda una acción como un objeto, con lo necesario para hacerla y deshacerla.
Permite deshacer, repetir, guardar en una cola o grabar una partida.
\`\`\`example
class Mover:
    def __init__(self, pieza: dict, dx: int) -> None:
        self.pieza, self.dx = pieza, dx

    def hacer(self) -> None:
        self.pieza["x"] += self.dx

    def deshacer(self) -> None:
        self.pieza["x"] -= self.dx

p = {"x": 0}
orden = Mover(p, 5)
orden.hacer()
orden.deshacer()
print(p)
\`\`\`

## predict Repetir la grabación
\`\`\`code
grabado = [("sumar", 3), ("doble", None), ("sumar", 1)]
n = 0
for orden, dato in grabado:
    n = n * 2 if orden == "doble" else n + dato
print(n)
\`\`\`
\`\`\`why
0 + 3 = 3, por 2 es 6, más 1 es 7. La misma grabación siempre da lo mismo.
\`\`\`
## review La orden que miente
Señala las 2 líneas con problemas.
\`\`\`code
class Comprar:
    def __init__(self, bolsa, objeto, precio):
        self.bolsa, self.objeto, self.precio = bolsa, objeto, precio

    def hacer(self):
        self.bolsa["oro"] -= self.precio  !! Nadie comprueba que alcance el oro: puede quedar negativo.
        self.bolsa["cosas"].append(self.objeto)

    def deshacer(self):
        self.bolsa["oro"] = self.precio  !! Debe sumar lo que se gastó, no reemplazar todo el oro.
        self.bolsa["cosas"].remove(self.objeto)
\`\`\`
## write Macro
\`Macro(ordenes)\` agrupa órdenes y se usa como una sola. \`hacer()\` las ejecuta en orden. Si una falla, deshace las que ya hizo, en orden inverso, y deja salir el error.
\`deshacer()\` las revierte todas, también en orden inverso.
\`\`\`starter
class Macro:
    def __init__(self, ordenes: list) -> None:
        self.ordenes = ordenes


class Escribir:
    def __init__(self, hoja: list, letra: str) -> None:
        self.hoja, self.letra = hoja, letra

    def hacer(self) -> None:
        if self.letra == "!":
            raise RuntimeError("tinta")
        self.hoja.append(self.letra)

    def deshacer(self) -> None:
        assert self.hoja.pop() == self.letra


def prueba(letras: str, deshacer: bool = False):
    hoja = ["_"]
    macro = Macro([Escribir(hoja, letra) for letra in letras])
    try:
        macro.hacer()
        if deshacer:
            macro.deshacer()
    except RuntimeError:
        hoja.append("error")
    return "".join(hoja)
\`\`\`
\`\`\`solution
class Macro:
    def __init__(self, ordenes: list) -> None:
        self.ordenes = ordenes

    def hacer(self) -> None:
        hechas: list = []
        try:
            for orden in self.ordenes:
                orden.hacer()
                hechas.append(orden)
        except Exception:
            for orden in reversed(hechas):
                orden.deshacer()
            raise

    def deshacer(self) -> None:
        for orden in reversed(self.ordenes):
            orden.deshacer()


class Escribir:
    def __init__(self, hoja: list, letra: str) -> None:
        self.hoja, self.letra = hoja, letra

    def hacer(self) -> None:
        if self.letra == "!":
            raise RuntimeError("tinta")
        self.hoja.append(self.letra)

    def deshacer(self) -> None:
        assert self.hoja.pop() == self.letra


def prueba(letras: str, deshacer: bool = False):
    hoja = ["_"]
    macro = Macro([Escribir(hoja, letra) for letra in letras])
    try:
        macro.hacer()
        if deshacer:
            macro.deshacer()
    except RuntimeError:
        hoja.append("error")
    return "".join(hoja)
\`\`\`
\`\`\`tests
prueba("abc") => '_abc'
prueba("abc", True) => '_'
prueba("ab!c") => '_error'
prueba("!") => '_error'
\`\`\`
\`\`\`hints
- \`Macro\` tiene los mismos dos métodos que cualquier orden.
- Lleva la lista de las que sí se hicieron. Solo esas se pueden deshacer.
- \`for orden in reversed(hechas): orden.deshacer()\` y después \`raise\`.
\`\`\`
\`\`\`mistakes
err~AssertionError | El orden inverso | Lo último que se hizo es lo primero que se deshace. | Recorre con \`reversed\`.
fail=3 | Quedó a medias | Antes de dejar salir el error hay que limpiar lo que ya se hizo. | Atrapa, deshace y vuelve a lanzar con \`raise\`.
\`\`\`
\`\`\`why
Como \`Macro\` se comporta igual que una orden, una macro puede contener otras macros.
\`\`\`

# Jefe: La clase dios | jefe
Una sola clase controla toda la fábrica. Hay que partirla sin que deje de funcionar.

## boss Desarmar al gigante
\`Juego\` calcula, avisa y guarda. Reescríbela: recibe \`reglas\` (una función \`(vida, daño) -> vida\`), \`avisar\` (una función que recibe un texto) y \`almacen\` (con \`guardar(vida)\`).
\`golpear(daño)\` usa las reglas, avisa \`Vida: N\`, y si llega a 0 avisa \`Fin\` y guarda el 0 una sola vez. Un juego terminado ignora los golpes.
La clase no puede usar \`print\`, \`open\` ni \`max\`.
\`\`\`starter
class Juego:
    def __init__(self) -> None:
        self.vida = 10

    def golpear(self, dano: int) -> None:
        self.vida = max(0, self.vida - dano)
        print(f"Vida: {self.vida}")
        if self.vida == 0:
            print("Fin")
            open("partida.txt", "w").write("0")


def prueba(golpes: list[int], armadura: int = 0):
    avisos, guardado = [], []

    class Falso:
        guardar = staticmethod(guardado.append)

    juego = Juego(10, lambda v, d: max(0, v - max(0, d - armadura)), avisos.append, Falso())
    for g in golpes:
        juego.golpear(g)
    return avisos, guardado
\`\`\`
\`\`\`solution
class Juego:
    def __init__(self, vida: int, reglas, avisar, almacen) -> None:
        self.vida, self._reglas, self._avisar, self._almacen = vida, reglas, avisar, almacen

    def golpear(self, dano: int) -> None:
        if self.vida == 0:
            return
        self.vida = self._reglas(self.vida, dano)
        self._avisar(f"Vida: {self.vida}")
        if self.vida == 0:
            self._avisar("Fin")
            self._almacen.guardar(self.vida)


def prueba(golpes: list[int], armadura: int = 0):
    avisos, guardado = [], []

    class Falso:
        guardar = staticmethod(guardado.append)

    juego = Juego(10, lambda v, d: max(0, v - max(0, d - armadura)), avisos.append, Falso())
    for g in golpes:
        juego.golpear(g)
    return avisos, guardado
\`\`\`
\`\`\`tests
prueba([4]) => (['Vida: 6'], [])
prueba([4, 9]) => (['Vida: 6', 'Vida: 0', 'Fin'], [0])
prueba([20, 5]) => (['Vida: 0', 'Fin'], [0])
prueba([4], armadura=3) => (['Vida: 9'], [])
prueba([]) => ([], [])
\`\`\`
\`\`\`rules
forbid print\\(|open\\( :: La clase no escribe ni guarda por su cuenta: usa lo que recibe.
\`\`\`
\`\`\`hints
- El constructor recibe cuatro cosas: vida, reglas, avisar y almacén.
- \`golpear\` ya no sabe cómo se calcula ni dónde se guarda: solo decide cuándo.
- \`self._reglas(self.vida, dano)\`
\`\`\`
\`\`\`mistakes
err~positional argument | El constructor cambió | Ahora recibe la vida y tres colaboradores. | \`def __init__(self, vida, reglas, avisar, almacen):\`
fail=3 | Golpeaste a un caído | Después del final no debe haber más avisos. | Sal de \`golpear\` si la vida ya es 0.
\`\`\`
\`\`\`why
La clase quedó con una sola responsabilidad, y el test la usa sin pantalla ni disco.
\`\`\`
`,ae=`# Dos hornos a la vez
Un **hilo** permite que dos tareas avancen al mismo tiempo. \`start()\` lo arranca y \`join()\` espera a que termine.
En Python el **GIL** deja que solo un hilo ejecute código a la vez. Por eso los hilos ayudan al esperar (red, disco), no al calcular.
\`\`\`example
from threading import Thread

salida = []
hilos = [Thread(target=salida.append, args=(n,)) for n in range(3)]
for h in hilos:
    h.start()
for h in hilos:
    h.join()
print(sorted(salida))
\`\`\`

## predict Esperar o no
\`\`\`code
from threading import Thread
import time

pasos = []

def lento():
    time.sleep(0.1)
    pasos.append("hilo")

h = Thread(target=lento)
h.start()
pasos.append("principal")
h.join()
print(pasos)
\`\`\`
\`\`\`why
El hilo duerme mientras el principal sigue. \`join\` garantiza que los dos estén en la lista al imprimir.
\`\`\`
## complete Un grupo de trabajadores
\`\`\`code
from concurrent.futures import [[ThreadPoolExecutor]]

def pedir(n):
    return n * n

with ThreadPoolExecutor(max_workers=3) as grupo:
    print(list(grupo.[[map]](pedir, [1, 2, 3])))
\`\`\`
## write Descargar en paralelo
\`bajar_todo(bajar, nombres)\`: llama a \`bajar(nombre)\` para todos a la vez y devuelve los resultados en el orden de \`nombres\`.
Si una descarga falla, su resultado es \`None\`.
\`\`\`starter
import time


def bajar_todo(bajar, nombres: list[str]) -> list:
    return [bajar(n) for n in nombres]


def prueba(nombres: list[str]):
    def bajar(nombre: str) -> str:
        time.sleep(0.3 if nombre != "corto" else 0.05)
        if nombre == "roto":
            raise OSError
        return nombre.upper()

    inicio = time.perf_counter()
    salida = bajar_todo(bajar, nombres)
    return salida, time.perf_counter() - inicio < 0.75
\`\`\`
\`\`\`solution
import time
from concurrent.futures import ThreadPoolExecutor


def bajar_todo(bajar, nombres: list[str]) -> list:
    def intentar(nombre: str):
        try:
            return bajar(nombre)
        except OSError:
            return None

    with ThreadPoolExecutor(max_workers=8) as grupo:
        return list(grupo.map(intentar, nombres))


def prueba(nombres: list[str]):
    def bajar(nombre: str) -> str:
        time.sleep(0.3 if nombre != "corto" else 0.05)
        if nombre == "roto":
            raise OSError
        return nombre.upper()

    inicio = time.perf_counter()
    salida = bajar_todo(bajar, nombres)
    return salida, time.perf_counter() - inicio < 0.75
\`\`\`
\`\`\`tests
prueba(["a", "b", "c", "d"]) => (['A', 'B', 'C', 'D'], True)
prueba(["a", "corto"]) => (['A', 'CORTO'], True)
prueba(["a", "roto", "b"]) => (['A', None, 'B'], True)
prueba([]) => ([], True)
\`\`\`
\`\`\`hints
- Las descargas son casi todo espera: el trabajo ideal para hilos.
- \`ThreadPoolExecutor.map\` devuelve los resultados en el orden de entrada.
- Envuelve \`bajar\` en una función con \`try\` y \`except OSError\`.
\`\`\`
\`\`\`mistakes
err~OSError | Una falla tumbó a todas | \`map\` vuelve a lanzar la excepción al leer ese resultado. | Atrápala dentro de la función de cada hilo.
fail=1 | Una detrás de otra | Cuatro esperas de 0.3 segundos seguidas suman 1.2. | Lánzalas a la vez con un \`ThreadPoolExecutor\`.
\`\`\`
\`\`\`why
El orden de llegada no importa, porque \`map\` entrega por posición.
\`\`\`

# El candado del reactor
Una **condición de carrera** ocurre cuando dos hilos leen y escriben lo mismo, y el resultado depende de quién llegue antes.
Un \`Lock\` deja pasar a uno solo: \`with candado:\`. Protege también la lectura, no solo la escritura.
\`\`\`example
from threading import Lock, Thread

total, candado = 0, Lock()

def sumar():
    global total
    for _ in range(1000):
        with candado:
            total += 1

hilos = [Thread(target=sumar) for _ in range(4)]
[h.start() for h in hilos]
[h.join() for h in hilos]
print(total)
\`\`\`

## predict La suma perdida
Los pasos de dos hilos se mezclaron así. ¿Cuánto queda?
\`\`\`code
oro = 10
a = oro
b = oro
oro = a + 5
oro = b + 1
print(oro)
\`\`\`
\`\`\`why
Los dos leyeron 10. El segundo escribió 11 y borró los 5 del primero.
\`\`\`
## parsons Una caja segura
Ordena la clase.
\`\`\`code
from threading import Lock
class Caja:
    def __init__(self):
        self.oro, self.candado = 0, Lock()
    def meter(self, n):
        with self.candado:
            self.oro += n
c = Caja()
c.meter(4)
print(c.oro)
\`\`\`
## fix El asiento vendido dos veces
\`Sala.vender()\` devuelve \`True\` si quedaba un asiento. Con varios hilos vende de más. Arréglala.
\`\`\`starter
from threading import Thread
import time


class Sala:
    def __init__(self, asientos: int) -> None:
        self.libres = asientos

    def vender(self) -> bool:
        if self.libres > 0:
            time.sleep(0.001)
            self.libres -= 1
            return True
        return False


def prueba(asientos: int, clientes: int):
    sala, vendidos = Sala(asientos), []
    hilos = [Thread(target=lambda: vendidos.append(sala.vender())) for _ in range(clientes)]
    [h.start() for h in hilos]
    [h.join() for h in hilos]
    return sum(vendidos), sala.libres
\`\`\`
\`\`\`solution
from threading import Lock, Thread
import time


class Sala:
    def __init__(self, asientos: int) -> None:
        self.libres = asientos
        self._candado = Lock()

    def vender(self) -> bool:
        with self._candado:
            if self.libres > 0:
                time.sleep(0.001)
                self.libres -= 1
                return True
            return False


def prueba(asientos: int, clientes: int):
    sala, vendidos = Sala(asientos), []
    hilos = [Thread(target=lambda: vendidos.append(sala.vender())) for _ in range(clientes)]
    [h.start() for h in hilos]
    [h.join() for h in hilos]
    return sum(vendidos), sala.libres
\`\`\`
\`\`\`tests
prueba(3, 20) => (3, 0)
prueba(10, 4) => (4, 6)
prueba(0, 5) => (0, 0)
\`\`\`
\`\`\`hints
- Entre preguntar y restar, otro hilo puede hacer la misma pregunta.
- La pregunta y la resta deben ser un solo paso para los demás.
- \`with self._candado:\` alrededor de todo el \`if\`.
\`\`\`
\`\`\`mistakes
code~if self\\.libres > 0:[\\s\\S]*with | El candado llegó tarde | Varios hilos ya pasaron el \`if\` antes de encontrarse con el candado. | Pon el \`with\` antes de la pregunta.
code~with Lock\\(\\) | Cada uno su candado | Un candado nuevo en cada llamada no detiene a nadie. | Crea uno solo en \`__init__\`.
\`\`\`
\`\`\`why
Comprobar y actuar tienen que ir juntos. Separados, la respuesta puede caducar entre medio.
\`\`\`

# Un cocinero, muchas ollas
Con \`asyncio\`, un solo hilo atiende muchas esperas. \`await\` dice: "mientras espero, haz otra cosa".
\`async def\` crea una **corrutina**. \`asyncio.gather\` lanza varias y espera a todas.
\`\`\`example
import asyncio

async def olla(nombre: str, t: float) -> str:
    await asyncio.sleep(t)
    print("lista", nombre)
    return nombre

async def main() -> None:
    print(await asyncio.gather(olla("sopa", 0.05), olla("té", 0.01)))

asyncio.run(main())
\`\`\`

## predict Quién termina antes
\`\`\`code
import asyncio

async def tarea(n, t):
    await asyncio.sleep(t)
    print(n)

async def main():
    await tarea("a", 0.03)
    await asyncio.gather(tarea("b", 0.03), tarea("c", 0.01))

asyncio.run(main())
\`\`\`
\`\`\`why
\`a\` se espera sola. Después \`b\` y \`c\` avanzan juntas, y \`c\` duerme menos.
\`\`\`
## complete Con límite de tiempo
\`\`\`code
import asyncio

async def lenta():
    await asyncio.sleep(5)

async def main():
    try:
        [[await]] asyncio.wait_for(lenta(), [[timeout]]=0.05)
    except TimeoutError:
        print("demasiado lenta")

asyncio.run(main())
\`\`\`
## write Pocas a la vez
\`con_limite(tareas, maximo)\`: recibe funciones que devuelven corrutinas. Ejecútalas sin que haya más de \`maximo\` a la vez, y devuelve los resultados en orden.
\`\`\`starter
import asyncio


async def con_limite(tareas: list, maximo: int) -> list:
    return [await t() for t in tareas]


def prueba(cantidad: int, maximo: int):
    activas = pico = 0

    def crear(i: int):
        async def tarea():
            nonlocal activas, pico
            activas += 1
            pico = max(pico, activas)
            await asyncio.sleep(0.01 * (cantidad - i))
            activas -= 1
            return i

        return tarea

    return asyncio.run(con_limite([crear(i) for i in range(cantidad)], maximo)), pico
\`\`\`
\`\`\`solution
import asyncio


async def con_limite(tareas: list, maximo: int) -> list:
    turno = asyncio.Semaphore(maximo)

    async def correr(tarea):
        async with turno:
            return await tarea()

    return await asyncio.gather(*(correr(t) for t in tareas))


def prueba(cantidad: int, maximo: int):
    activas = pico = 0

    def crear(i: int):
        async def tarea():
            nonlocal activas, pico
            activas += 1
            pico = max(pico, activas)
            await asyncio.sleep(0.01 * (cantidad - i))
            activas -= 1
            return i

        return tarea

    return asyncio.run(con_limite([crear(i) for i in range(cantidad)], maximo)), pico
\`\`\`
\`\`\`tests
prueba(5, 2) => ([0, 1, 2, 3, 4], 2)
prueba(3, 10) => ([0, 1, 2], 3)
prueba(4, 1) => ([0, 1, 2, 3], 1)
prueba(0, 3) => ([], 0)
\`\`\`
\`\`\`hints
- Hay un objeto que reparte una cantidad fija de turnos: el semáforo.
- Envuelve cada tarea para que pida turno antes de empezar, y júntalas con \`gather\`.
- \`async with turno: return await tarea()\`
\`\`\`
\`\`\`mistakes
fail=1 && code~for t in tareas\\]$ | Una por una | \`await\` dentro de una lista espera a cada tarea antes de empezar la siguiente. | Lánzalas juntas con \`asyncio.gather\`.
err~was never awaited|coroutine | Falta await | Una corrutina sin \`await\` no se ejecuta. | Escribe \`return await tarea()\`.
\`\`\`
\`\`\`why
\`gather\` conserva el orden de entrada, aunque terminen en cualquier orden.
\`\`\`

# Agua fría | respiro
Para calcular más rápido hacen falta **procesos**: cada uno tiene su propio Python y su propio GIL. Se usan con \`ProcessPoolExecutor\`.
Copiar datos entre procesos cuesta, así que solo conviene con trabajos largos.
Regla corta: esperar → \`asyncio\` o hilos. Calcular → procesos.
\`\`\`example
from queue import Queue

buzon = Queue()
buzon.put("orden 1")
buzon.put("orden 2")
print(buzon.get(), buzon.qsize())
\`\`\`

## predict Productor y consumidor
\`\`\`code
from queue import Queue
from threading import Thread

q, hechos = Queue(), []

def consumir():
    while (x := q.get()) is not None:
        hechos.append(x * 2)

h = Thread(target=consumir)
h.start()
for n in [1, 2, 3]:
    q.put(n)
q.put(None)
h.join()
print(hechos)
\`\`\`
\`\`\`why
La cola pasa los números en orden y el \`None\` avisa que no vienen más.
\`\`\`
## complete Elegir la herramienta
\`\`\`code
def herramienta(tarea):
    if tarea == "esperar respuestas de la red":
        return "[[asyncio]]"
    if tarea == "calcular durante minutos":
        return "[[procesos]]"

print(herramienta("esperar respuestas de la red"))
print(herramienta("calcular durante minutos"))
\`\`\`
## write Cola con varios obreros
\`procesar(datos, trabajo, obreros)\`: reparte \`datos\` entre varios hilos con una \`Queue\` y devuelve los resultados ordenados de menor a mayor. Todos los hilos deben terminar.
\`\`\`starter
import threading
from queue import Queue


def procesar(datos: list[int], trabajo, obreros: int) -> list[int]:
    return [trabajo(d) for d in datos]


def prueba(datos: list[int], obreros: int):
    usados = set()

    def trabajo(n: int) -> int:
        usados.add(threading.current_thread().name)
        threading.Event().wait(0.02)
        return n * n

    salida = procesar(datos, trabajo, obreros)
    return salida, len(usados), threading.active_count()
\`\`\`
\`\`\`solution
import threading
from queue import Queue


def procesar(datos: list[int], trabajo, obreros: int) -> list[int]:
    cola: Queue = Queue()
    resultados: list[int] = []

    def obrero() -> None:
        while (dato := cola.get()) is not None:
            resultados.append(trabajo(dato))

    hilos = [threading.Thread(target=obrero) for _ in range(obreros)]
    for h in hilos:
        h.start()
    for dato in [*datos, *[None] * obreros]:
        cola.put(dato)
    for h in hilos:
        h.join()
    return sorted(resultados)


def prueba(datos: list[int], obreros: int):
    usados = set()

    def trabajo(n: int) -> int:
        usados.add(threading.current_thread().name)
        threading.Event().wait(0.02)
        return n * n

    salida = procesar(datos, trabajo, obreros)
    return salida, len(usados), threading.active_count()
\`\`\`
\`\`\`tests
prueba([3, 1, 2, 5, 4, 6], 3) => ([1, 4, 9, 16, 25, 36], 3, 1)
prueba([7], 1) => ([49], 1, 1)
prueba([], 2) => ([], 0, 1)
\`\`\`
\`\`\`hints
- Cada obrero repite: saca de la cola, trabaja, guarda.
- Para que terminen, mete un \`None\` por cada obrero.
- \`while (dato := cola.get()) is not None:\`
\`\`\`
\`\`\`mistakes
code~cola\\.empty\\(\\) | empty no es de fiar | Entre preguntar y sacar, otro hilo puede llevarse el último. | Usa una señal de fin: un \`None\` por obrero.
code~put\\(None\\)$ && fail=1 | Un solo aviso | El primer obrero que lo ve se lo lleva, y los demás esperan para siempre. | Mete tantos \`None\` como obreros.
\`\`\`
\`\`\`why
\`list.append\` es seguro entre hilos en CPython, y ordenar al final quita el azar.
\`\`\`

# La fuga silenciosa
Los errores de concurrencia aparecen de vez en cuando y no se repiten. Para evitarlos: comparte poco, usa colas y no dejes tareas sueltas.
Un **interbloqueo** ocurre cuando dos hilos esperan el candado que tiene el otro. Se evita tomándolos siempre en el mismo orden.
\`\`\`example
from threading import Lock

a, b = Lock(), Lock()
for candado in sorted([b, a], key=id):
    candado.acquire()
print("los dos, siempre en el mismo orden")
a.release()
b.release()
\`\`\`

## predict El candado ocupado
\`\`\`code
from threading import Lock

c = Lock()
print(c.acquire(blocking=False))
print(c.acquire(blocking=False))
c.release()
print(c.locked())
\`\`\`
\`\`\`why
El primero lo toma, el segundo no puede y no espera. Al soltarlo queda libre.
\`\`\`
## review La transferencia peligrosa
Señala las 3 líneas con problemas.
\`\`\`code
def transferir(origen, destino, monto):
    if origen.oro < monto:  !! Se pregunta sin el candado: el oro puede cambiar antes de restar.
        return False
    with origen.candado:
        with destino.candado:  !! Si a la vez alguien transfiere al revés, cada uno espera al otro para siempre.
            origen.oro -= monto
            destino.oro += monto
            time.sleep(1)  !! Dormir con dos candados tomados detiene a todos los demás.
    return True
\`\`\`
## write Transferir sin trabarse
Completa \`transferir(origen, destino, monto)\`: devuelve \`False\` si no alcanza. Debe ser segura con muchos hilos cruzados y no trabarse nunca.
\`\`\`starter
import threading


class Cuenta:
    def __init__(self, numero: int, oro: int) -> None:
        self.numero, self.oro, self.candado = numero, oro, threading.Lock()


def transferir(origen: Cuenta, destino: Cuenta, monto: int) -> bool:
    return False


def prueba(vueltas: int, oro: int = 100):
    a, b = Cuenta(1, oro), Cuenta(2, oro)

    def cruzar(x, y):
        for _ in range(vueltas):
            transferir(x, y, 1)

    hilos = [threading.Thread(target=cruzar, args=p, daemon=True) for p in [(a, b), (b, a)] * 4]
    [h.start() for h in hilos]
    [h.join(1.5) for h in hilos]
    return a.oro + b.oro, min(a.oro, b.oro) >= 0, any(h.is_alive() for h in hilos)
\`\`\`
\`\`\`solution
import threading


class Cuenta:
    def __init__(self, numero: int, oro: int) -> None:
        self.numero, self.oro, self.candado = numero, oro, threading.Lock()


def transferir(origen: Cuenta, destino: Cuenta, monto: int) -> bool:
    primera, segunda = sorted((origen, destino), key=lambda c: c.numero)
    with primera.candado, segunda.candado:
        if origen.oro < monto:
            return False
        origen.oro -= monto
        destino.oro += monto
        return True


def prueba(vueltas: int, oro: int = 100):
    a, b = Cuenta(1, oro), Cuenta(2, oro)

    def cruzar(x, y):
        for _ in range(vueltas):
            transferir(x, y, 1)

    hilos = [threading.Thread(target=cruzar, args=p, daemon=True) for p in [(a, b), (b, a)] * 4]
    [h.start() for h in hilos]
    [h.join(1.5) for h in hilos]
    return a.oro + b.oro, min(a.oro, b.oro) >= 0, any(h.is_alive() for h in hilos)
\`\`\`
\`\`\`tests
prueba(2000) => (200, True, False)
transferir(Cuenta(1, 5), Cuenta(2, 0), 9) => False
transferir(Cuenta(1, 5), Cuenta(2, 0), 5) => True
prueba(500, 1) => (2, True, False)
\`\`\`
\`\`\`hints
- Hacen falta los dos candados, y la pregunta va dentro.
- Decide un orden que no dependa de quién envía, como el número de cuenta.
- \`primera, segunda = sorted((origen, destino), key=lambda c: c.numero)\`
\`\`\`
\`\`\`mistakes
fail=1 && code~with origen\\.candado | Abrazo mortal | Un hilo tiene A y espera B, y el otro tiene B y espera A. | Toma los candados siempre en el mismo orden.
code~if origen\\.oro < monto:[\\s\\S]*with | La pregunta quedó fuera | El oro puede cambiar entre la pregunta y la resta. | Pregunta con los candados tomados.
\`\`\`
\`\`\`why
Con un orden fijo es imposible que dos hilos se esperen en círculo.
\`\`\`

# Jefe: Partículas del reactor | jefe
El reactor simula miles de partículas entre varios obreros, y nadie puede perder ni una.

## boss El reactor
\`Reactor(particulas, obreros)\`: cada partícula es \`[posición, velocidad]\`. \`paso()\` mueve todas (\`posición += velocidad\`) repartidas entre los obreros, y vuelve cuando todas terminaron. Si una llega a menos de 0 o más de 100, rebota: la posición se queda en el borde y la velocidad cambia de signo.
Los hilos se crean una sola vez. \`cerrar()\` los termina. Se usa con \`with\`.
\`\`\`starter
import threading


class Reactor:
    def __init__(self, particulas: list[list[int]], obreros: int) -> None:
        self.particulas = particulas

    def __enter__(self):
        return self

    def __exit__(self, *_):
        self.cerrar()


def prueba(particulas, pasos: int, obreros: int):
    antes = threading.active_count()
    with Reactor(particulas, obreros) as r:
        creados = threading.active_count() - antes
        for _ in range(pasos):
            r.paso()
        iguales = threading.active_count() - antes == creados
    return r.particulas, creados <= obreros and iguales, threading.active_count() == antes
\`\`\`
\`\`\`solution
import threading
from concurrent.futures import ThreadPoolExecutor


class Reactor:
    def __init__(self, particulas: list[list[int]], obreros: int) -> None:
        self.particulas = particulas
        self._obreros = obreros
        self._grupo = ThreadPoolExecutor(max_workers=obreros)
        arranque = threading.Barrier(obreros)
        list(self._grupo.map(lambda _: arranque.wait(), range(obreros)))

    def _mover(self, inicio: int) -> None:
        for p in self.particulas[inicio :: self._obreros]:
            nueva = p[0] + p[1]
            if not 0 <= nueva <= 100:
                nueva = max(0, min(100, nueva))
                p[1] = -p[1]
            p[0] = nueva

    def paso(self) -> None:
        list(self._grupo.map(self._mover, range(self._obreros)))

    def cerrar(self) -> None:
        self._grupo.shutdown()

    def __enter__(self):
        return self

    def __exit__(self, *_):
        self.cerrar()


def prueba(particulas, pasos: int, obreros: int):
    antes = threading.active_count()
    with Reactor(particulas, obreros) as r:
        creados = threading.active_count() - antes
        for _ in range(pasos):
            r.paso()
        iguales = threading.active_count() - antes == creados
    return r.particulas, creados <= obreros and iguales, threading.active_count() == antes
\`\`\`
\`\`\`tests
prueba([[0, 5], [98, 3]], 1, 2) => ([[5, 5], [100, -3]], True, True)
prueba([[2, -5]], 2, 3) => ([[5, 5]], True, True)
prueba([], 3, 2) => ([], True, True)
sum(p[0] for p in prueba([[0, 1] for _ in range(2000)], 50, 4)[0]) => 100000
\`\`\`
\`\`\`hints
- \`ThreadPoolExecutor\` ya reutiliza sus hilos. Créalo en \`__init__\` y ciérralo en \`cerrar\`.
- Reparte sin que dos obreros toquen la misma partícula: \`particulas[i::obreros]\`.
- \`list(grupo.map(...))\` espera a que todos acaben.
\`\`\`
\`\`\`mistakes
err~has no attribute | Falta un método | La prueba usa \`paso\` y \`cerrar\`. | Defínelos en \`Reactor\`.
fail=1 | Los hilos o los bordes | Los obreros deben existir antes del primer paso, no crearse en cada uno, y 101 se queda en 100. | Crea el grupo una vez y limita la posición.
\`\`\`
\`\`\`why
Como cada partícula es de un solo obrero, no hace falta ningún candado.
\`\`\`
`,oe=`# El taller aislado
Cada proyecto necesita sus propias librerías. Un **entorno virtual** las separa: \`python -m venv .venv\`.
\`pip install\` las agrega, y un archivo de versiones permite repetir la instalación en otra máquina. Herramientas como \`uv\` hacen las dos cosas.
\`\`\`example
import sys

print(sys.version_info >= (3, 10))
print("requests==2.32.0".split("=="))
\`\`\`

## predict Versiones que no son texto
\`\`\`code
print("3.10" > "3.9")
print((3, 10) > (3, 9))
\`\`\`
\`\`\`why
Como textos, \`"1"\` va antes que \`"9"\`. Las versiones se comparan por números, parte por parte.
\`\`\`
## complete El archivo del proyecto
\`\`\`code
proyecto = """
[project]
[[name]] = "forja"
version = "1.0.0"
[[dependencies]] = ["rich>=13"]
"""
import tomllib
datos = tomllib.loads(proyecto)["project"]
print(datos["name"], datos["dependencies"])
\`\`\`
## write ¿Es compatible?
\`cumple(version, regla)\`: la regla trae condiciones separadas por comas: \`>=1.2,<2.0\`. Operadores: \`>=\`, \`<=\`, \`<\`, \`>\`, \`==\`.
\`1.2\` y \`1.2.0\` son la misma versión.
\`\`\`starter
def cumple(version: str, regla: str) -> bool:
    return version >= regla
\`\`\`
\`\`\`solution
import operator

OPERADORES = {
    ">=": operator.ge,
    "<=": operator.le,
    "==": operator.eq,
    ">": operator.gt,
    "<": operator.lt,
}


def partes(version: str) -> tuple[int, ...]:
    numeros = [int(n) for n in version.split(".")]
    return tuple(numeros + [0] * (4 - len(numeros)))


def cumple(version: str, regla: str) -> bool:
    for condicion in regla.split(","):
        signo = next(s for s in OPERADORES if condicion.strip().startswith(s))
        limite = condicion.strip().removeprefix(signo)
        if not OPERADORES[signo](partes(version), partes(limite)):
            return False
    return True
\`\`\`
\`\`\`tests
cumple("1.10.0", ">=1.9") => True
cumple("2.0", ">=1.2,<2.0") => False
cumple("1.2", "==1.2.0") => True
cumple("1.5", ">1.2, <=1.5") => True
\`\`\`
\`\`\`hints
- Convierte cada versión en una tupla de números del mismo largo.
- Busca primero los operadores de dos letras: \`>=\` también empieza con \`>\`.
- \`all(...)\` sobre las condiciones separadas por comas.
\`\`\`
\`\`\`mistakes
fail=1 | 1.10 es mayor que 1.9 | Comparadas como texto, \`"1.10"\` va antes que \`"1.9"\`. | Conviértelas en números.
fail=3 | Faltan los ceros | \`(1, 2)\` y \`(1, 2, 0)\` no son iguales. | Rellena con ceros hasta el mismo largo.
\`\`\`
\`\`\`why
Una tabla de operadores evita cinco \`if\` casi iguales.
\`\`\`

# La máquina del tiempo
**Git** guarda fotos del proyecto, llamadas *commits*. Cada una sabe cuál fue la anterior.
Una **rama** es un nombre que apunta a un commit. Unir dos ramas parte de su último commit común.
Buen hábito: commits pequeños, con un mensaje que diga por qué.
\`\`\`example
padre = {"c": "b", "b": "a", "a": None}

commit = "c"
while commit:
    print(commit)
    commit = padre[commit]
\`\`\`

## predict Dónde está la rama
\`\`\`code
ramas = {"main": "a"}
ramas["idea"] = ramas["main"]
ramas["idea"] = "b"
print(ramas["main"], ramas["idea"])
\`\`\`
\`\`\`why
Crear una rama copia una dirección. Avanzar una no mueve la otra.
\`\`\`
## parsons Un cambio seguro
Ordena los pasos.
\`\`\`code
pasos = []
pasos.append("crear una rama")
pasos.append(f"{len(pasos) + 1}: hacer un commit")
pasos.append(f"{len(pasos) + 1}: pasar los tests")
print(pasos)
\`\`\`
## write El antepasado común
\`comun(padres, a, b)\`: \`padres[c]\` es la lista de padres de cada commit (una unión tiene dos). Devuelve el commit común más cercano a \`a\`, contando pasos, o \`None\`.
Un commit es antepasado de sí mismo.
\`\`\`starter
def comun(padres: dict[str, list[str]], a: str, b: str) -> str | None:
    return None


H = {"a": [], "b": ["a"], "c": ["b"], "d": ["b"], "m": ["c", "d"], "e": ["d"], "z": []}
\`\`\`
\`\`\`solution
from collections import deque


def recorrer(padres: dict[str, list[str]], inicio: str):
    cola, vistos = deque([inicio]), {inicio}
    while cola:
        commit = cola.popleft()
        yield commit
        for p in padres[commit]:
            if p not in vistos:
                vistos.add(p)
                cola.append(p)


def comun(padres: dict[str, list[str]], a: str, b: str) -> str | None:
    de_b = set(recorrer(padres, b))
    return next((c for c in recorrer(padres, a) if c in de_b), None)


H = {"a": [], "b": ["a"], "c": ["b"], "d": ["b"], "m": ["c", "d"], "e": ["d"], "z": []}
\`\`\`
\`\`\`tests
comun(H, "c", "d") => 'b'
comun(H, "m", "e") => 'd'
comun(H, "c", "c") => 'c'
comun(H, "c", "z") => None
comun(H, "m", "c") => 'c'
\`\`\`
\`\`\`hints
- La historia es un grafo: ya sabes recorrerlo por capas.
- Junta todos los antepasados de \`b\`, y busca el primero de \`a\` que esté ahí.
- BFS da los más cercanos primero.
\`\`\`
\`\`\`mistakes
fail=2 | Una unión tiene dos padres | Si solo sigues el primero, te pierdes la otra rama. | Recorre toda la lista de padres.
fail=3 | Él mismo cuenta | Un commit es su propio antepasado. | Empieza el recorrido por el commit, no por sus padres.
\`\`\`
\`\`\`why
Es lo que hace \`git merge-base\` antes de unir dos ramas.
\`\`\`

# Medir antes de tocar
Nunca optimices a ojo. \`cProfile\` dice en qué función se va el tiempo, y \`time.perf_counter()\` mide un trozo.
Casi siempre, unas pocas líneas gastan casi todo. Arregla esas y vuelve a medir.
\`\`\`example
import cProfile
import io
import pstats

def lenta():
    return sum(i * i for i in range(20000))

p = cProfile.Profile()
p.runcall(lenta)
salida = io.StringIO()
pstats.Stats(p, stream=salida).print_stats()
print("lenta" in salida.getvalue())
\`\`\`

## predict Cuánto se gana
Un programa tarda 100 segundos: 80 en \`dibujar\` y 20 en \`leer\`.
\`\`\`code
dibujar, leer = 80, 20
print(dibujar + leer // 10)
print(dibujar // 2 + leer)
\`\`\`
\`\`\`why
Hacer \`leer\` diez veces más rápido ahorra 18 segundos. Partir \`dibujar\` a la mitad ahorra 40.
\`\`\`
## complete Un cronómetro
\`\`\`code
import time
from contextlib import contextmanager

@contextmanager
def medir(nombre):
    inicio = time.[[perf_counter]]()
    yield
    tardo = time.perf_counter() [[-]] inicio
    print(nombre, tardo < 1)

with medir("suma"):
    sum(range(1000))
\`\`\`
## optimize El informe eterno
\`informe(ventas)\`: recibe pares \`(cliente, monto)\` y devuelve los tres clientes que más gastaron, de mayor a menor, y por nombre en caso de empate. Es correcta y muy lenta.
\`\`\`starter
def informe(ventas: list[tuple[str, int]]) -> list[str]:
    clientes = []
    for cliente, _ in ventas:
        if cliente not in clientes:
            clientes.append(cliente)
    totales = []
    for cliente in clientes:
        totales.append((-sum(m for c, m in ventas if c == cliente), cliente))
    return [cliente for _, cliente in sorted(totales)[:3]]
\`\`\`
\`\`\`solution
import heapq
from collections import defaultdict


def informe(ventas: list[tuple[str, int]]) -> list[str]:
    totales: dict[str, int] = defaultdict(int)
    for cliente, monto in ventas:
        totales[cliente] += monto
    return heapq.nsmallest(3, totales, key=lambda c: (-totales[c], c))
\`\`\`
\`\`\`tests
informe([("bo", 5), ("lía", 9), ("bo", 6)]) => ['bo', 'lía']
informe([]) => []
informe([("b", 1), ("a", 1), ("c", 1), ("d", 1)]) => ['a', 'b', 'c']
? informe([(f"c{i % 20000}", i) for i in range(100000)]) => ['c19999', 'c19998', 'c19997']
\`\`\`
\`\`\`hints
- Cuenta cuántas veces se recorre la lista completa de ventas.
- Un solo recorrido basta si guardas el total de cada cliente.
- \`totales[cliente] += monto\` con un \`defaultdict(int)\`.
\`\`\`
\`\`\`mistakes
code~sum\\(.* for .* if | Un recorrido por cliente | Con 20 000 clientes y 100 000 ventas son dos mil millones de pasos. | Acumula en un diccionario mientras lees.
fail=3 | El empate | Con el mismo total decide el nombre. | Ordena por \`(-total, nombre)\`.
\`\`\`
\`\`\`why
De \`clientes × ventas\` a un solo recorrido. Ninguna mejora pequeña se acerca a eso.
\`\`\`

# La biblioteca de la ciudad | respiro
Una **caché** guarda resultados caros para reutilizarlos. El problema difícil es saber cuándo tirarlos.
\`lru_cache(maxsize=n)\` conserva los \`n\` usados más recientemente.
\`\`\`example
from functools import lru_cache

@lru_cache(maxsize=2)
def traer(n):
    print("busca", n)
    return n

traer(1), traer(2), traer(1), traer(3), traer(2)
\`\`\`

## predict Aciertos
\`\`\`code
from functools import lru_cache

@lru_cache(maxsize=None)
def f(n):
    return n

for n in [1, 2, 1, 1, 3]:
    f(n)
print(f.cache_info().hits, f.cache_info().misses)
\`\`\`
\`\`\`why
La primera vez de 1, 2 y 3 son fallos. Las otras dos veces del 1 son aciertos.
\`\`\`
## complete Que caduque
\`\`\`code
import time

guardado = {}

def leer(clave, buscar, dura):
    valor, vence = guardado.get(clave, (None, 0))
    if time.monotonic() [[>=]] vence:
        valor = buscar(clave)
        guardado[clave] = (valor, time.monotonic() [[+]] dura)
    return valor

print(leer("a", str.upper, 60), leer("a", str.lower, 60))
\`\`\`
## write Tu propia LRU
\`LRU(capacidad)\` con \`get(clave)\`, que devuelve el valor o \`None\`, y \`put(clave, valor)\`. Al llenarse, tira la que lleva más tiempo sin usarse. Leer y escribir cuentan como uso.
\`\`\`starter
class LRU:
    def __init__(self, capacidad: int) -> None:
        self.capacidad = capacidad


def prueba(capacidad: int, ordenes: list):
    lru, salida = LRU(capacidad), []
    for o in ordenes:
        lru.put(*o) if isinstance(o, tuple) else salida.append(lru.get(o))
    return salida
\`\`\`
\`\`\`solution
from collections import OrderedDict


class LRU:
    def __init__(self, capacidad: int) -> None:
        self.capacidad = capacidad
        self._datos: OrderedDict = OrderedDict()

    def get(self, clave):
        if clave not in self._datos:
            return None
        self._datos.move_to_end(clave)
        return self._datos[clave]

    def put(self, clave, valor) -> None:
        self._datos[clave] = valor
        self._datos.move_to_end(clave)
        if len(self._datos) > self.capacidad:
            self._datos.popitem(last=False)


def prueba(capacidad: int, ordenes: list):
    lru, salida = LRU(capacidad), []
    for o in ordenes:
        lru.put(*o) if isinstance(o, tuple) else salida.append(lru.get(o))
    return salida
\`\`\`
\`\`\`tests
prueba(2, [("a", 1), ("b", 2), "a", ("c", 3), "b", "a"]) => [1, None, 1]
prueba(1, [("a", 1), ("a", 5), "a"]) => [5]
prueba(2, [("a", 1), ("b", 2), ("a", 9), ("c", 3), "b", "a"]) => [None, 9]
prueba(2, ["x"]) => [None]
\`\`\`
\`\`\`hints
- Los diccionarios recuerdan el orden de llegada.
- Cada vez que se usa una clave, muévela al final. La primera es la más olvidada.
- \`OrderedDict\` tiene \`move_to_end\` y \`popitem(last=False)\`.
\`\`\`
\`\`\`mistakes
fail=1 | Leer también es usar | \`a\` se leyó hace poco, así que la que sale es \`b\`. | Mueve la clave al final en \`get\`.
fail=3 | Escribir de nuevo también cuenta | Cambiar el valor de \`a\` la renueva. | Mueve la clave al final en \`put\`.
\`\`\`
\`\`\`why
Todas las operaciones cuestan lo mismo con diez claves que con un millón.
\`\`\`

# El correo de la ciudad
Un paquete instalable tiene su código en una carpeta, un \`pyproject.toml\` y tests. Al publicarlo se le da una versión.
**Versionado semántico**: \`MAYOR.MENOR.PARCHE\`. Sube el mayor si rompes algo, el menor si agregas y el parche si arreglas.
\`\`\`example
def siguiente(version: str, cambio: str) -> str:
    mayor, menor, parche = map(int, version.split("."))
    if cambio == "rompe":
        return f"{mayor + 1}.0.0"
    return f"{mayor}.{menor + 1}.0" if cambio == "agrega" else f"{mayor}.{menor}.{parche + 1}"

print(siguiente("1.4.2", "agrega"))
\`\`\`

## predict Solo al ejecutarlo
\`\`\`code
def main():
    print("corre")

print(__name__ == "__main__")
if __name__ == "__main__":
    main()
\`\`\`
\`\`\`why
\`__name__\` vale \`"__main__"\` en el archivo que se ejecuta. Si alguien lo importa, no corre \`main\`.
\`\`\`
## complete Una orden de consola
\`\`\`code
import argparse

p = argparse.ArgumentParser()
p.[[add_argument]]("archivo")
p.add_argument("--veces", type=[[int]], default=1)
datos = p.parse_args(["mapa.txt", "--veces", "3"])
print(datos.archivo, datos.veces + 1)
\`\`\`
## write Orden de instalación
\`orden(dependencias)\`: \`{"app": ["web", "log"], "web": ["log"], "log": []}\`. Devuelve una lista donde cada paquete va después de los que necesita. Si hay varios listos, primero el menor por alfabeto.
Si hay un ciclo, lanza \`ValueError\`.
\`\`\`starter
def orden(dependencias: dict[str, list[str]]) -> list[str]:
    return sorted(dependencias)


def prueba(d):
    try:
        return orden(d)
    except ValueError:
        return "ciclo"
\`\`\`
\`\`\`solution
def orden(dependencias: dict[str, list[str]]) -> list[str]:
    faltan = {p: set(d) for p, d in dependencias.items()}
    salida: list[str] = []
    while faltan:
        listos = [p for p, d in faltan.items() if not d]
        if not listos:
            raise ValueError("hay un ciclo")
        elegido = min(listos)
        salida.append(elegido)
        del faltan[elegido]
        for d in faltan.values():
            d.discard(elegido)
    return salida


def prueba(d):
    try:
        return orden(d)
    except ValueError:
        return "ciclo"
\`\`\`
\`\`\`tests
prueba({"app": ["web", "log"], "web": ["log"], "log": []}) => ['log', 'web', 'app']
prueba({"b": [], "a": []}) => ['a', 'b']
prueba({"a": ["b"], "b": ["a"]}) => 'ciclo'
prueba({}) => []
prueba({"a": ["z"], "z": [], "b": []}) => ['b', 'z', 'a']
\`\`\`
\`\`\`hints
- Un paquete está listo cuando no le falta ninguno.
- Instala el menor de los listos, táchalo en los demás y repite.
- Si quedan paquetes y ninguno está listo, hay un ciclo.
\`\`\`
\`\`\`mistakes
err~RecursionError | Un ciclo sin salida | La recursión sigue \`a → b → a\` para siempre. | Detecta que ninguno está listo.
fail=5 | El orden de los listos | Al principio \`b\` y \`z\` están listos, y \`b\` va primero. | Elige con \`min\` en cada vuelta.
\`\`\`
\`\`\`why
Se llama orden topológico. Lo usan los instaladores, los compiladores y las hojas de cálculo.
\`\`\`

# Jefe: De 20 a 60 cuadros | jefe
El motor de la ciudad calcula choques a 20 cuadros por segundo. Hay que llegar a 60.

## boss Choques en la ciudad
\`choques(puntos, r)\`: devuelve cuántas parejas de puntos están a distancia \`r\` o menos. Es correcta, pero compara todos con todos.
Con 20 000 puntos debe terminar en menos de 2 segundos. Divide la ciudad en celdas de lado \`r\`: solo pueden chocar los de celdas vecinas.
\`\`\`starter
def choques(puntos: list[tuple[int, int]], r: int) -> int:
    total = 0
    for i, (x1, y1) in enumerate(puntos):
        for x2, y2 in puntos[i + 1 :]:
            if (x1 - x2) ** 2 + (y1 - y2) ** 2 <= r * r:
                total += 1
    return total


def ciudad(n: int):
    x = 7
    for _ in range(n):
        x = (x * 1103515245 + 12345) % 2**31
        y = (x * 1103515245 + 12345) % 2**31
        yield x // 1024 % 5000, y // 1024 % 5000
        x = y
\`\`\`
\`\`\`solution
from collections import defaultdict


def choques(puntos: list[tuple[int, int]], r: int) -> int:
    celdas: dict[tuple[int, int], list[tuple[int, int]]] = defaultdict(list)
    total, limite, lado = 0, r * r, max(r, 1)
    for x, y in puntos:
        cx, cy = x // lado, y // lado
        for vx in (cx - 1, cx, cx + 1):
            for vy in (cy - 1, cy, cy + 1):
                for x2, y2 in celdas.get((vx, vy), ()):
                    if (x - x2) ** 2 + (y - y2) ** 2 <= limite:
                        total += 1
        celdas[cx, cy].append((x, y))
    return total


def ciudad(n: int):
    x = 7
    for _ in range(n):
        x = (x * 1103515245 + 12345) % 2**31
        y = (x * 1103515245 + 12345) % 2**31
        yield x // 1024 % 5000, y // 1024 % 5000
        x = y
\`\`\`
\`\`\`tests
choques([(0, 0), (3, 4), (10, 10)], 5) => 1
choques([], 5) => 0
choques([(1, 1), (1, 1), (1, 1)], 0) => 3
choques([(-1, 0), (1, 0)], 2) => 1
? choques(list(ciudad(20000)), 20) => 9885
\`\`\`
\`\`\`hints
- La mayoría de las comparaciones son entre puntos que están lejísimos.
- Agrupa los puntos por celda \`(x // r, y // r)\`. Un choque solo puede venir de las 9 celdas de alrededor.
- Agrega cada punto a su celda después de compararlo: así cada pareja se cuenta una vez.
\`\`\`
\`\`\`mistakes
err~ZeroDivisionError | Un radio de cero | No se puede dividir entre 0 para hallar la celda. | Usa \`max(r, 1)\` como lado.
fail=1 | Se contaron dos veces | Si comparas cada celda con todas sus vecinas, cada pareja sale dos veces. | Compara solo con los puntos que ya pasaron.
\`\`\`
\`\`\`why
De 200 millones de comparaciones a unas pocas por punto. Es la misma idea que usan los motores de física.
\`\`\`
`,se=`# Leer el código de otros
Una buena **revisión** busca primero lo que rompe: errores, seguridad y casos raros. Después la claridad. El estilo se lo deja a las herramientas.
Señala el problema, explica por qué y propone una salida. Se critica el código, nunca a la persona.
\`\`\`example
hallazgos = [("estilo", "espacios"), ("error", "divide entre 0"), ("claridad", "nombre x")]
orden = {"error": 0, "claridad": 1, "estilo": 2}
for tipo, detalle in sorted(hallazgos, key=lambda h: orden[h[0]]):
    print(tipo, "-", detalle)
\`\`\`

## review Búsqueda de usuarios
Señala las 3 líneas con problemas.
\`\`\`code
def buscar(db, nombre):
    sql = f"SELECT * FROM usuarios WHERE nombre = '{nombre}'"  !! El nombre se pega dentro del SQL: alguien puede escribir una orden ahí. Usa parámetros.
    filas = db.execute(sql).fetchall()
    for fila in filas:
        print(fila["clave"])  !! Escribe contraseñas en el registro.
    return filas[0]  !! Si nadie coincide, la lista está vacía y falla con IndexError.
\`\`\`
## review El caché compartido
Señala las 2 líneas con problemas.
\`\`\`code
def cargar(ruta, cache={}):  !! El valor de costumbre se comparte entre todas las llamadas del programa.
    if ruta not in cache:
        with open(ruta, encoding="utf-8") as f:
            cache[ruta] = f.read()
    return cache[ruta]


def tamanos(rutas):
    total = 0
    for i in range(len(rutas) - 1):  !! Se salta el último archivo. Mejor: \`for ruta in rutas\`.
        total += len(cargar(rutas[i]))
    return total
\`\`\`
## write Consulta segura
\`buscar(db, texto, limite=10)\`: devuelve los nombres que contienen \`texto\`, sin distinguir mayúsculas, en orden alfabético y como mucho \`limite\`.
Usa parámetros. \`%\` y \`_\` escritos por el usuario deben buscarse como letras normales.
\`\`\`starter
import sqlite3


def buscar(db, texto: str, limite: int = 10) -> list[str]:
    filas = db.execute(f"SELECT nombre FROM heroes WHERE nombre LIKE '%{texto}%'")
    return [f[0] for f in filas]


def prueba(texto: str, limite: int = 10):
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE heroes (nombre TEXT)")
    db.executemany("INSERT INTO heroes VALUES (?)", [("Lía",), ("Bruno",), ("100%",), ("O'Neil",), ("Brida",)])
    return buscar(db, texto, limite), db.execute("SELECT COUNT(*) FROM heroes").fetchone()[0]
\`\`\`
\`\`\`solution
import sqlite3


def buscar(db, texto: str, limite: int = 10) -> list[str]:
    limpio = texto.replace("\\\\", "\\\\\\\\").replace("%", "\\\\%").replace("_", "\\\\_")
    filas = db.execute(
        "SELECT nombre FROM heroes WHERE nombre LIKE ? ESCAPE '\\\\' ORDER BY nombre LIMIT ?",
        (f"%{limpio}%", limite),
    )
    return [f[0] for f in filas]


def prueba(texto: str, limite: int = 10):
    db = sqlite3.connect(":memory:")
    db.execute("CREATE TABLE heroes (nombre TEXT)")
    db.executemany("INSERT INTO heroes VALUES (?)", [("Lía",), ("Bruno",), ("100%",), ("O'Neil",), ("Brida",)])
    return buscar(db, texto, limite), db.execute("SELECT COUNT(*) FROM heroes").fetchone()[0]
\`\`\`
\`\`\`tests
prueba("br") => (['Brida', 'Bruno'], 5)
prueba("br", 1) => (['Brida'], 5)
prueba("O'N") => (["O'Neil"], 5)
prueba("%") => (['100%'], 5)
prueba("' OR 1=1 --") => ([], 5)
\`\`\`
\`\`\`hints
- Los datos van aparte de la consulta: un \`?\` por cada uno.
- \`LIKE\` usa \`%\` como comodín. \`ESCAPE\` permite decir cuándo es una letra.
- \`"... LIKE ? ESCAPE '\\\\' ORDER BY nombre LIMIT ?"\`
\`\`\`
\`\`\`mistakes
code~f["'].*SELECT | Texto dentro del SQL | Una comilla en el nombre rompe la consulta, o la cambia. | Usa \`?\` y pasa los datos aparte.
fail=4 | El % se comportó como comodín | \`%\` coincide con todo. | Escápalo y agrega \`ESCAPE\`.
\`\`\`
\`\`\`why
Con parámetros, la base de datos nunca confunde un dato con una orden.
\`\`\`

# El plano general
La **arquitectura** decide qué depende de qué. Regla útil: las reglas del negocio no conocen la pantalla, la red ni la base de datos.
Los detalles se conectan desde fuera, por interfaces pequeñas. Se conoce como *puertos y adaptadores*.
\`\`\`example
def cerrar_venta(precio: int, guardar, avisar) -> int:
    total = precio + precio // 10
    guardar(total)
    avisar(f"Vendido por {total}")
    return total

guardado = []
cerrar_venta(100, guardado.append, print)
print(guardado)
\`\`\`

## predict Quién conoce a quién
\`\`\`code
depende = {"pantalla": ["reglas"], "disco": ["reglas"], "reglas": []}
print([p for p, d in depende.items() if not d])
print(sum("reglas" in d for d in depende.values()))
\`\`\`
\`\`\`why
Las reglas no dependen de nadie, y las otras dos dependen de ellas. Cambiar la pantalla no toca las reglas.
\`\`\`
## review Capas mezcladas
Señala las 3 líneas con problemas.
\`\`\`code
class ReglasDeCombate:
    def __init__(self):
        self.db = sqlite3.connect("juego.db")  !! Las reglas crean su propia base de datos: no se pueden probar ni cambiar sin ella.

    def dano(self, ataque, defensa):
        return max(1, ataque - defensa)

    def critico(self, ataque):
        return ataque * 2 if random.random() < 0.1 else ataque  !! El azar está escondido dentro. Recíbelo para poder probarlo.

    def mostrar(self, dano):
        ventana.dibujar(f"-{dano}", color="rojo")  !! Las reglas conocen la pantalla.
\`\`\`
## write Vigilar las capas
\`violaciones(capas, imports)\`: \`capas\` va de fuera hacia dentro, y cada una tiene sus módulos. Un módulo puede importar de su capa o de las más internas, nunca de una más externa.
Devuelve la lista ordenada de parejas \`(quien, a quien)\` que rompen la regla.
\`\`\`starter
def violaciones(capas: list[list[str]], imports: dict[str, list[str]]) -> list[tuple[str, str]]:
    return []


CAPAS = [["pantalla", "disco"], ["casos"], ["reglas"]]
\`\`\`
\`\`\`solution
def violaciones(capas: list[list[str]], imports: dict[str, list[str]]) -> list[tuple[str, str]]:
    nivel = {modulo: i for i, capa in enumerate(capas) for modulo in capa}
    return sorted(
        (quien, otro)
        for quien, otros in imports.items()
        for otro in otros
        if nivel[otro] < nivel[quien]
    )


CAPAS = [["pantalla", "disco"], ["casos"], ["reglas"]]
\`\`\`
\`\`\`tests
violaciones(CAPAS, {"pantalla": ["casos"], "casos": ["reglas"], "reglas": []}) => []
violaciones(CAPAS, {"reglas": ["disco"], "casos": ["pantalla"]}) => [('casos', 'pantalla'), ('reglas', 'disco')]
violaciones(CAPAS, {"pantalla": ["disco"]}) => []
violaciones(CAPAS, {}) => []
\`\`\`
\`\`\`hints
- Dale un número a cada capa y anota en cuál está cada módulo.
- Una dependencia es mala si el número de destino es menor que el de origen.
- \`nivel = {modulo: i for i, capa in enumerate(capas) for modulo in capa}\`
\`\`\`
\`\`\`mistakes
fail=3 | Vecinos de la misma capa | Importar de la propia capa está permitido. | Compara con \`<\`, no con \`<=\`.
fail=2 | Falta el orden | La lista se devuelve ordenada. | Pásala por \`sorted\`.
\`\`\`
\`\`\`why
Un test así, corriendo en cada cambio, mantiene la arquitectura mejor que un documento.
\`\`\`

# Escribir para quien viene
La documentación responde lo que el código no puede: para qué existe, por qué se decidió así y cómo se empieza.
Un \`docstring\` va justo debajo del \`def\`. Los ejemplos dentro de él se pueden comprobar con \`doctest\`.
\`\`\`example
import doctest

def dano(ataque: int, defensa: int) -> int:
    """Daño de un golpe. Nunca baja de 1.

    >>> dano(3, 20)
    1
    """
    return max(1, ataque - defensa)

print(doctest.testmod().failed)
\`\`\`

## predict La documentación que miente
\`\`\`code
def doble(n):
    """Devuelve el triple."""
    return n * 2

print(doble(2))
print(doble.__doc__)
\`\`\`
\`\`\`why
El texto dice una cosa y el código otra. Por eso conviene que los ejemplos se ejecuten en los tests.
\`\`\`
## review Comentarios que estorban
Señala las 2 líneas con problemas.
\`\`\`code
def espera(intento):
    # suma uno al intento  !! Repite lo que ya dice el código, y no aporta nada.
    intento += 1
    # El servidor bloquea si se insiste antes de 2 s (incidente de marzo).
    segundos = max(2, 2 ** intento)
    # TODO arreglar esto  !! No dice qué, ni por qué, ni para quién: nadie podrá resolverlo.
    return min(segundos, 60)
\`\`\`
## write Índice automático
\`indice(markdown)\`: devuelve la tabla de contenidos. Cada \`##\` da \`- [Título](#titulo)\` y cada \`###\` lo mismo con dos espacios delante.
El ancla va en minúsculas, con \`-\` en lugar de espacios y sin signos. Los títulos repetidos agregan \`-1\`, \`-2\`. Ignora lo que esté entre líneas de tres comillas invertidas.
\`\`\`starter
MARCA = "\`" * 3


def indice(markdown: str) -> str:
    return ""


DOC = f"# Forja\\n## Cómo empezar\\n### ¿Qué hace?\\n{MARCA}\\n## no\\n{MARCA}\\n## Uso\\n## Uso"
\`\`\`
\`\`\`solution
import re

MARCA = "\`" * 3


def indice(markdown: str) -> str:
    salida, vistos, codigo = [], {}, False
    for linea in markdown.splitlines():
        if linea.startswith(MARCA):
            codigo = not codigo
        encontrado = None if codigo else re.match(r"(###?) (.+)", linea)
        if not encontrado:
            continue
        titulo = encontrado[2].strip()
        ancla = re.sub(r"[^\\w\\- ]", "", titulo.lower()).replace(" ", "-")
        veces = vistos.get(ancla, 0)
        vistos[ancla] = veces + 1
        sangria = "  " * (len(encontrado[1]) - 2)
        salida.append(f"{sangria}- [{titulo}](#{ancla}{f'-{veces}' if veces else ''})")
    return "\\n".join(salida)


DOC = f"# Forja\\n## Cómo empezar\\n### ¿Qué hace?\\n{MARCA}\\n## no\\n{MARCA}\\n## Uso\\n## Uso"
\`\`\`
\`\`\`tests
indice("## Uso") => '- [Uso](#uso)'
indice("# Solo título") => ''
indice("## A b\\n### C!") => '- [A b](#a-b)\\n  - [C!](#c)'
indice(DOC) => '- [Cómo empezar](#cómo-empezar)\\n  - [¿Qué hace?](#qué-hace)\\n- [Uso](#uso)\\n- [Uso](#uso-1)'
\`\`\`
\`\`\`hints
- Recorre línea por línea y recuerda si estás dentro de un bloque de código.
- Una expresión regular separa las almohadillas del título.
- \`re.match(r"(###?) (.+)", linea)\`
\`\`\`
\`\`\`mistakes
fail=2 | El título principal no entra | Un solo \`#\` es el nombre del documento. | Acepta dos o tres almohadillas.
fail=4 | El código también tiene almohadillas | Dentro de un bloque de código, \`##\` no es un título. | Cambia un interruptor en cada línea de marca.
\`\`\`
\`\`\`why
Es lo mismo que hace GitHub para enlazar los títulos de un README.
\`\`\`

# La sala de té | respiro
Una buena **API** es difícil de usar mal. Nombres claros, valores por defecto sensatos, errores que explican qué hacer.
Cambiarla cuesta caro: hay gente usándola. Por eso se marca lo viejo antes de quitarlo.
\`\`\`example
import warnings

def cortar(texto: str, *, maximo: int = 10) -> str:
    return texto if len(texto) <= maximo else texto[: maximo - 1] + "…"

print(cortar("El consejo senior", maximo=12))
\`\`\`

## predict Obligar a nombrar
\`\`\`code
def mover(pieza, *, x, y):
    return f"{pieza} a {x},{y}"

try:
    print(mover("torre", 3, 5))
except TypeError:
    print("di cuál es cuál")
\`\`\`
\`\`\`why
Lo que va después de \`*\` solo se puede dar por nombre. Así nadie confunde \`x\` con \`y\`.
\`\`\`
## complete Avisar antes de quitar
\`\`\`code
import warnings

def viejo():
    [[warnings]].warn("usa nuevo()", DeprecationWarning, stacklevel=2)
    return nuevo()

def nuevo():
    return 7

with warnings.catch_warnings(record=[[True]]) as avisos:
    warnings.simplefilter("always")
    print(viejo(), len(avisos))
\`\`\`
## write Páginas sin sorpresas
\`pagina(ids, limite=3, cursor=None)\`: \`ids\` está ordenado. Devuelve \`{"datos": [...], "siguiente": cursor}\` con hasta \`limite\` ids mayores que el cursor. \`siguiente\` es el último id entregado, o \`None\` si no queda nada.
Un \`limite\` fuera de 1 a 100 lanza \`ValueError\`. Si alguien agrega ids mientras tanto, no deben repetirse ni saltarse los demás.
\`\`\`starter
def pagina(ids: list[int], limite: int = 3, cursor: int | None = None) -> dict:
    return {"datos": ids[:limite], "siguiente": None}


def prueba(limite: int):
    try:
        return pagina([1, 2], limite)["datos"]
    except ValueError:
        return "límite inválido"


def con_cambios():
    ids = [10, 20, 30, 40]
    primera = pagina(ids, 2)
    ids.insert(0, 5)
    return primera["datos"] + pagina(ids, 2, primera["siguiente"])["datos"]
\`\`\`
\`\`\`solution
from bisect import bisect_right


def pagina(ids: list[int], limite: int = 3, cursor: int | None = None) -> dict:
    if not 1 <= limite <= 100:
        raise ValueError("el límite va de 1 a 100")
    inicio = 0 if cursor is None else bisect_right(ids, cursor)
    datos = ids[inicio : inicio + limite]
    hay_mas = inicio + limite < len(ids)
    return {"datos": datos, "siguiente": datos[-1] if hay_mas else None}


def prueba(limite: int):
    try:
        return pagina([1, 2], limite)["datos"]
    except ValueError:
        return "límite inválido"


def con_cambios():
    ids = [10, 20, 30, 40]
    primera = pagina(ids, 2)
    ids.insert(0, 5)
    return primera["datos"] + pagina(ids, 2, primera["siguiente"])["datos"]
\`\`\`
\`\`\`tests
pagina([1, 2, 3, 4]) => {'datos': [1, 2, 3], 'siguiente': 3}
pagina([1, 2, 3, 4], cursor=3) => {'datos': [4], 'siguiente': None}
pagina([1, 2, 3]) => {'datos': [1, 2, 3], 'siguiente': None}
prueba(0) => 'límite inválido'
con_cambios() => [10, 20, 30, 40]
pagina([], 5) => {'datos': [], 'siguiente': None}
\`\`\`
\`\`\`hints
- Un número de página se desplaza cuando la lista cambia. Un id no.
- Empieza justo después del cursor y mira si queda algo más.
- \`bisect_right(ids, cursor)\` da esa posición.
\`\`\`
\`\`\`mistakes
err~IndexError | Una página vacía | \`datos[-1]\` falla si no hay datos. | Calcula antes si queda algo.
fail=3 | Prometiste otra página | Con tres ids y límite tres ya no queda nada. | \`siguiente\` debe ser \`None\`.
\`\`\`
\`\`\`why
Las listas largas de casi cualquier servicio real se recorren así, con cursores.
\`\`\`

# Decidir y dejar escrito
Un senior decide con información incompleta y deja escrito por qué: el contexto, las opciones, la elección y lo que se paga.
Ese papel se llama **ADR**. Evita repetir la discusión un año después.
\`\`\`example
adr = {
    "contexto": "40 usuarios, una sola máquina",
    "opciones": ["SQLite", "PostgreSQL"],
    "decisión": "SQLite",
    "costo": "si hay varias máquinas, habrá que migrar",
}
print(adr["decisión"], "-", adr["costo"])
\`\`\`

## predict Pesar opciones
\`\`\`code
pesos = {"simple": 3, "rápido": 1}
opciones = {"A": {"simple": 4, "rápido": 1}, "B": {"simple": 2, "rápido": 5}}
notas = {o: sum(pesos[c] * v for c, v in n.items()) for o, n in opciones.items()}
print(notas)
print(max(notas, key=notas.get))
\`\`\`
\`\`\`why
A suma 12 + 1 y B suma 6 + 5. Si la velocidad pesara más, ganaría B: por eso los pesos se escriben.
\`\`\`
## review Un cambio demasiado valiente
Señala las 3 líneas con problemas.
\`\`\`code
def migrar(db):
    db.execute("ALTER TABLE heroes DROP COLUMN apodo")  !! Borra datos sin copia y sin forma de volver atrás.
    db.execute("ALTER TABLE heroes ADD COLUMN nivel INTEGER DEFAULT 1")
    for heroe in db.execute("SELECT id FROM heroes").fetchall():  !! Una consulta por héroe: con un millón tardaría horas. Un solo \`UPDATE\` hace lo mismo.
        db.execute("UPDATE heroes SET nivel = 2 WHERE id = ?", (heroe[0],))
    # Sin transacción: si se corta, queda a medias.  !! El comentario reconoce el problema en vez de resolverlo.
\`\`\`
## write Reversible
\`migrar(db, pasos)\`: cada paso es \`(número, sql)\`. Aplica en orden los que falten y guarda el número en \`PRAGMA user_version\`. Todo o nada: si uno falla, la base queda como estaba y sale el error.
Devuelve cuántos aplicó. Repetirla no hace nada.
\`\`\`starter
import sqlite3


def migrar(db, pasos: list[tuple[int, str]]) -> int:
    for _, sql in pasos:
        db.execute(sql)
    return len(pasos)


A = (1, "CREATE TABLE a (x)")
B = (2, "CREATE TABLE b (y)")
MAL = (3, "ESTO NO ES SQL")


def prueba(*tandas):
    db, salida = sqlite3.connect(":memory:", isolation_level=None), []
    for tanda in tandas:
        try:
            salida.append(migrar(db, list(tanda)))
        except sqlite3.Error:
            salida.append("error")
    tablas = [t[0] for t in db.execute("SELECT name FROM sqlite_master ORDER BY name")]
    return salida, tablas, db.execute("PRAGMA user_version").fetchone()[0]
\`\`\`
\`\`\`solution
import sqlite3


def migrar(db, pasos: list[tuple[int, str]]) -> int:
    actual = db.execute("PRAGMA user_version").fetchone()[0]
    faltan = sorted(p for p in pasos if p[0] > actual)
    db.execute("BEGIN")
    try:
        for numero, sql in faltan:
            db.execute(sql)
            db.execute(f"PRAGMA user_version = {int(numero)}")
        db.execute("COMMIT")
    except sqlite3.Error:
        db.execute("ROLLBACK")
        raise
    return len(faltan)


A = (1, "CREATE TABLE a (x)")
B = (2, "CREATE TABLE b (y)")
MAL = (3, "ESTO NO ES SQL")


def prueba(*tandas):
    db, salida = sqlite3.connect(":memory:", isolation_level=None), []
    for tanda in tandas:
        try:
            salida.append(migrar(db, list(tanda)))
        except sqlite3.Error:
            salida.append("error")
    tablas = [t[0] for t in db.execute("SELECT name FROM sqlite_master ORDER BY name")]
    return salida, tablas, db.execute("PRAGMA user_version").fetchone()[0]
\`\`\`
\`\`\`tests
prueba([A, B]) => ([2], ['a', 'b'], 2)
prueba([A], [A, B]) => ([1, 1], ['a', 'b'], 2)
prueba([A, B], [A, B]) => ([2, 0], ['a', 'b'], 2)
prueba([B, A]) => ([2], ['a', 'b'], 2)
prueba([A, MAL]) => (['error'], [], 0)
\`\`\`
\`\`\`hints
- \`PRAGMA user_version\` guarda un número dentro de la base: hasta dónde llegaste.
- Abre una transacción, aplica lo que falta y confírmala. Si algo falla, reviértela y relanza.
- \`BEGIN\`, \`COMMIT\` y \`ROLLBACK\`.
\`\`\`
\`\`\`mistakes
fail=5 | Quedó a medias | La primera tabla se creó antes del error. | Usa una transacción y \`ROLLBACK\`.
fail=3 | Se aplicó dos veces | La base ya estaba en la versión 2. | Compara cada número con \`user_version\`.
\`\`\`
\`\`\`why
ByteQuest guarda tu progreso exactamente con este patrón.
\`\`\`

# Jefe: El roguelike | jefe
El Consejo pide un juego completo: mapa, turnos, enemigos y partida guardada.

## project Roguelike de bolsillo
\`Juego(mapa)\`: \`@\` tú, \`g\` goblin (vida 2, daño 1), \`$\` oro, \`>\` salida, \`#\` muro, \`.\` suelo. Empiezas con 5 de vida.
\`turno(tecla)\`: \`w a s d\` mueven y \`.\` espera. Chocar con un goblin le quita 1. El oro se recoge al pisar. Después, cada goblin vivo (en orden de lectura) te golpea si está al lado, o da un paso hacia ti: horizontal si la distancia en x es mayor, si no vertical, y solo si la casilla está libre de muros y goblins.
\`estado()\` devuelve \`(resultado, vida, oro)\`. El resultado es \`jugando\`, \`ganaste\` (al pisar \`>\`, sin turno enemigo) o \`perdiste\` (vida 0). Un juego terminado no cambia.
\`guardar()\` devuelve un texto y \`Juego.cargar(texto)\` lo restaura igual. \`dibujar()\` devuelve las filas.
\`\`\`starter
class Juego:
    def __init__(self, mapa: list[str]) -> None:
        self.mapa = mapa


def jugar(mapa: list[str], teclas: str, guardando: bool = False):
    juego = Juego(mapa)
    for t in teclas:
        juego.turno(t)
        if guardando:
            juego = Juego.cargar(juego.guardar())
    return juego.estado(), juego.dibujar()
\`\`\`
\`\`\`solution
import json

PASOS = {"w": (0, -1), "a": (-1, 0), "s": (0, 1), "d": (1, 0)}


class Juego:
    def __init__(self, mapa: list[str]) -> None:
        self.resultado, self.vida, self.oro = "jugando", 5, 0
        self.goblins: list[list[int]] = []
        self.fondo: list[list[str]] = [list(fila) for fila in mapa]
        for y, fila in enumerate(self.fondo):
            for x, c in enumerate(fila):
                if c == "@":
                    self.heroe = [x, y]
                elif c == "g":
                    self.goblins.append([x, y, 2])
                if c in "@g":
                    fila[x] = "."

    def _muro(self, x: int, y: int) -> bool:
        dentro = 0 <= y < len(self.fondo) and 0 <= x < len(self.fondo[y])
        return not dentro or self.fondo[y][x] == "#"

    def _goblin(self, x: int, y: int) -> list[int] | None:
        return next((g for g in self.goblins if g[:2] == [x, y]), None)

    def turno(self, tecla: str) -> None:
        if self.resultado != "jugando":
            return
        if tecla in PASOS:
            self._mover(*PASOS[tecla])
        if self.resultado == "jugando":
            self._enemigos()

    def _mover(self, dx: int, dy: int) -> None:
        x, y = self.heroe[0] + dx, self.heroe[1] + dy
        if goblin := self._goblin(x, y):
            goblin[2] -= 1
            self.goblins = [g for g in self.goblins if g[2] > 0]
        elif not self._muro(x, y):
            self.heroe = [x, y]
            if self.fondo[y][x] == "$":
                self.oro += 1
                self.fondo[y][x] = "."
            elif self.fondo[y][x] == ">":
                self.resultado = "ganaste"

    def _enemigos(self) -> None:
        for g in sorted(self.goblins, key=lambda g: (g[1], g[0])):
            dx, dy = self.heroe[0] - g[0], self.heroe[1] - g[1]
            if abs(dx) + abs(dy) == 1:
                self.vida -= 1
                if self.vida == 0:
                    self.resultado = "perdiste"
                    return
                continue
            horizontal = abs(dx) > abs(dy)
            x = g[0] + (dx > 0) - (dx < 0) if horizontal else g[0]
            y = g[1] if horizontal else g[1] + (dy > 0) - (dy < 0)
            if not self._muro(x, y) and not self._goblin(x, y):
                g[:2] = [x, y]

    def estado(self) -> tuple[str, int, int]:
        return self.resultado, self.vida, self.oro

    def dibujar(self) -> list[str]:
        filas = [fila[:] for fila in self.fondo]
        for x, y, _ in self.goblins:
            filas[y][x] = "g"
        filas[self.heroe[1]][self.heroe[0]] = "@"
        return ["".join(fila) for fila in filas]

    def guardar(self) -> str:
        return json.dumps(vars(self))

    @classmethod
    def cargar(cls, texto: str) -> "Juego":
        juego = cls.__new__(cls)
        vars(juego).update(json.loads(texto))
        return juego


def jugar(mapa: list[str], teclas: str, guardando: bool = False):
    juego = Juego(mapa)
    for t in teclas:
        juego.turno(t)
        if guardando:
            juego = Juego.cargar(juego.guardar())
    return juego.estado(), juego.dibujar()
\`\`\`
\`\`\`tests
jugar(["@.$>"], "ddd") => (('ganaste', 5, 1), ['...@'])
jugar(["@#."], "d") => (('jugando', 5, 0), ['@#.'])
jugar(["@..g"], ".") => (('jugando', 5, 0), ['@.g.'])
jugar(["@.g"], "..") => (('jugando', 4, 0), ['@g.'])
jugar(["@g>"], "dddd") => (('ganaste', 4, 0), ['..@'])
jugar(["@g"], ".......") => (('perdiste', 0, 0), ['@g'])
jugar(["@..g", "...#"], "s.", True) => (('jugando', 5, 0), ['.g..', '@..#'])
jugar(["@$.g", "...>"], "dsdddd", True)[0] => ('ganaste', 4, 1)
? jugar(["#####", "#@gg#", "#####"], ".") => (('jugando', 4, 0), ['#####', '#@gg#', '#####'])
\`\`\`
\`\`\`hints
- Separa el fondo (muros, oro, salida) de lo que se mueve (héroe y goblins).
- Divide el turno en dos: primero tú, y si sigues jugando, los goblins.
- Si todo el estado son listas, números y textos, \`json.dumps(vars(self))\` ya es guardar.
\`\`\`
\`\`\`mistakes
err~AttributeError | Falta una pieza | La prueba usa \`turno\`, \`estado\`, \`dibujar\`, \`guardar\` y \`cargar\`. | Escribe las cinco, aunque empiecen vacías.
fail=6 | El caído siguió jugando | Con 0 de vida el juego termina. | Cambia el resultado y sal del turno.
fail=5 | Ganaste, pero te golpearon | Al pisar la salida el turno enemigo no ocurre. | Revisa el resultado antes de mover a los goblins.
\`\`\`
\`\`\`why
Datos simples y reglas en métodos pequeños: así un juego se puede guardar, probar y dibujar sin que una parte conozca a las otras.
\`\`\`
`,I=`{
  "worlds": [
    {
      "world": 1,
      "title": "Aldea Inicial"
    },
    {
      "world": 2,
      "title": "Bosque de Decisiones"
    },
    {
      "world": 3,
      "title": "Río de Bucles"
    },
    {
      "world": 4,
      "title": "Taller de Funciones"
    },
    {
      "world": 5,
      "title": "Mercado de Colecciones"
    },
    {
      "world": 6,
      "title": "Biblioteca de Texto"
    },
    {
      "world": 7,
      "title": "Cripta de la Memoria"
    },
    {
      "world": 8,
      "title": "Ciudadela de Objetos"
    },
    {
      "world": 9,
      "title": "Laboratorio de Bugs"
    },
    {
      "world": 10,
      "title": "Torre de Estructuras"
    },
    {
      "world": 11,
      "title": "Laberinto de Algoritmos"
    },
    {
      "world": 12,
      "title": "Montaña Recursiva"
    },
    {
      "world": 13,
      "title": "Forja Moderna"
    },
    {
      "world": 14,
      "title": "Fábrica de Patrones"
    },
    {
      "world": 15,
      "title": "Reactor Concurrente"
    },
    {
      "world": 16,
      "title": "Ciudad de Sistemas"
    },
    {
      "world": 17,
      "title": "Consejo Senior"
    }
  ]
}`,ce=l(o(((e,t)=>{var n,r=void 0,i=function(e){return r||(r=new Promise(function(n,r){var i=e===void 0?{}:e,a=i.onAbort;i.onAbort=function(e){r(Error(e)),a&&a(e)},i.postRun=i.postRun||[],i.postRun.push(function(){n(i)}),t=void 0;var o;o||=i===void 0?{}:i;var s=!!globalThis.window,c=!!globalThis.WorkerGlobalScope,l={SQLITE_ABORT:4,SQLITE_ABORT_ROLLBACK:516,SQLITE_ACCESS_EXISTS:0,SQLITE_ACCESS_READ:2,SQLITE_ACCESS_READWRITE:1,SQLITE_ALTER_TABLE:26,SQLITE_ANALYZE:28,SQLITE_ANY:5,SQLITE_ATTACH:24,SQLITE_AUTH:23,SQLITE_AUTH_USER:279,SQLITE_BLOB:4,SQLITE_BUSY:5,SQLITE_BUSY_RECOVERY:261,SQLITE_BUSY_SNAPSHOT:517,SQLITE_BUSY_TIMEOUT:773,SQLITE_CANTOPEN:14,SQLITE_CANTOPEN_CONVPATH:1038,SQLITE_CANTOPEN_DIRTYWAL:1294,SQLITE_CANTOPEN_FULLPATH:782,SQLITE_CANTOPEN_ISDIR:526,SQLITE_CANTOPEN_NOTEMPDIR:270,SQLITE_CANTOPEN_SYMLINK:1550,SQLITE_CARRAY_BLOB:4,SQLITE_CARRAY_DOUBLE:2,SQLITE_CARRAY_INT32:0,SQLITE_CARRAY_INT64:1,SQLITE_CARRAY_TEXT:3,SQLITE_CHECKPOINT_FULL:1,SQLITE_CHECKPOINT_NOOP:-1,SQLITE_CHECKPOINT_PASSIVE:0,SQLITE_CHECKPOINT_RESTART:2,SQLITE_CHECKPOINT_TRUNCATE:3,SQLITE_CONFIG_COVERING_INDEX_SCAN:20,SQLITE_CONFIG_GETMALLOC:5,SQLITE_CONFIG_GETMUTEX:11,SQLITE_CONFIG_GETPCACHE:15,SQLITE_CONFIG_GETPCACHE2:19,SQLITE_CONFIG_HEAP:8,SQLITE_CONFIG_LOG:16,SQLITE_CONFIG_LOOKASIDE:13,SQLITE_CONFIG_MALLOC:4,SQLITE_CONFIG_MEMDB_MAXSIZE:29,SQLITE_CONFIG_MEMSTATUS:9,SQLITE_CONFIG_MMAP_SIZE:22,SQLITE_CONFIG_MULTITHREAD:2,SQLITE_CONFIG_MUTEX:10,SQLITE_CONFIG_PAGECACHE:7,SQLITE_CONFIG_PCACHE:14,SQLITE_CONFIG_PCACHE2:18,SQLITE_CONFIG_PCACHE_HDRSZ:24,SQLITE_CONFIG_PMASZ:25,SQLITE_CONFIG_ROWID_IN_VIEW:30,SQLITE_CONFIG_SCRATCH:6,SQLITE_CONFIG_SERIALIZED:3,SQLITE_CONFIG_SINGLETHREAD:1,SQLITE_CONFIG_SMALL_MALLOC:27,SQLITE_CONFIG_SORTERREF_SIZE:28,SQLITE_CONFIG_SQLLOG:21,SQLITE_CONFIG_STMTJRNL_SPILL:26,SQLITE_CONFIG_URI:17,SQLITE_CONFIG_WIN32_HEAPSIZE:23,SQLITE_CONSTRAINT:19,SQLITE_CONSTRAINT_CHECK:275,SQLITE_CONSTRAINT_COMMITHOOK:531,SQLITE_CONSTRAINT_DATATYPE:3091,SQLITE_CONSTRAINT_FOREIGNKEY:787,SQLITE_CONSTRAINT_FUNCTION:1043,SQLITE_CONSTRAINT_NOTNULL:1299,SQLITE_CONSTRAINT_PINNED:2835,SQLITE_CONSTRAINT_PRIMARYKEY:1555,SQLITE_CONSTRAINT_ROWID:2579,SQLITE_CONSTRAINT_TRIGGER:1811,SQLITE_CONSTRAINT_UNIQUE:2067,SQLITE_CONSTRAINT_VTAB:2323,SQLITE_COPY:0,SQLITE_CORRUPT:11,SQLITE_CORRUPT_INDEX:779,SQLITE_CORRUPT_SEQUENCE:523,SQLITE_CORRUPT_VTAB:267,SQLITE_CREATE_INDEX:1,SQLITE_CREATE_TABLE:2,SQLITE_CREATE_TEMP_INDEX:3,SQLITE_CREATE_TEMP_TABLE:4,SQLITE_CREATE_TEMP_TRIGGER:5,SQLITE_CREATE_TEMP_VIEW:6,SQLITE_CREATE_TRIGGER:7,SQLITE_CREATE_VIEW:8,SQLITE_CREATE_VTABLE:29,SQLITE_DBCONFIG_DEFENSIVE:1010,SQLITE_DBCONFIG_DQS_DDL:1014,SQLITE_DBCONFIG_DQS_DML:1013,SQLITE_DBCONFIG_ENABLE_ATTACH_CREATE:1020,SQLITE_DBCONFIG_ENABLE_ATTACH_WRITE:1021,SQLITE_DBCONFIG_ENABLE_COMMENTS:1022,SQLITE_DBCONFIG_ENABLE_FKEY:1002,SQLITE_DBCONFIG_ENABLE_FTS3_TOKENIZER:1004,SQLITE_DBCONFIG_ENABLE_LOAD_EXTENSION:1005,SQLITE_DBCONFIG_ENABLE_QPSG:1007,SQLITE_DBCONFIG_ENABLE_TRIGGER:1003,SQLITE_DBCONFIG_ENABLE_VIEW:1015,SQLITE_DBCONFIG_FP_DIGITS:1023,SQLITE_DBCONFIG_LEGACY_ALTER_TABLE:1012,SQLITE_DBCONFIG_LEGACY_FILE_FORMAT:1016,SQLITE_DBCONFIG_LOOKASIDE:1001,SQLITE_DBCONFIG_MAINDBNAME:1e3,SQLITE_DBCONFIG_MAX:1023,SQLITE_DBCONFIG_NO_CKPT_ON_CLOSE:1006,SQLITE_DBCONFIG_RESET_DATABASE:1009,SQLITE_DBCONFIG_REVERSE_SCANORDER:1019,SQLITE_DBCONFIG_STMT_SCANSTATUS:1018,SQLITE_DBCONFIG_TRIGGER_EQP:1008,SQLITE_DBCONFIG_TRUSTED_SCHEMA:1017,SQLITE_DBCONFIG_WRITABLE_SCHEMA:1011,SQLITE_DBSTATUS_CACHE_HIT:7,SQLITE_DBSTATUS_CACHE_MISS:8,SQLITE_DBSTATUS_CACHE_SPILL:12,SQLITE_DBSTATUS_CACHE_USED:1,SQLITE_DBSTATUS_CACHE_USED_SHARED:11,SQLITE_DBSTATUS_CACHE_WRITE:9,SQLITE_DBSTATUS_DEFERRED_FKS:10,SQLITE_DBSTATUS_LOOKASIDE_HIT:4,SQLITE_DBSTATUS_LOOKASIDE_MISS_FULL:6,SQLITE_DBSTATUS_LOOKASIDE_MISS_SIZE:5,SQLITE_DBSTATUS_LOOKASIDE_USED:0,SQLITE_DBSTATUS_MAX:13,SQLITE_DBSTATUS_SCHEMA_USED:2,SQLITE_DBSTATUS_STMT_USED:3,SQLITE_DBSTATUS_TEMPBUF_SPILL:13,SQLITE_DELETE:9,SQLITE_DENY:1,SQLITE_DESERIALIZE_FREEONCLOSE:1,SQLITE_DESERIALIZE_READONLY:4,SQLITE_DESERIALIZE_RESIZEABLE:2,SQLITE_DETACH:25,SQLITE_DETERMINISTIC:2048,SQLITE_DIRECTONLY:524288,SQLITE_DONE:101,SQLITE_DROP_INDEX:10,SQLITE_DROP_TABLE:11,SQLITE_DROP_TEMP_INDEX:12,SQLITE_DROP_TEMP_TABLE:13,SQLITE_DROP_TEMP_TRIGGER:14,SQLITE_DROP_TEMP_VIEW:15,SQLITE_DROP_TRIGGER:16,SQLITE_DROP_VIEW:17,SQLITE_DROP_VTABLE:30,SQLITE_EMPTY:16,SQLITE_ERROR:1,SQLITE_ERROR_KEY:1281,SQLITE_ERROR_MISSING_COLLSEQ:257,SQLITE_ERROR_RESERVESIZE:1025,SQLITE_ERROR_RETRY:513,SQLITE_ERROR_SNAPSHOT:769,SQLITE_ERROR_UNABLE:1537,SQLITE_FAIL:3,SQLITE_FCNTL_BEGIN_ATOMIC_WRITE:31,SQLITE_FCNTL_BLOCK_ON_CONNECT:44,SQLITE_FCNTL_BUSYHANDLER:15,SQLITE_FCNTL_CHUNK_SIZE:6,SQLITE_FCNTL_CKPT_DONE:37,SQLITE_FCNTL_CKPT_START:39,SQLITE_FCNTL_CKSM_FILE:41,SQLITE_FCNTL_COMMIT_ATOMIC_WRITE:32,SQLITE_FCNTL_COMMIT_PHASETWO:22,SQLITE_FCNTL_DATA_VERSION:35,SQLITE_FCNTL_EXTERNAL_READER:40,SQLITE_FCNTL_FILESTAT:45,SQLITE_FCNTL_FILE_POINTER:7,SQLITE_FCNTL_GET_LOCKPROXYFILE:2,SQLITE_FCNTL_HAS_MOVED:20,SQLITE_FCNTL_JOURNAL_POINTER:28,SQLITE_FCNTL_LAST_ERRNO:4,SQLITE_FCNTL_LOCKSTATE:1,SQLITE_FCNTL_LOCK_TIMEOUT:34,SQLITE_FCNTL_MMAP_SIZE:18,SQLITE_FCNTL_NULL_IO:43,SQLITE_FCNTL_OVERWRITE:11,SQLITE_FCNTL_PDB:30,SQLITE_FCNTL_PERSIST_WAL:10,SQLITE_FCNTL_POWERSAFE_OVERWRITE:13,SQLITE_FCNTL_PRAGMA:14,SQLITE_FCNTL_RBU:26,SQLITE_FCNTL_RESERVE_BYTES:38,SQLITE_FCNTL_RESET_CACHE:42,SQLITE_FCNTL_ROLLBACK_ATOMIC_WRITE:33,SQLITE_FCNTL_SET_LOCKPROXYFILE:3,SQLITE_FCNTL_SIZE_HINT:5,SQLITE_FCNTL_SIZE_LIMIT:36,SQLITE_FCNTL_SYNC:21,SQLITE_FCNTL_SYNC_OMITTED:8,SQLITE_FCNTL_TEMPFILENAME:16,SQLITE_FCNTL_TRACE:19,SQLITE_FCNTL_VFSNAME:12,SQLITE_FCNTL_VFS_POINTER:27,SQLITE_FCNTL_WAL_BLOCK:24,SQLITE_FCNTL_WIN32_AV_RETRY:9,SQLITE_FCNTL_WIN32_GET_HANDLE:29,SQLITE_FCNTL_WIN32_SET_HANDLE:23,SQLITE_FCNTL_ZIPVFS:25,SQLITE_FINISH:2,SQLITE_FLOAT:2,SQLITE_FORMAT:24,SQLITE_FULL:13,SQLITE_FUNCTION:31,SQLITE_GET_LOCKPROXYFILE:2,SQLITE_IGNORE:2,SQLITE_INDEX_CONSTRAINT_EQ:2,SQLITE_INDEX_CONSTRAINT_FUNCTION:150,SQLITE_INDEX_CONSTRAINT_GE:32,SQLITE_INDEX_CONSTRAINT_GLOB:66,SQLITE_INDEX_CONSTRAINT_GT:4,SQLITE_INDEX_CONSTRAINT_IS:72,SQLITE_INDEX_CONSTRAINT_ISNOT:69,SQLITE_INDEX_CONSTRAINT_ISNOTNULL:70,SQLITE_INDEX_CONSTRAINT_ISNULL:71,SQLITE_INDEX_CONSTRAINT_LE:8,SQLITE_INDEX_CONSTRAINT_LIKE:65,SQLITE_INDEX_CONSTRAINT_LIMIT:73,SQLITE_INDEX_CONSTRAINT_LT:16,SQLITE_INDEX_CONSTRAINT_MATCH:64,SQLITE_INDEX_CONSTRAINT_NE:68,SQLITE_INDEX_CONSTRAINT_OFFSET:74,SQLITE_INDEX_CONSTRAINT_REGEXP:67,SQLITE_INDEX_SCAN_HEX:2,SQLITE_INDEX_SCAN_UNIQUE:1,SQLITE_INNOCUOUS:2097152,SQLITE_INSERT:18,SQLITE_INTEGER:1,SQLITE_INTERNAL:2,SQLITE_INTERRUPT:9,SQLITE_IOCAP_ATOMIC:1,SQLITE_IOCAP_ATOMIC16K:64,SQLITE_IOCAP_ATOMIC1K:4,SQLITE_IOCAP_ATOMIC2K:8,SQLITE_IOCAP_ATOMIC32K:128,SQLITE_IOCAP_ATOMIC4K:16,SQLITE_IOCAP_ATOMIC512:2,SQLITE_IOCAP_ATOMIC64K:256,SQLITE_IOCAP_ATOMIC8K:32,SQLITE_IOCAP_BATCH_ATOMIC:16384,SQLITE_IOCAP_IMMUTABLE:8192,SQLITE_IOCAP_POWERSAFE_OVERWRITE:4096,SQLITE_IOCAP_SAFE_APPEND:512,SQLITE_IOCAP_SEQUENTIAL:1024,SQLITE_IOCAP_SUBPAGE_READ:32768,SQLITE_IOCAP_UNDELETABLE_WHEN_OPEN:2048,SQLITE_IOERR:10,SQLITE_IOERR_ACCESS:3338,SQLITE_IOERR_AUTH:7178,SQLITE_IOERR_BADKEY:8970,SQLITE_IOERR_BEGIN_ATOMIC:7434,SQLITE_IOERR_BLOCKED:2826,SQLITE_IOERR_CHECKRESERVEDLOCK:3594,SQLITE_IOERR_CLOSE:4106,SQLITE_IOERR_CODEC:9226,SQLITE_IOERR_COMMIT_ATOMIC:7690,SQLITE_IOERR_CONVPATH:6666,SQLITE_IOERR_CORRUPTFS:8458,SQLITE_IOERR_DATA:8202,SQLITE_IOERR_DELETE:2570,SQLITE_IOERR_DELETE_NOENT:5898,SQLITE_IOERR_DIR_CLOSE:4362,SQLITE_IOERR_DIR_FSYNC:1290,SQLITE_IOERR_FSTAT:1802,SQLITE_IOERR_FSYNC:1034,SQLITE_IOERR_GETTEMPPATH:6410,SQLITE_IOERR_IN_PAGE:8714,SQLITE_IOERR_LOCK:3850,SQLITE_IOERR_MMAP:6154,SQLITE_IOERR_NOMEM:3082,SQLITE_IOERR_RDLOCK:2314,SQLITE_IOERR_READ:266,SQLITE_IOERR_ROLLBACK_ATOMIC:7946,SQLITE_IOERR_SEEK:5642,SQLITE_IOERR_SHMLOCK:5130,SQLITE_IOERR_SHMMAP:5386,SQLITE_IOERR_SHMOPEN:4618,SQLITE_IOERR_SHMSIZE:4874,SQLITE_IOERR_SHORT_READ:522,SQLITE_IOERR_TRUNCATE:1546,SQLITE_IOERR_UNLOCK:2058,SQLITE_IOERR_VNODE:6922,SQLITE_IOERR_WRITE:778,SQLITE_LAST_ERRNO:4,SQLITE_LIMIT_ATTACHED:7,SQLITE_LIMIT_COLUMN:2,SQLITE_LIMIT_COMPOUND_SELECT:4,SQLITE_LIMIT_EXPR_DEPTH:3,SQLITE_LIMIT_FUNCTION_ARG:6,SQLITE_LIMIT_LENGTH:0,SQLITE_LIMIT_LIKE_PATTERN_LENGTH:8,SQLITE_LIMIT_PARSER_DEPTH:12,SQLITE_LIMIT_SCHEMA:13,SQLITE_LIMIT_SQL_LENGTH:1,SQLITE_LIMIT_TRIGGER_DEPTH:10,SQLITE_LIMIT_TRIGGER_STEPS:14,SQLITE_LIMIT_VARIABLE_NUMBER:9,SQLITE_LIMIT_VDBE_OP:5,SQLITE_LIMIT_WORKER_THREADS:11,SQLITE_LOCKED:6,SQLITE_LOCKED_SHAREDCACHE:262,SQLITE_LOCKED_VTAB:518,SQLITE_LOCK_EXCLUSIVE:4,SQLITE_LOCK_NONE:0,SQLITE_LOCK_PENDING:3,SQLITE_LOCK_RESERVED:2,SQLITE_LOCK_SHARED:1,SQLITE_MISMATCH:20,SQLITE_MISUSE:21,SQLITE_MUTEX_FAST:0,SQLITE_MUTEX_RECURSIVE:1,SQLITE_MUTEX_STATIC_APP1:8,SQLITE_MUTEX_STATIC_APP2:9,SQLITE_MUTEX_STATIC_APP3:10,SQLITE_MUTEX_STATIC_LRU:6,SQLITE_MUTEX_STATIC_LRU2:7,SQLITE_MUTEX_STATIC_MAIN:2,SQLITE_MUTEX_STATIC_MASTER:2,SQLITE_MUTEX_STATIC_MEM:3,SQLITE_MUTEX_STATIC_MEM2:4,SQLITE_MUTEX_STATIC_OPEN:4,SQLITE_MUTEX_STATIC_PMEM:7,SQLITE_MUTEX_STATIC_PRNG:5,SQLITE_MUTEX_STATIC_VFS1:11,SQLITE_MUTEX_STATIC_VFS2:12,SQLITE_MUTEX_STATIC_VFS3:13,SQLITE_NOLFS:22,SQLITE_NOMEM:7,SQLITE_NOTADB:26,SQLITE_NOTFOUND:12,SQLITE_NOTICE:27,SQLITE_NOTICE_RBU:795,SQLITE_NOTICE_RECOVER_ROLLBACK:539,SQLITE_NOTICE_RECOVER_WAL:283,SQLITE_NULL:5,SQLITE_OK:0,SQLITE_OK_LOAD_PERMANENTLY:256,SQLITE_OK_SYMLINK:512,SQLITE_OPEN_AUTOPROXY:32,SQLITE_OPEN_CREATE:4,SQLITE_OPEN_DELETEONCLOSE:8,SQLITE_OPEN_EXCLUSIVE:16,SQLITE_OPEN_EXRESCODE:33554432,SQLITE_OPEN_FULLMUTEX:65536,SQLITE_OPEN_MAIN_DB:256,SQLITE_OPEN_MAIN_JOURNAL:2048,SQLITE_OPEN_MASTER_JOURNAL:16384,SQLITE_OPEN_MEMORY:128,SQLITE_OPEN_NOFOLLOW:16777216,SQLITE_OPEN_NOMUTEX:32768,SQLITE_OPEN_PRIVATECACHE:262144,SQLITE_OPEN_READONLY:1,SQLITE_OPEN_READWRITE:2,SQLITE_OPEN_SHAREDCACHE:131072,SQLITE_OPEN_SUBJOURNAL:8192,SQLITE_OPEN_SUPER_JOURNAL:16384,SQLITE_OPEN_TEMP_DB:512,SQLITE_OPEN_TEMP_JOURNAL:4096,SQLITE_OPEN_TRANSIENT_DB:1024,SQLITE_OPEN_URI:64,SQLITE_OPEN_WAL:524288,SQLITE_PERM:3,SQLITE_PRAGMA:19,SQLITE_PREPARE_DONT_LOG:16,SQLITE_PREPARE_FROM_DDL:32,SQLITE_PREPARE_NORMALIZE:2,SQLITE_PREPARE_NO_VTAB:4,SQLITE_PREPARE_PERSISTENT:1,SQLITE_PROTOCOL:15,SQLITE_RANGE:25,SQLITE_READ:20,SQLITE_READONLY:8,SQLITE_READONLY_CANTINIT:1288,SQLITE_READONLY_CANTLOCK:520,SQLITE_READONLY_DBMOVED:1032,SQLITE_READONLY_DIRECTORY:1544,SQLITE_READONLY_RECOVERY:264,SQLITE_READONLY_ROLLBACK:776,SQLITE_RECURSIVE:33,SQLITE_REINDEX:27,SQLITE_REPLACE:5,SQLITE_RESULT_SUBTYPE:16777216,SQLITE_ROLLBACK:1,SQLITE_ROW:100,SQLITE_SAVEPOINT:32,SQLITE_SCANSTAT_COMPLEX:1,SQLITE_SCANSTAT_EST:2,SQLITE_SCANSTAT_EXPLAIN:4,SQLITE_SCANSTAT_NAME:3,SQLITE_SCANSTAT_NCYCLE:7,SQLITE_SCANSTAT_NLOOP:0,SQLITE_SCANSTAT_NVISIT:1,SQLITE_SCANSTAT_PARENTID:6,SQLITE_SCANSTAT_SELECTID:5,SQLITE_SCHEMA:17,SQLITE_SELECT:21,SQLITE_SELFORDER1:33554432,SQLITE_SERIALIZE_NOCOPY:1,SQLITE_SETLK_BLOCK_ON_CONNECT:1,SQLITE_SET_LOCKPROXYFILE:3,SQLITE_SHM_EXCLUSIVE:8,SQLITE_SHM_LOCK:2,SQLITE_SHM_NLOCK:8,SQLITE_SHM_SHARED:4,SQLITE_SHM_UNLOCK:1,SQLITE_STATUS_MALLOC_COUNT:9,SQLITE_STATUS_MALLOC_SIZE:5,SQLITE_STATUS_MEMORY_USED:0,SQLITE_STATUS_PAGECACHE_OVERFLOW:2,SQLITE_STATUS_PAGECACHE_SIZE:7,SQLITE_STATUS_PAGECACHE_USED:1,SQLITE_STATUS_PARSER_STACK:6,SQLITE_STATUS_SCRATCH_OVERFLOW:4,SQLITE_STATUS_SCRATCH_SIZE:8,SQLITE_STATUS_SCRATCH_USED:3,SQLITE_STMTSTATUS_AUTOINDEX:3,SQLITE_STMTSTATUS_FILTER_HIT:8,SQLITE_STMTSTATUS_FILTER_MISS:7,SQLITE_STMTSTATUS_FULLSCAN_STEP:1,SQLITE_STMTSTATUS_MEMUSED:99,SQLITE_STMTSTATUS_REPREPARE:5,SQLITE_STMTSTATUS_RUN:6,SQLITE_STMTSTATUS_SORT:2,SQLITE_STMTSTATUS_VM_STEP:4,SQLITE_SUBTYPE:1048576,SQLITE_SYNC_DATAONLY:16,SQLITE_SYNC_FULL:3,SQLITE_SYNC_NORMAL:2,SQLITE_TESTCTRL_ALWAYS:13,SQLITE_TESTCTRL_ASSERT:12,SQLITE_TESTCTRL_ATOF:34,SQLITE_TESTCTRL_BENIGN_MALLOC_HOOKS:10,SQLITE_TESTCTRL_BITVEC_TEST:8,SQLITE_TESTCTRL_BYTEORDER:22,SQLITE_TESTCTRL_EXPLAIN_STMT:19,SQLITE_TESTCTRL_EXTRA_SCHEMA_CHECKS:29,SQLITE_TESTCTRL_FAULT_INSTALL:9,SQLITE_TESTCTRL_FIRST:5,SQLITE_TESTCTRL_FK_NO_ACTION:7,SQLITE_TESTCTRL_GETOPT:16,SQLITE_TESTCTRL_IMPOSTER:25,SQLITE_TESTCTRL_INTERNAL_FUNCTIONS:17,SQLITE_TESTCTRL_ISINIT:23,SQLITE_TESTCTRL_ISKEYWORD:16,SQLITE_TESTCTRL_JSON_SELFCHECK:14,SQLITE_TESTCTRL_LAST:34,SQLITE_TESTCTRL_LOCALTIME_FAULT:18,SQLITE_TESTCTRL_LOGEST:33,SQLITE_TESTCTRL_NEVER_CORRUPT:20,SQLITE_TESTCTRL_ONCE_RESET_THRESHOLD:19,SQLITE_TESTCTRL_OPTIMIZATIONS:15,SQLITE_TESTCTRL_PARSER_COVERAGE:26,SQLITE_TESTCTRL_PENDING_BYTE:11,SQLITE_TESTCTRL_PRNG_RESET:7,SQLITE_TESTCTRL_PRNG_RESTORE:6,SQLITE_TESTCTRL_PRNG_SAVE:5,SQLITE_TESTCTRL_PRNG_SEED:28,SQLITE_TESTCTRL_RESERVE:14,SQLITE_TESTCTRL_RESULT_INTREAL:27,SQLITE_TESTCTRL_SCRATCHMALLOC:17,SQLITE_TESTCTRL_SEEK_COUNT:30,SQLITE_TESTCTRL_SORTER_MMAP:24,SQLITE_TESTCTRL_TRACEFLAGS:31,SQLITE_TESTCTRL_TUNE:32,SQLITE_TESTCTRL_USELONGDOUBLE:34,SQLITE_TESTCTRL_VDBE_COVERAGE:21,SQLITE_TEXT:3,SQLITE_TOOBIG:18,SQLITE_TRACE_CLOSE:8,SQLITE_TRACE_PROFILE:2,SQLITE_TRACE_ROW:4,SQLITE_TRACE_STMT:1,SQLITE_TRANSACTION:22,SQLITE_TXN_NONE:0,SQLITE_TXN_READ:1,SQLITE_TXN_WRITE:2,SQLITE_UPDATE:23,SQLITE_UTF16:4,SQLITE_UTF16BE:3,SQLITE_UTF16LE:2,SQLITE_UTF16_ALIGNED:8,SQLITE_UTF8:1,SQLITE_UTF8_ZT:16,SQLITE_VERSION_NUMBER:3054001,SQLITE_VTAB_CONSTRAINT_SUPPORT:1,SQLITE_VTAB_DIRECTONLY:3,SQLITE_VTAB_INNOCUOUS:2,SQLITE_VTAB_USES_ALL_SCHEMAS:4,SQLITE_WARNING:28,SQLITE_WARNING_AUTOINDEX:284,SQLITE_WIN32_DATA_DIRECTORY_TYPE:1,SQLITE_WIN32_TEMP_DIRECTORY_TYPE:2,SQLITE_XFER:1},u=`SQLITE_ABORT SQLITE_ABORT_ROLLBACK SQLITE_AUTH SQLITE_AUTH_USER SQLITE_BUSY SQLITE_BUSY_RECOVERY SQLITE_BUSY_SNAPSHOT SQLITE_BUSY_TIMEOUT SQLITE_CANTOPEN SQLITE_CANTOPEN_CONVPATH SQLITE_CANTOPEN_DIRTYWAL SQLITE_CANTOPEN_FULLPATH SQLITE_CANTOPEN_ISDIR SQLITE_CANTOPEN_NOTEMPDIR SQLITE_CANTOPEN_SYMLINK SQLITE_CONSTRAINT SQLITE_CONSTRAINT_CHECK SQLITE_CONSTRAINT_COMMITHOOK SQLITE_CONSTRAINT_DATATYPE SQLITE_CONSTRAINT_FOREIGNKEY SQLITE_CONSTRAINT_FUNCTION SQLITE_CONSTRAINT_NOTNULL SQLITE_CONSTRAINT_PINNED SQLITE_CONSTRAINT_PRIMARYKEY SQLITE_CONSTRAINT_ROWID SQLITE_CONSTRAINT_TRIGGER SQLITE_CONSTRAINT_UNIQUE SQLITE_CONSTRAINT_VTAB SQLITE_CORRUPT SQLITE_CORRUPT_INDEX SQLITE_CORRUPT_SEQUENCE SQLITE_CORRUPT_VTAB SQLITE_DONE SQLITE_EMPTY SQLITE_ERROR SQLITE_ERROR_KEY SQLITE_ERROR_MISSING_COLLSEQ SQLITE_ERROR_RESERVESIZE SQLITE_ERROR_RETRY SQLITE_ERROR_SNAPSHOT SQLITE_ERROR_UNABLE SQLITE_FORMAT SQLITE_FULL SQLITE_INTERNAL SQLITE_INTERRUPT SQLITE_IOERR SQLITE_IOERR_ACCESS SQLITE_IOERR_AUTH SQLITE_IOERR_BADKEY SQLITE_IOERR_BEGIN_ATOMIC SQLITE_IOERR_BLOCKED SQLITE_IOERR_CHECKRESERVEDLOCK SQLITE_IOERR_CLOSE SQLITE_IOERR_CODEC SQLITE_IOERR_COMMIT_ATOMIC SQLITE_IOERR_CONVPATH SQLITE_IOERR_CORRUPTFS SQLITE_IOERR_DATA SQLITE_IOERR_DELETE SQLITE_IOERR_DELETE_NOENT SQLITE_IOERR_DIR_CLOSE SQLITE_IOERR_DIR_FSYNC SQLITE_IOERR_FSTAT SQLITE_IOERR_FSYNC SQLITE_IOERR_GETTEMPPATH SQLITE_IOERR_IN_PAGE SQLITE_IOERR_LOCK SQLITE_IOERR_MMAP SQLITE_IOERR_NOMEM SQLITE_IOERR_RDLOCK SQLITE_IOERR_READ SQLITE_IOERR_ROLLBACK_ATOMIC SQLITE_IOERR_SEEK SQLITE_IOERR_SHMLOCK SQLITE_IOERR_SHMMAP SQLITE_IOERR_SHMOPEN SQLITE_IOERR_SHMSIZE SQLITE_IOERR_SHORT_READ SQLITE_IOERR_TRUNCATE SQLITE_IOERR_UNLOCK SQLITE_IOERR_VNODE SQLITE_IOERR_WRITE SQLITE_LOCKED SQLITE_LOCKED_SHAREDCACHE SQLITE_LOCKED_VTAB SQLITE_MISMATCH SQLITE_MISUSE SQLITE_NOLFS SQLITE_NOMEM SQLITE_NOTADB SQLITE_NOTFOUND SQLITE_NOTICE SQLITE_NOTICE_RBU SQLITE_NOTICE_RECOVER_ROLLBACK SQLITE_NOTICE_RECOVER_WAL SQLITE_PERM SQLITE_PROTOCOL SQLITE_RANGE SQLITE_READONLY SQLITE_READONLY_CANTINIT SQLITE_READONLY_CANTLOCK SQLITE_READONLY_DBMOVED SQLITE_READONLY_DIRECTORY SQLITE_READONLY_RECOVERY SQLITE_READONLY_ROLLBACK SQLITE_ROW SQLITE_SCHEMA SQLITE_TOOBIG SQLITE_WARNING SQLITE_WARNING_AUTOINDEX`.split(` `);o.onRuntimeInitialized=function(){function e(e,t){Se(e,t instanceof Error?t.message:String(t),-1)}function t(e,t){switch(typeof t){case`boolean`:xe(e,+!!t);break;case`number`:_e(e,t);break;case`string`:ye(e,t,se(t),-1);break;case`object`:if(t===null)ve(e);else if(t.length!=null){var n=jt(t.length);D.set(t,n),be(e,n,t.length,-1),Q(n)}else Se(e,`Wrong API use : tried to return a value of an unknown type (`+t+`).`,-1);break;default:ve(e)}}function n(e,t){for(var n=[],r=0;r<e;r+=1){var i=St(t+4*r,`i32`),a=fe(i);if(a===1||a===2)i=ge(i);else if(a===3)a=pe(i),i=me(i),i=P(i,a,!0);else if(a===4){a=i,i=pe(a),a=he(a);for(var o=new Uint8Array(i),s=0;s<i;s+=1)o[s]=D[a+s];i=o}else i=null;n.push(i)}return n}function r(e,t){this.Xa=e,this.db=t,this.Va=1,this.Hb=[]}function i(e,t){if(this.db=t,this.xb=X(e),this.xb===null)throw Error(`Unable to allocate memory for the SQL string`);this.Cb=this.xb,this.ib=this.Nb=null}function a(e){this.filename=`dbfile_`+(0xffffffff*Math.random()>>>0),e!=null&&rt(this.filename,e),this.handleError(h(this.filename,f)),this.db=St(f,`i32`),d&&Ce(this.db),this.Eb={},this.eb=new Map}function s(e,t){return e.replace(/[A-Z]/g,function(e){return e.toLowerCase()})+`:`+t}function c(e){e.forEach(Tt)}var d=o.useOldExtensionFunctions!==!1,f=Pt(4),p=o.cwrap,m={};u.forEach(function(e){m[l[e]]=e});var h=p(`sqlite3_open`,`number`,[`string`,`number`]),g=p(`sqlite3_close_v2`,`number`,[`number`]),_=p(`sqlite3_backup_init`,`number`,[`number`,`string`,`number`,`string`]),v=p(`sqlite3_backup_step`,`number`,[`number`,`number`]),y=p(`sqlite3_backup_finish`,`number`,[`number`]),b=p(`sqlite3_exec`,`number`,[`number`,`number`,`number`,`number`,`number`]),x=p(`sqlite3_changes`,`number`,[`number`]),ee=p(`sqlite3_sql`,`string`,[`number`]),te=p(`sqlite3_normalized_sql`,`string`,[`number`]),S=p(`sqlite3_prepare_v2`,`number`,[`number`,`number`,`number`,`number`,`number`]),C=p(`sqlite3_bind_text`,`number`,[`number`,`number`,`number`,`number`,`number`]),w=p(`sqlite3_bind_blob`,`number`,[`number`,`number`,`number`,`number`,`number`]),T=p(`sqlite3_bind_double`,`number`,[`number`,`number`,`number`]),ne=p(`sqlite3_bind_int`,`number`,[`number`,`number`,`number`]),E=p(`sqlite3_bind_int64`,`number`,[`number`,`number`,`number`]),O=typeof p(`sqlite3_memory_used`,`number`,[])()==`bigint`,k=p(`sqlite3_bind_parameter_index`,`number`,[`number`,`string`]),A=p(`sqlite3_step`,`number`,[`number`]),j=p(`sqlite3_errmsg`,`string`,[`number`]),M=p(`sqlite3_extended_errcode`,`number`,[`number`]),N=p(`sqlite3_column_count`,`number`,[`number`]),F=p(`sqlite3_data_count`,`number`,[`number`]),re=p(`sqlite3_column_double`,`number`,[`number`,`number`]),ie=p(`sqlite3_column_text`,`number`,[`number`,`number`]),ae=p(`sqlite3_column_blob`,`number`,[`number`,`number`]),oe=p(`sqlite3_column_bytes`,`number`,[`number`,`number`]),I=p(`sqlite3_column_type`,`number`,[`number`,`number`]),ce=p(`sqlite3_column_name`,`string`,[`number`,`number`]),le=p(`sqlite3_reset`,`number`,[`number`]),L=p(`sqlite3_clear_bindings`,`number`,[`number`]),ue=p(`sqlite3_finalize`,`number`,[`number`]),de=p(`sqlite3_create_function_v2`,`number`,`number string number number number number number number number`.split(` `)),fe=p(`sqlite3_value_type`,`number`,[`number`]),pe=p(`sqlite3_value_bytes`,`number`,[`number`]),me=p(`sqlite3_value_text`,`number`,[`number`]),he=p(`sqlite3_value_blob`,`number`,[`number`]),ge=p(`sqlite3_value_double`,`number`,[`number`]),_e=p(`sqlite3_result_double`,``,[`number`,`number`]),ve=p(`sqlite3_result_null`,``,[`number`]),ye=p(`sqlite3_result_text`,``,[`number`,`string`,`number`,`number`]),be=p(`sqlite3_result_blob`,``,[`number`,`number`,`number`,`number`]),xe=p(`sqlite3_result_int`,``,[`number`,`number`]),Se=p(`sqlite3_result_error`,``,[`number`,`string`,`number`]),R=p(`sqlite3_aggregate_context`,`number`,[`number`,`number`]),Ce=p(`RegisterExtensionFunctions`,`number`,[`number`]),z=p(`sqlite3_update_hook`,`number`,[`number`,`number`,`number`]);r.prototype.bind=function(e){if(!this.Xa)throw`Statement closed`;return this.reset(),Array.isArray(e)?this.ec(e):typeof e==`object`&&e?this.fc(e):!0},r.prototype.step=function(){if(!this.Xa)throw`Statement closed`;this.Va=1;var e=A(this.Xa);switch(e){case 100:return!0;case 101:return!1;default:throw this.db.handleError(e)}},r.prototype.Wb=function(e){return e??(e=this.Va,this.Va+=1),re(this.Xa,e)},r.prototype.tc=function(e){if(e??(e=this.Va,this.Va+=1),typeof BigInt!=`function`)throw Error(`BigInt is not supported`);return BigInt(this.Xb(e))},r.prototype.Xb=function(e){e??(e=this.Va,this.Va+=1);var t=ie(this.Xa,e);return e=oe(this.Xa,e),P(t,e,!0)},r.prototype.getBlob=function(e){e??(e=this.Va,this.Va+=1);var t=oe(this.Xa,e);e=ae(this.Xa,e);for(var n=new Uint8Array(t),r=0;r<t;r+=1)n[r]=D[e+r];return n},r.prototype.get=function(e,t){t||={},e!=null&&this.bind(e)&&this.step(),e=[];for(var n=F(this.Xa),r=0;r<n;r+=1)switch(I(this.Xa,r)){case 1:var i=t.useBigInt?this.tc(r):this.Wb(r);e.push(i);break;case 2:e.push(this.Wb(r));break;case 3:e.push(this.Xb(r));break;case 4:e.push(this.getBlob(r));break;default:e.push(null)}return e},r.prototype.Lb=function(){for(var e=[],t=N(this.Xa),n=0;n<t;n+=1)e.push(ce(this.Xa,n));return e},r.prototype.Vb=function(e,t){var n=this.get(e,t);return e=this.Lb(),Object.fromEntries(e.map(function(e,t){return[e,n[t]]}))},r.prototype.xc=function(){return ee(this.Xa)},r.prototype.uc=function(){return te(this.Xa)},r.prototype.run=function(e){return e!=null&&this.bind(e),this.step(),this.reset()},r.prototype.jc=function(e,t){t??(t=this.Va,this.Va+=1);var n=X(e);this.Hb.push(n),this.db.handleError(C(this.Xa,t,n,se(e),0))},r.prototype.dc=function(e,t){t??(t=this.Va,this.Va+=1);var n=jt(e.length);D.set(e,n),this.Hb.push(n),this.db.handleError(w(this.Xa,t,n,e.length,0))},r.prototype.Rb=function(e,t){t??(t=this.Va,this.Va+=1),this.db.handleError((e===(e|0)?ne:T)(this.Xa,t,e))},r.prototype.cc=function(e,t){if(t??(t=this.Va,this.Va+=1),BigInt.asIntN(64,e)!==e)throw RangeError(`BigInt value is out of range for a 64-bit integer: `+e);e=O?E(this.Xa,t,e):E(this.Xa,t,Number(BigInt.asIntN(32,e)),Number(e>>BigInt(32))),this.db.handleError(e)},r.prototype.hc=function(e){e??(e=this.Va,this.Va+=1),w(this.Xa,e,0,0,0)},r.prototype.Sb=function(e,t){switch(t??(t=this.Va,this.Va+=1),typeof e){case`string`:this.jc(e,t);return;case`number`:this.Rb(e,t);return;case`bigint`:this.cc(e,t);return;case`boolean`:this.Rb(e+0,t);return;case`object`:if(e===null){this.hc(t);return}if(e.length!=null){this.dc(e,t);return}}throw`Wrong API use : tried to bind a value of an unknown type (`+e+`).`},r.prototype.fc=function(e){var t=this;return Object.keys(e).forEach(function(n){var r=k(t.Xa,n);r!==0&&t.Sb(e[n],r)}),!0},r.prototype.ec=function(e){for(var t=0;t<e.length;t+=1)this.Sb(e[t],t+1);return!0},r.prototype.reset=function(){return this.Kb(),L(this.Xa)===0&&le(this.Xa)===0},r.prototype.Kb=function(){for(var e;(e=this.Hb.pop())!==void 0;)Q(e)},r.prototype.mb=function(){this.Kb();var e=ue(this.Xa)===0;return delete this.db.Eb[this.Xa],this.Xa=0,e},i.prototype.next=function(){if(this.xb===null)return{done:!0};if(this.ib!==null&&(this.ib.mb(),this.ib=null),!this.db.db)throw this.yb(),Error(`Database closed`);var e=Ft(),t=Pt(4);xt(f),xt(t);try{this.db.handleError(S(this.db.db,this.Cb,-1,f,t)),this.Cb=St(t,`i32`);var n=St(f,`i32`);return n===0?(this.yb(),{done:!0}):(this.ib=new r(n,this.db),this.db.Eb[n]=this.ib,{value:this.ib,done:!1})}catch(e){throw this.Nb=P(this.Cb),this.yb(),e}finally{$(e)}},i.prototype.yb=function(){Q(this.xb),this.xb=null},i.prototype.return=function(){return this.ib!==null&&(this.ib.mb(),this.ib=null),this.yb(),{done:!0}},i.prototype.vc=function(){return this.Nb===null?P(this.Cb):this.Nb},typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`&&(i.prototype[Symbol.iterator]=function(){return this}),a.prototype.run=function(e,t){if(!this.db)throw`Database closed`;if(t){e=this.Ob(e,t);try{e.step()}finally{e.mb()}}else{e=X(e);try{this.handleError(b(this.db,e,0,0,f))}finally{Q(e)}}return this},a.prototype.exec=function(e,t,n){if(!this.db)throw`Database closed`;var i=Ft(),a=null,o=null,s=null;try{s=o=X(e);var c=Pt(4);for(e=[];St(s,`i8`)!==0;){xt(f),xt(c),this.handleError(S(this.db,s,-1,f,c));var l=St(f,`i32`);if(s=St(c,`i32`),l!==0){var u=null;for(a=new r(l,this),t!=null&&a.bind(t);a.step();)u===null&&(u={columns:a.Lb(),values:[]},e.push(u)),u.values.push(a.get(null,n));a.mb()}}return e}catch(e){throw a&&a.mb(),e}finally{o&&Q(o),$(i)}},a.prototype.qc=function(e,t,n,r,i){typeof t==`function`&&(r=n,n=t,t=void 0),e=this.Ob(e,t);try{for(;e.step();)n(e.Vb(null,i))}finally{e.mb()}if(typeof r==`function`)return r()},a.prototype.Ob=function(e,t){e=X(e);try{xt(f),this.handleError(S(this.db,e,-1,f,0))}finally{Q(e)}if(e=St(f,`i32`),e===0)throw`Nothing to prepare`;var n=new r(e,this);return t!=null&&n.bind(t),this.Eb[e]=n},a.prototype.Ac=function(e){return new i(e,this)},a.prototype.sc=function(){if(!this.db)throw Error(`Database closed`);var e=this.filename+`_export`;rt(e,[]);var t=0,n=0;try{var r=V(e).node,i=null,a=r.Ta.write;r.Ta=Object.create(r.Ta),r.Ta.write=function(e,t,n,o,s){return i===null?a(e,t,n,o,s):(r.Ya.set(t.subarray(n,n+o),s),r.Za=Math.max(r.Za,s+o),o)};var o=h(e,f);if(t=St(f,`i32`),o!==0||(n=_(t,`main`,this.db,`main`),n===0))throw Error(j(t));if(o=v(n,0),o===0){var s=this.exec(`PRAGMA main.page_count; PRAGMA main.page_size`);i=new Uint8Array(s[0].values[0][0]*s[1].values[0][0]),r.Ya=i,o=v(n,-1)}if(o===5||o===6)throw Error(`Unable to export: SQLite is busy or locked. Finish active write transactions before exporting.`);if(o!==101||(o=y(n),n=0,o!==0)||(o=g(t),o!==0))throw Error(j(t));return t=0,i=new Uint8Array(r.Ya.buffer,r.Ya.byteOffset,r.Za),i.length>0&&(i[18]=1,i[19]=1),i}finally{n!==0&&y(n),t!==0&&g(t),Ke(`/`+e)}},a.prototype.close=function(){this.db!==null&&(Object.values(this.Eb).forEach(function(e){e.mb()}),this.eb.forEach(c),this.eb.clear(),this.ob&&=(Tt(this.ob),void 0),this.handleError(g(this.db)),Ke(`/`+this.filename),this.db=null)},a.prototype.handleError=function(e){if(e===0)return null;var t=j(this.db),n=M(this.db);throw(n&255)!=(e&255)&&(n=e),e=Error(t),e.code=m[n],e.errcode=n,e},a.prototype.wc=function(){return x(this.db)},a.prototype.nc=function(r,i){var a=s(r,i.length);this.eb.has(a)&&(c(this.eb.get(a)),this.eb.delete(a));var o=kt(function(r,a,o){a=n(a,o);try{var s=i.apply(null,a)}catch(t){e(r,t);return}t(r,s)},`viii`);return this.eb.set(a,[o]),this.handleError(de(this.db,r,i.length,1,0,o,0,0,0)),this},a.prototype.mc=function(r,i){function a(e){return d.has(e)||d.set(e,o()),d.get(e)}var o=i.init||function(){return null},l=i.finalize||function(e){return e},u=i.step;if(!u)throw`An aggregate function must have a step function in `+r;var d=new Map;i=s(r,u.length-1),this.eb.has(i)&&(c(this.eb.get(i)),this.eb.delete(i));var f=kt(function(t,r,i){var o=R(t,1),s=a(o);r=n(r,i),s=[s].concat(r);try{d.set(o,u.apply(null,s))}catch(n){d.delete(o),e(t,n)}},`viii`),p=kt(function(n){var r=R(n,1);try{var i=l(a(r))}catch(t){d.delete(r),e(n,t);return}t(n,i),d.delete(r)},`vi`);return this.eb.set(i,[f,p]),this.handleError(de(this.db,r,u.length-1,1,0,0,f,p,0)),this},a.prototype.Hc=function(e){return this.ob&&=(z(this.db,0,0),Tt(this.ob),void 0),e&&(this.ob=kt(function(t,n,r,i,a){switch(n){case 18:t=`insert`;break;case 23:t=`update`;break;case 9:t=`delete`;break;default:throw`unknown operationCode in updateHook callback: `+n}if(r=P(r),i=P(i),a>2**53-1)throw`rowId too big to fit inside a Number`;e(t,r,i,Number(a))},`viiiij`),z(this.db,this.ob,0)),this},r.prototype.bind=r.prototype.bind,r.prototype.step=r.prototype.step,r.prototype.get=r.prototype.get,r.prototype.getColumnNames=r.prototype.Lb,r.prototype.getAsObject=r.prototype.Vb,r.prototype.getSQL=r.prototype.xc,r.prototype.getNormalizedSQL=r.prototype.uc,r.prototype.run=r.prototype.run,r.prototype.reset=r.prototype.reset,r.prototype.freemem=r.prototype.Kb,r.prototype.free=r.prototype.mb,i.prototype.next=i.prototype.next,i.prototype.getRemainingSQL=i.prototype.vc,a.prototype.run=a.prototype.run,a.prototype.exec=a.prototype.exec,a.prototype.each=a.prototype.qc,a.prototype.prepare=a.prototype.Ob,a.prototype.iterateStatements=a.prototype.Ac,a.prototype.export=a.prototype.sc,a.prototype.close=a.prototype.close,a.prototype.handleError=a.prototype.handleError,a.prototype.getRowsModified=a.prototype.wc,a.prototype.create_function=a.prototype.nc,a.prototype.create_aggregate=a.prototype.mc,a.prototype.updateHook=a.prototype.Hc,o.Database=a,o.constants=Object.freeze(l)};var d=`./this.program`,f=globalThis.document?.currentScript?.src;c&&(f=self.location.href);var p=``,m,h;if(s||c){try{p=new URL(`.`,f).href}catch{}c&&(h=e=>{var t=new XMLHttpRequest;return t.open(`GET`,e,!1),t.responseType=`arraybuffer`,t.send(null),new Uint8Array(t.response)}),m=async e=>{if(e=await fetch(e,{credentials:`same-origin`}),e.ok)return e.arrayBuffer();throw Error(e.status+` : `+e.url)}}var g=console.log.bind(console),_=console.error.bind(console),v,y=!1,b;function x(){if(!D?.buffer?.resizable){var e=It.buffer;D=new Int8Array(e),ct=new Int16Array(e),j=new Uint8Array(e),q=new Int32Array(e),Y=new Uint32Array(e),yt=new Float32Array(e),bt=new Float64Array(e),J=new BigInt64Array(e)}}function ee(){var e=o.preRun;for(e&&(typeof e==`function`&&(e=[e]),k.push(...e)),e=k;e.length>0;)e.shift()(o)}function te(){var e=o.postRun;for(e&&(typeof e==`function`&&(e=[e]),O.push(...e)),e=O;e.length>0;)e.shift()(o)}function S(e){throw o.onAbort?.(e),e=`Aborted(${e})`,_(e),y=!0,new WebAssembly.RuntimeError(e+`. Build with -sASSERTIONS for more info.`)}var C;async function w(e){if(!v)try{return await m(e)}catch{}if(e==C&&v)e=new Uint8Array(v);else if(h)e=h(e);else throw`both async and sync fetching of the wasm failed`;return e}async function T(e,t){try{var n=await w(e);return await WebAssembly.instantiate(n,t)}catch(e){_(`failed to asynchronously prepare wasm: ${e}`),S(e)}}async function ne(e){var t=C;if(!v)try{var n=fetch(t,{credentials:`same-origin`});return await WebAssembly.instantiateStreaming(n,e)}catch(e){_(`wasm streaming compile failed: ${e}`),_(`falling back to ArrayBuffer instantiation`)}return T(t,e)}class E{name=`ExitStatus`;constructor(e){this.message=`Program terminated with exit(${e})`,this.status=e}}var D,O=[],k=[],A=!0,j,M=new TextDecoder,N=(e,t,n,r)=>{if(n=t+n,r)return n;for(;e[t]&&!(t>=n);)++t;return t},P=(e,t,n)=>e?M.decode(j.subarray(e,N(j,e,t,n))):``,F=(e,t)=>{for(var n=0,r=e.length-1;r>=0;r--){var i=e[r];i===`.`?e.splice(r,1):i===`..`?(e.splice(r,1),n++):n&&(e.splice(r,1),n--)}if(t)for(;n;n--)e.unshift(`..`);return e},re=e=>{var t=e.charAt(0)===`/`,n=e.slice(-1)===`/`;return(e=F(e.split(`/`).filter(e=>!!e),!t).join(`/`))||t||(e=`.`),e&&n&&(e+=`/`),(t?`/`:``)+e},ie=e=>{var t=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(e).slice(1);return e=t[0],t=t[1],!e&&!t?`.`:(t&&=t.slice(0,-1),e+t)},ae=e=>e&&e.match(/([^\/]+|\/)\/*$/)[1],oe=(...e)=>{for(var t=``,n=!1,r=e.length-1;r>=-1&&!n;r--){if(n=r>=0?e[r]:`/`,typeof n!=`string`)throw TypeError(`Arguments to path.resolve must be strings`);if(!n)return``;t=n+`/`+t,n=n.charAt(0)===`/`}return t=F(t.split(`/`).filter(e=>!!e),!n).join(`/`),(n?`/`:``)+t||`.`},se=e=>{for(var t=0,n=0;n<e.length;++n){var r=e.codePointAt(n);r<=127?t++:r<=2047?t+=2:r<=65535?t+=3:(t+=4,n++)}return t},I=(e,t,n,r)=>{if(!(r>0))return 0;var i=n;r=n+r-1;for(var a=0;a<e.length;++a){var o=e.codePointAt(a);if(o<=127){if(n>=r)break;t[n++]=o}else if(o<=2047){if(n+1>=r)break;t[n++]=192|o>>6,t[n++]=128|o&63}else if(o<=65535){if(n+2>=r)break;t[n++]=224|o>>12,t[n++]=128|o>>6&63,t[n++]=128|o&63}else{if(n+3>=r)break;t[n++]=240|o>>18,t[n++]=128|o>>12&63,t[n++]=128|o>>6&63,t[n++]=128|o&63,a++}}return t[n]=0,n-i},ce=e=>{var t=Array(se(e)+1);return e=I(e,t,0,t.length),t.length=e,t},le=(e,t)=>{var n=0;return e&&(n|=365),t&&(n|=146),n},L={gb:null,kb(){return L.createNode(null,`/`,16895,0)},createNode(e,t,n,r){if((n&61440)==24576||(n&61440)==4096)throw new B(63);return L.gb||={dir:{node:{cb:L.Ua.cb,hb:L.Ua.hb,ub:L.Ua.ub,zb:L.Ua.zb,ac:L.Ua.ac,Gb:L.Ua.Gb,Db:L.Ua.Db,Qb:L.Ua.Qb,Fb:L.Ua.Fb},stream:{fb:L.Ta.fb}},file:{node:{cb:L.Ua.cb,hb:L.Ua.hb},stream:{fb:L.Ta.fb,read:L.Ta.read,write:L.Ta.write,Ab:L.Ta.Ab,Bb:L.Ta.Bb}},link:{node:{cb:L.Ua.cb,hb:L.Ua.hb,nb:L.Ua.nb},stream:{}},Tb:{node:{cb:L.Ua.cb,hb:L.Ua.hb},stream:W}},n=je(e,t,n,r),H(n.mode)?(n.Ua=L.gb.dir.node,n.Ta=L.gb.dir.stream,n.Ya={}):(n.mode&61440)==32768?(n.Ua=L.gb.file.node,n.Ta=L.gb.file.stream,n.Za=0,n.Ya=L.rc??=new Uint8Array):(n.mode&61440)==40960?(n.Ua=L.gb.link.node,n.Ta=L.gb.link.stream):(n.mode&61440)==8192&&(n.Ua=L.gb.Tb.node,n.Ta=L.gb.Tb.stream),n.jb=n.ab=n.$a=Date.now(),e&&(e.Ya[t]=n,e.jb=e.ab=e.$a=n.jb),n},Ua:{cb(e){var t={};return t.oc=(e.mode&61440)==8192?e.id:1,t.zc=e.id,t.mode=e.mode,t.Cc=1,t.uid=0,t.yc=0,t.wb=e.wb,t.size=H(e.mode)?4096:(e.mode&61440)==32768?e.Za:(e.mode&61440)==40960?e.link.length:0,t.jb=new Date(e.jb),t.ab=new Date(e.ab),t.$a=new Date(e.$a),t.kc=4096,t.lc=Math.ceil(t.size/t.kc),t},hb(e,t){for(var n of[`mode`,`atime`,`mtime`,`ctime`])t[n]!=null&&(e[n]=t[n]);t.size!==void 0&&(t=t.size,e.Za!=t&&(n=e.Ya,e.Ya=new Uint8Array(t),e.Ya.set(n.subarray(0,Math.min(t,e.Za))),e.Za=t))},ub(){throw L.Ib||(L.Ib=new B(44),L.Ib.stack=`<generic error, no stack>`),L.Ib},zb(e,t,n,r){return L.createNode(e,t,n,r)},ac(e,t,n){try{var r=Ae(t,n)}catch{}if(r&&H(e.mode))for(var i in r.Ya)throw new B(55);delete e.parent.Ya[e.name],t.Ya[n]=e,e.name=n,t.$a=t.ab=e.parent.$a=e.parent.ab=Date.now()},Gb(e,t){delete e.Ya[t],e.$a=e.ab=Date.now()},Db(e,t){var n=Ae(e,t),r;for(r in n.Ya)throw new B(55);delete e.Ya[t],e.$a=e.ab=Date.now()},Qb(e){return[`.`,`..`,...Object.keys(e.Ya)]},Fb(e,t,n){return e=L.createNode(e,t,41471,0),e.link=n,e},nb(e){if((e.mode&61440)!=40960)throw new B(28);return e.link}},Ta:{read(e,t,n,r,i){return i>=e.node.Za?0:(r=Math.min(e.node.Za-i,r),t.set(e.node.Ya.subarray(i,i+r),n),r)},write(e,t,n,r,i,a){if(t.buffer===D.buffer&&(a=!1),!r)return 0;if(e=e.node,e.ab=e.$a=Date.now(),a)e.Ya=t.subarray(n,n+r),e.Za=r;else if(e.Za||i){a=i+r;var o=e.Ya.length;o>=a||(a=Math.max(a,o*(o<1048576?2:1.125)>>>0),o&&(a=Math.max(a,256)),o=e.Ya.subarray(0,e.Za),e.Ya=new Uint8Array(a),e.Ya.set(o)),e.Ya.set(t.subarray(n,n+r),i),e.Za=Math.max(e.Za,i+r)}else e.Ya=t.slice(n,n+r),e.Za=r;return r},fb(e,t,n){if(n===1?t+=e.position:n===2&&(e.node.mode&61440)==32768&&(t+=e.node.Za),t<0)throw new B(28);return t},Ab(e,t,n,r,i){if((e.node.mode&61440)!=32768)throw new B(43);if(e=e.node.Ya,i&2||e.buffer!==D.buffer){i=!0,r=Math.ceil(t/65536)*65536;var a=Mt(65536,r);if(a&&j.fill(0,a,a+r),r=a,!r)throw new B(48);e&&((n>0||n+t<e.length)&&(e=e.subarray?e.subarray(n,n+t):e.slice(n,n+t)),D.set(e,r))}else i=!1,r=e.byteOffset;return{Fc:r,bc:i}},Bb(e,t,n,r){return L.Ta.write(e,t,0,r,n,!1),0}}},ue=[],de=e=>{var t=N(e,0);return M.decode(e.buffer?e.subarray(0,t):new Uint8Array(e.slice(0,t)))},fe=[];function pe(e,t){fe[e]={input:[],output:[],sb:t},ze(e,me)}var me={open(e){var t=fe[e.node.wb];if(!t)throw new B(43);e.bb=t,e.seekable=!1},close(e){e.bb.sb.tb(e.bb)},tb(e){e.bb.sb.tb(e.bb)},read(e,t,n,r){if(!e.bb||!e.bb.sb.Yb)throw new B(60);for(var i=0,a=0;a<r;a++){try{var o=e.bb.sb.Yb(e.bb)}catch{throw new B(29)}if(o===void 0&&!i)throw new B(6);if(o==null||(i++,t[n+a]=o,o===10))break}return i&&(e.node.jb=Date.now()),i},write(e,t,n,r){if(!e.bb||!e.bb.sb.Pb)throw new B(60);try{for(var i=0;i<r;i++)e.bb.sb.Pb(e.bb,t[n+i])}catch{throw new B(29)}return r&&(e.node.ab=e.node.$a=Date.now()),i}},he={Yb(){e:{if(!ue.length){var e=null;if(globalThis.window?.prompt&&(e=window.prompt(`Input: `),e!==null&&(e+=`
`)),!e){e=null;break e}ue=ce(e)}e=ue.shift()}return e},Pb(e,t){t===null||t===10?(g(de(e.output)),e.output=[]):t!=0&&e.output.push(t)},tb(e){e.output?.length>0&&(g(de(e.output)),e.output=[])},Oc(){return{Kc:25856,Mc:5,Jc:191,Lc:35387,Ic:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},Pc(){return 0},Qc(){return[24,80]}},ge={Pb(e,t){t===null||t===10?(_(de(e.output)),e.output=[]):t!=0&&e.output.push(t)},tb(e){e.output?.length>0&&(_(de(e.output)),e.output=[])}},_e=()=>e=>(crypto.getRandomValues(e),0),ve=e=>(ve=_e())(e),ye=null,be={},xe=[],Se=1,R=[],Ce=!1,z=!0,we={},B=class{name=`ErrnoError`;constructor(e){this.Wa=e}},Te=class{shared={};node=null;get flags(){return this.shared.flags}set flags(e){this.shared.flags=e}get position(){return this.shared.position}set position(e){this.shared.position=e}},Ee=class{Ua={};Ta={};qb=null;constructor(e,t,n,r){e||=this,this.parent=e,this.kb=e.kb,this.id=Se++,this.name=t,this.mode=n,this.wb=r,this.jb=this.ab=this.$a=Date.now()}get read(){return(this.mode&365)==365}set read(e){e?this.mode|=365:this.mode&=-366}get write(){return(this.mode&146)==146}set write(e){e?this.mode|=146:this.mode&=-147}Ec(){}};function V(e,t={}){if(!e)throw new B(44);t.Jb??=!0,e.charAt(0)===`/`||(e=`//`+e);var n=0;e:for(;n<40;n++){e=e.split(`/`).filter(e=>!!e);for(var r=ye,i=`/`,a=0;a<e.length;a++){var o=a===e.length-1;if(o&&t.parent)break;if(e[a]!==`.`){if(e[a]===`..`){if(i=ie(i),r===r.parent){e=i+`/`+e.slice(a+1).join(`/`),n--;continue e}r=r.parent}else{i=re(i+`/`+e[a]);try{r=Ae(r,e[a])}catch(e){if(e?.Wa===44&&o&&t.Dc)return{path:i};throw e}if(!r.qb||o&&!t.Jb||(r=r.qb.root),(r.mode&61440)==40960&&(!o||t.pb)){if(!r.Ua.nb)throw new B(52);r=r.Ua.nb(r),r.charAt(0)===`/`||(r=ie(i)+`/`+r),e=r+`/`+e.slice(a+1).join(`/`);continue e}}}}return{path:i,node:r}}throw new B(32)}function De(e){for(var t;;){if(e===e.parent)return e=e.kb.$b,t?e[e.length-1]===`/`?e+t:`${e}/${t}`:e;t=t?`${e.name}/${t}`:e.name,e=e.parent}}function Oe(e,t){for(var n=0,r=0;r<t.length;r++)n=(n<<5)-n+t.charCodeAt(r)|0;return(e+n>>>0)%R.length}function ke(e){var t=Oe(e.parent.id,e.name);if(R[t]===e)R[t]=e.rb;else for(t=R[t];t;){if(t.rb===e){t.rb=e.rb;break}t=t.rb}}function Ae(e,t){var n=H(e.mode)?(n=Me(e,`x`))?n:e.Ua.ub?0:2:54;if(n)throw new B(n);for(n=R[Oe(e.id,t)];n;n=n.rb){var r=n.name;if(n.parent.id===e.id&&r===t)return n}return e.Ua.ub(e,t)}function je(e,t,n,r){return e=new Ee(e,t,n,r),t=Oe(e.parent.id,e.name),e.rb=R[t],R[t]=e}function H(e){return(e&61440)==16384}function Me(e,t){return z?0:t.includes(`r`)&&!(e.mode&292)||t.includes(`w`)&&!(e.mode&146)||t.includes(`x`)&&!(e.mode&73)?2:0}function Ne(e,t){if(!H(e.mode))return 54;try{return Ae(e,t),20}catch{}return Me(e,`wx`)}function Pe(e,t,n){try{var r=Ae(e,t)}catch(e){return e.Wa}if(e=Me(e,`wx`))return e;if(n){if(!H(r.mode))return 54;if(r===r.parent||De(r)===`/`)return 10}else if(H(r.mode))return 31;return 0}function Fe(e){if(!e)throw new B(63);return e}function U(e){if(e=xe[e],!e)throw new B(8);return e}function Ie(e,t=-1){if(e=Object.assign(new Te,e),t==-1)e:{for(t=0;t<=4096;t++)if(!xe[t])break e;throw new B(33)}return e.lb=t,xe[t]=e}function Le(e,t=-1){return e=Ie(e,t),e.Ta?.Nc?.(e),e}function Re(e,t,n){var r=e?.Ta.hb;e=r?e:t,r??=t.Ua.hb,Fe(r);try{r(e,n)}catch(e){throw e instanceof RangeError?new B(22):e}}var W={open(e){e.Ta=be[e.node.wb].Ta,e.Ta.open?.(e)},fb(){throw new B(70)}};function ze(e,t){be[e]={Ta:t}}function Be(e,t){var n=t===`/`;if(n&&ye)throw new B(10);if(!n&&t){var r=V(t,{Jb:!1});if(t=r.path,r=r.node,r.qb)throw new B(10);if(!H(r.mode))throw new B(54)}t={type:e,Rc:{},$b:t,Bc:[]},e=e.kb(t),e.kb=t,t.root=e,n?ye=e:r&&(r.qb=t,r.kb&&r.kb.Bc.push(t))}function Ve(e,t,n){var r=V(e,{parent:!0}).node;if(e=ae(e),!e)throw new B(28);if(e===`.`||e===`..`)throw new B(20);var i=Ne(r,e);if(i)throw new B(i);if(!r.Ua.zb)throw new B(63);return r.Ua.zb(r,e,t,n)}function He(e,t=438){return Ve(e,t&4095|32768,0)}function G(e,t=511){return Ve(e,t&1023|16384,0)}function Ue(e,t,n){n===void 0&&(n=t,t=438),Ve(e,t|8192,n)}function We(e,t){if(!oe(e))throw new B(44);var n=V(t,{parent:!0}).node;if(!n)throw new B(44);t=ae(t);var r=Ne(n,t);if(r)throw new B(r);if(!n.Ua.Fb)throw new B(63);n.Ua.Fb(n,t,e)}function Ge(e){var t=V(e,{parent:!0}).node;e=ae(e);var n=Ae(t,e),r=Pe(t,e,!0);if(r)throw new B(r);if(!t.Ua.Db)throw new B(63);if(n.qb)throw new B(10);t.Ua.Db(t,e),ke(n)}function Ke(e){var t=V(e,{parent:!0}).node;if(!t)throw new B(44);e=ae(e);var n=Ae(t,e),r=Pe(t,e,!1);if(r)throw new B(r);if(!t.Ua.Gb)throw new B(63);if(n.qb)throw new B(10);t.Ua.Gb(t,e),ke(n)}function qe(e,t=!1){return e=V(e,{pb:!t}).node,Fe(e.Ua.cb)(e)}function Je(e,t,n){Re(e,t,{mode:n&4095|t.mode&-4096,$a:Date.now(),Ub:!1})}function Ye(e,t){e=typeof e==`string`?V(e,{pb:!0}).node:e,Je(null,e,t)}function Xe(e,t,n){if(H(t.mode))throw new B(31);if((t.mode&61440)!=32768)throw new B(28);var r=Me(t,`w`);if(r)throw new B(r);Re(e,t,{size:n,timestamp:Date.now()})}function Ze(e,t,n,r=!1){e=V(e,{pb:!r}),Re(null,e.node,{jb:t,ab:n,Ub:r})}function Qe(e,t,n=438){if(e===``)throw new B(44);if(typeof t==`string`){var r={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090}[t];if(r===void 0)throw Error(`Unknown file open mode: ${t}`);t=r}if(n=t&64?n&4095|32768:0,typeof e==`object`)r=e;else{var i=e.endsWith(`/`);e=V(e,{pb:!(t&131072),Dc:!0}),r=e.node,e=e.path}var a=!1;if(t&64){if(r){if(t&128)throw new B(20)}else{if(i)throw new B(31);r=Ve(e,n|511,0),a=!0}}if(!r)throw new B(44);if((r.mode&61440)==8192&&(t&=-513),t&65536&&!H(r.mode))throw new B(54);if(!a&&(r?(r.mode&61440)==40960?i=32:(i=[`r`,`w`,`rw`][t&3],t&512&&(i+=`w`),i=H(r.mode)&&(i!==`r`||t&576)?31:Me(r,i)):i=44,i))throw new B(i);return t&512&&!a&&(i=r,i=typeof i==`string`?V(i,{pb:!0}).node:i,Xe(null,i,0)),t&=-131713,i=Ie({node:r,path:De(r),flags:t,seekable:!0,position:0,Ta:r.Ta,Gc:[],error:!1}),i.Ta.open&&i.Ta.open(i),a&&Ye(r,n&511),!o.logReadFiles||t&1||e in we||(we[e]=1,_(`read file: ${e}`)),i}function $e(e){if(e.lb===null)throw new B(8);e.Mb&&=null,e.node?.Ec();try{e.Ta.close&&e.Ta.close(e)}catch(e){throw e}finally{xe[e.lb]=null}e.lb=null}function et(e,t,n){if(e.lb===null)throw new B(8);if(!e.seekable||!e.Ta.fb)throw new B(70);if(n!=0&&n!=1&&n!=2)throw new B(28);e.position=e.Ta.fb(e,t,n),e.Gc=[]}function tt(e,t,n,r,i){if(r<0||i<0)throw new B(28);if(e.lb===null||!(e.flags&2097155))throw new B(8);if(H(e.node.mode))throw new B(31);if(!e.Ta.write)throw new B(28);e.seekable&&e.flags&1024&&et(e,0,2);var a=i!==void 0;if(!a)i=e.position;else if(!e.seekable)throw new B(70);return t=e.Ta.write(e,t,n,r,i,void 0),a||(e.position+=t),t}function nt(){var e,t,n;Ce=!0,e??=o.stdin,t??=o.stdout,n??=o.stderr,e?it(`stdin`,e):We(`/dev/tty`,`/dev/stdin`),t?it(`stdout`,null,t):We(`/dev/tty`,`/dev/stdout`),n?it(`stderr`,null,n):We(`/dev/tty1`,`/dev/stderr`),Qe(`/dev/stdin`,0),Qe(`/dev/stdout`,1),Qe(`/dev/stderr`,1)}function rt(e,t){var n=`/`,r=e;n&&(n=typeof n==`string`?n:De(n),r=e?re(n+`/`+e):n),e=le(!0,!0),r=He(r,e),t&&(typeof t==`string`&&(t=ce(t)),t.subarray||(t=new Uint8Array(t)),Ye(r,e|146),n=Qe(r,577),tt(n,t,0,t.length,0),$e(n),Ye(r,e))}function it(e,t,n){e=re(`/dev/`+e);var r=le(!!t,!!n);it.Zb??=64;var i=it.Zb++<<8;ze(i,{open(e){e.seekable=!1},close(){n?.buffer?.length&&n(10)},read(e,n,r,i){for(var a=0,o=0;o<i;o++){try{var s=t()}catch{throw new B(29)}if(s===void 0&&!a)throw new B(6);if(s==null)break;a++,n[r+o]=s}return a&&(e.node.jb=Date.now()),a},write(e,t,r,i){for(var a=0;a<i;a++)try{n(t[r+a])}catch{throw new B(29)}return i&&(e.node.ab=e.node.$a=Date.now()),a}}),Ue(e,r,i)}var K={},q,J,Y;function at(e,t,n=!1){if(t.charAt(0)===`/`)return t;if(e=e===-100?`/`:U(e).path,t.length==0){if(!n)throw new B(44);return e}return e+`/`+t}function ot(e,t){Y[e>>2]=t.oc,Y[e+4>>2]=t.mode,Y[e+8>>2]=t.Cc,Y[e+12>>2]=t.uid,Y[e+16>>2]=t.yc,Y[e+20>>2]=t.wb,J[e+24>>3]=BigInt(t.size),q[e+32>>2]=4096,q[e+36>>2]=t.lc;var n=t.jb.getTime(),r=t.ab.getTime(),i=t.$a.getTime();return J[e+40>>3]=BigInt(Math.floor(n/1e3)),Y[e+48>>2]=n%1e3*1e3*1e3,J[e+56>>3]=BigInt(Math.floor(r/1e3)),Y[e+64>>2]=r%1e3*1e3*1e3,J[e+72>>3]=BigInt(Math.floor(i/1e3)),Y[e+80>>2]=i%1e3*1e3*1e3,J[e+88>>3]=BigInt(t.zc),0}var st=void 0,ct,lt=()=>{var e=q[st>>2];return st+=4,e},ut=0,dt=[0,31,60,91,121,152,182,213,244,274,305,335],ft=[0,31,59,90,120,151,181,212,243,273,304,334],pt=e=>{if(!(e instanceof E||e==`unwind`))throw e},mt=e=>{throw b=e,A||ut>0||(o.onExit?.(e),y=!0),new E(e)},ht={},gt={},_t=()=>{if(!vt){var e={USER:`web_user`,LOGNAME:`web_user`,PATH:`/`,PWD:`/`,HOME:`/home/web_user`,LANG:(globalThis.navigator?.language??`C`).replace(`-`,`_`)+`.UTF-8`,_:d},t;for(t in gt)gt[t]===void 0?delete e[t]:e[t]=gt[t];var n=[];for(t in e)n.push(`${t}=${e[t]}`);vt=n}return vt},vt,yt,bt;function xt(e){var t=`i32`;switch(t.endsWith(`*`)&&(t=`*`),t){case`i1`:case`i8`:D[e]=0;break;case`i16`:ct[e>>1]=0;break;case`i32`:q[e>>2]=0;break;case`i64`:J[e>>3]=BigInt(0);break;case`float`:yt[e>>2]=0;break;case`double`:bt[e>>3]=0;break;case`*`:Y[e>>2]=0;break;default:S(`invalid type for setValue: ${t}`)}}function St(e,t=`i8`){switch(t.endsWith(`*`)&&(t=`*`),t){case`i1`:case`i8`:return D[e];case`i16`:return ct[e>>1];case`i32`:return q[e>>2];case`i64`:return J[e>>3];case`float`:return yt[e>>2];case`double`:return bt[e>>3];case`*`:return Y[e>>2];default:S(`invalid type for getValue: ${t}`)}}var Ct=(e,t,n,r)=>{var i={string:e=>{var t=0;if(e!=null&&e!==0){t=se(e)+1;var n=Pt(t);I(e,j,n,t),t=n}return t},array:e=>{var t=Pt(e.length);return D.set(e,t),t}};e=o[`_`+e];var a=[],s=0;if(r)for(var c=0;c<r.length;c++){var l=i[n[c]];l?(s||=Ft(),a[c]=l(r[c])):a[c]=r[c]}return n=e(...a),n=function(e){return s&&$(s),t===`string`?P(e):t===`boolean`?!!e:e}(n)},X=e=>{var t=se(e)+1,n=jt(t);return n&&I(e,j,n,t),n},wt=[],Z,Tt=e=>{Z.delete(Lt.get(e)),Lt.set(e,null),wt.push(e)},Et=e=>{var t=e.length;return[t%128|128,t>>7,...e]},Dt={i:127,p:127,j:126,f:125,d:124,e:111},Ot=e=>Et(Array.from(e,e=>Dt[e])),kt=(e,t)=>{if(!Z){Z=new WeakMap;var n=Lt.length;if(Z)for(var r=0;r<0+n;r++){var i=Lt.get(r);i&&Z.set(i,r)}}if(n=Z.get(e)||0)return n;n=wt.length?wt.pop():Lt.grow(1);try{Lt.set(n,e)}catch(r){if(!(r instanceof TypeError))throw r;t=Uint8Array.of(0,97,115,109,1,0,0,0,1,...Et([1,96,...Ot(t.slice(1)),...Ot(t[0]===`v`?``:t[0])]),2,7,1,1,101,1,102,0,0,7,5,1,1,102,0,0),t=new WebAssembly.Module(t),t=new WebAssembly.Instance(t,{e:{f:e}}).exports.f,Lt.set(n,t)}return Z.set(e,n),n};R.length=4096,Be(L,`/`),G(`/tmp`),G(`/home`),G(`/home/web_user`),(function(){G(`/dev`),ze(259,{read:()=>0,write:(e,t,n,r)=>r,fb:()=>0}),Ue(`/dev/null`,259),pe(1280,he),pe(1536,ge),Ue(`/dev/tty`,1280),Ue(`/dev/tty1`,1536);var e=new Uint8Array(1024),t=0,n=()=>(t||=(ve(e),e.byteLength),e[--t]);it(`random`,n),it(`urandom`,n),G(`/dev/shm`),G(`/dev/shm/tmp`)})(),(function(){G(`/proc`);var e=G(`/proc/self`);G(`/proc/self/fd`),Be({kb(){var t=je(e,`fd`,16895,73);return t.Ta={fb:L.Ta.fb},t.Ua={ub(e,t){e=+t;var n=U(e);return e={parent:null,kb:{$b:`fake`},Ua:{nb:()=>n.path},id:e+1},e.parent=e},Qb(){return Array.from(xe.entries()).filter(([,e])=>e).map(([e])=>e.toString())}},t}},`/proc/self/fd`)})(),o.noExitRuntime&&(A=o.noExitRuntime),o.print&&(g=o.print),o.printErr&&(_=o.printErr),o.wasmBinary&&(v=o.wasmBinary),o.thisProgram&&(d=o.thisProgram);var At=o.preInit;if(At)for(typeof At==`function`&&(o.preInit=At=[At]);At.length>0;)At.shift()();o.stackSave=()=>Ft(),o.stackRestore=e=>$(e),o.stackAlloc=e=>Pt(e),o.cwrap=(e,t,n,r)=>{var i=!n||n.every(e=>e===`number`||e===`boolean`);return t!==`string`&&i&&!r?o[`_`+e]:(...r)=>Ct(e,t,n,r)},o.addFunction=kt,o.removeFunction=Tt,o.UTF8ToString=P,o.lengthBytesUTF8=se,o.stringToNewUTF8=X,o.writeArrayToMemory=(e,t)=>{D.set(e,t)};var jt,Q,Mt,Nt,$,Pt,Ft,It,Lt,Rt={a:(e,t,n,r)=>S(`Assertion failed: ${P(e)}, at: `+[t?P(t):`unknown filename`,n,r?P(r):`unknown function`]),i:function(e,t){try{return e=P(e),Ye(e,t),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},D:function(e,t,n){try{if(t=P(t),t=at(e,t),n&-8)return-28;var r=V(t,{pb:!0}).node;return r?(e=``,n&4&&(e+=`r`),n&2&&(e+=`w`),n&1&&(e+=`x`),e&&Me(r,e)?-2:0):-44}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},j:function(e,t){try{var n=U(e);return Je(n,n.node,t),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},h:function(e){try{var t=U(e);return Re(t,t.node,{timestamp:Date.now(),Ub:!1}),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},b:function(e,t,n){st=n;try{var r=U(e);switch(t){case 0:var i=lt();if(i<0)break;for(;xe[i];)i++;return Le(r,i).lb;case 1:case 2:return 0;case 3:return r.flags;case 4:return i=lt(),r.flags=r.flags&-289793|i&289792,0;case 12:return i=lt(),ct[i+0>>1]=2,0;case 13:case 14:return 0}return-28}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},g:function(e,t){try{var n=U(e),r=n.node,i=n.Ta.cb;return e=i?n:r,i??=r.Ua.cb,Fe(i),ot(t,i(e))}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},J:function(e,t){t=t<-0x20000000000000||t>0x20000000000000?NaN:Number(t);try{if(isNaN(t))return-22;var n=U(e);if(t<0||!(n.flags&2097155))throw new B(28);return Xe(n,n.node,t),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},I:function(e,t){try{if(!t)return-28;var n=se(`/`)+1;return t<n?-68:(I(`/`,j,e,t),n)}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},F:()=>0,M:function(e,t){try{return e=P(e),ot(t,qe(e,!0))}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},C:function(e,t,n){try{return t=P(t),t=at(e,t),G(t,n&-19),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},L:function(e,t,n,r){try{t=P(t);var i=r&256;return t=at(e,t,r&4096),ot(n,i?qe(t,!0):qe(t))}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},x:function(e,t,n,r){st=r;try{t=P(t),t=at(e,t);var i=r?lt():0;return n&64&&(i&=-19),Qe(t,n,i).lb}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},s:function(e,t,n,r){try{if(t=P(t),t=at(e,t),r<=0)return-28;var i=V(t).node;if(!i)throw new B(44);if(!i.Ua.nb)throw new B(28);var a=i.Ua.nb(i),o=Math.min(r,se(a)),s=D[n+o];return I(a,j,n,r+1),D[n+o]=s,o}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},r:function(e){try{return e=P(e),Ge(e),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},N:function(e,t){try{return e=P(e),ot(t,qe(e))}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},o:function(e,t,n){try{if(t=P(t),t=at(e,t),n){if(n===512)Ge(t);else return-28}else Ke(t);return 0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},n:function(e,t,n,r){try{r&=256,t=P(t),t=at(e,t,!0);var i=Date.now();if(n){function e(e){var t=q[e+8>>2];return t==0x3fffffff?i:t==0x3ffffffe?null:(Y[e>>2]+q[e+4>>2]*4294967296)*1e3+Math.floor(t/1e6)}var a=e(n),o=e(n+16)}else o=a=i;return(o??a)!==null&&Ze(t,a,o,r),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},w:()=>S(``),v:()=>{A=!1,ut=0},A:function(e,t){if(e=e<-0x20000000000000||e>0x20000000000000?NaN:Number(e),e=new Date(e*1e3),isNaN(e.getTime()))return 1;q[t>>2]=e.getSeconds(),q[t+4>>2]=e.getMinutes(),q[t+8>>2]=e.getHours(),q[t+12>>2]=e.getDate(),q[t+16>>2]=e.getMonth(),q[t+20>>2]=e.getFullYear()-1900,q[t+24>>2]=e.getDay();var n=e.getFullYear();q[t+28>>2]=(n%4!=0||n%100==0&&n%400!=0?ft:dt)[e.getMonth()]+e.getDate()-1|0,q[t+36>>2]=-(e.getTimezoneOffset()*60),n=new Date(e.getFullYear(),6,1).getTimezoneOffset();var r=new Date(e.getFullYear(),0,1).getTimezoneOffset();return q[t+32>>2]=(n!=r&&e.getTimezoneOffset()==Math.min(r,n))|0,0},y:function(e,t,n,r,i,a,o){i=i<-0x20000000000000||i>0x20000000000000?NaN:Number(i);try{var s=U(r);if(t&2&&!(n&2)&&(s.flags&2097155)!=2||(s.flags&2097155)==1)throw new B(2);if(!s.Ta.Ab)throw new B(43);if(!e)throw new B(28);var c=s.Ta.Ab(s,e,i,t,n),l=c.Fc;return q[a>>2]=c.bc,Y[o>>2]=l,0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},z:function(e,t,n,r,i,a){a=a<-0x20000000000000||a>0x20000000000000?NaN:Number(a);try{var o=U(i);if(n&2){if((o.node.mode&61440)!=32768)throw new B(43);r&2||o.Ta.Bb&&o.Ta.Bb(o,j.subarray(e,e+t),a,t,r)}}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return-e.Wa}},k:(e,t)=>(ht[e]&&(clearTimeout(ht[e].id),delete ht[e]),t&&(ht[e]={id:setTimeout(()=>{delete ht[e];var t=[e,performance.now()],n=Nt;if(!y)try{n(...t)}catch(e){pt(e)}finally{if(!(A||ut>0))try{b=t=b,mt(t)}catch(e){pt(e)}}},t),Sc:t}),0),B:(e,t,n,r)=>{var i=new Date().getFullYear(),a=new Date(i,0,1).getTimezoneOffset();i=new Date(i,6,1).getTimezoneOffset(),Y[e>>2]=Math.max(a,i)*60,q[t>>2]=Number(a!=i),t=e=>{var t=Math.abs(e);return`UTC${e>=0?`-`:`+`}${String(Math.floor(t/60)).padStart(2,`0`)}${String(t%60).padStart(2,`0`)}`},e=t(a),t=t(i),i<a?(I(e,j,n,17),I(t,j,r,17)):(I(e,j,r,17),I(t,j,n,17))},d:()=>Date.now(),p:()=>0x80000000,c:()=>performance.now(),l:e=>{var t=j.length;if(e>>>=0,e>0x80000000)return!1;for(var n=1;n<=4;n*=2){var r=t*(1+.2/n);r=Math.min(r,e+0x6000000);e:{r=(Math.min(0x80000000,Math.ceil(Math.max(e,r)/65536)*65536)-It.buffer.byteLength+65535)/65536|0;try{It.grow(r),x();var i=1;break e}catch{}i=void 0}if(i)return!0}return!1},G:(e,t)=>{var n=0,r=0,i;for(i of _t()){var a=t+n;Y[e+r>>2]=a,n+=I(i,j,a,1/0)+1,r+=4}return 0},H:(e,t)=>{var n=_t();Y[e>>2]=n.length,e=0;for(var r of n)e+=se(r)+1;return Y[t>>2]=e,0},e:function(e){try{return $e(U(e)),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return e.Wa}},m:function(e,t){try{var n=U(e);return D[t]=n.bb?2:H(n.mode)?3:(n.mode&61440)==40960?7:4,ct[t+2>>1]=0,J[t+8>>3]=BigInt(0),J[t+16>>3]=BigInt(0),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return e.Wa}},t:function(e,t,n,r){try{e:{var i=U(e);e=t;for(var a,o=t=0;o<n;o++){var s=Y[e>>2],c=Y[e+4>>2];e+=8;try{var l=i,u=s,d=c,f=a,p=D;if(d<0||f<0)throw new B(28);if(l.lb===null||(l.flags&2097155)==1)throw new B(8);if(H(l.node.mode))throw new B(31);if(!l.Ta.read)throw new B(28);var m=f!==void 0;if(!m)f=l.position;else if(!l.seekable)throw new B(70);var h=l.Ta.read(l,p,u,d,f);m||(l.position+=h);var g=h}catch(e){if(t>0&&e instanceof B&&(e.Wa==6||e.Wa==6))break;throw e}if(g<0){var _=-1;break e}if(t+=g,g<c)break;a!==void 0&&(a+=g)}_=t}return Y[r>>2]=_,0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return e.Wa}},E:function(e,t,n,r){t=t<-0x20000000000000||t>0x20000000000000?NaN:Number(t);try{if(isNaN(t))return 22;var i=U(e);return et(i,t,n),J[r>>3]=BigInt(i.position),i.Mb&&!t&&n===0&&(i.Mb=null),0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return e.Wa}},K:function(e){try{var t=U(e);return t.Ta?.tb?.(t)}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return e.Wa}},q:function(e,t,n,r){try{var i=U(e);if(e=t,n==1)var a=tt(i,D,Y[e>>2],Y[e+4>>2]);else{for(var o=t=0,s=e;o<n;o++,s+=8)t+=Y[s+4>>2];var c=new Uint8Array(t);for(o=s=0;o<n;o++,e+=8){var l=Y[e>>2],u=Y[e+4>>2];c.set(j.subarray(l,l+u),s),s+=u}a=tt(i,c,0,t)}return Y[r>>2]=a,0}catch(e){if(K===void 0||e.name!==`ErrnoError`)throw e;return e.Wa}},u:mt,f:function(e){console.warn(`sql.js: legacy function `+P(e)+`() is deprecated and will be disabled by default in the next major version. Initialize with useOldExtensionFunctions: false to use native SQLite functions. See https://github.com/sql-js/sql.js/pull/647`)}};async function zt(){ee();var e=o.setStatus;e&&(e(`Running...`),await new Promise(e=>setTimeout(e,1)),setTimeout(e,1,``)),y||(o.noFSInit||Ce||nt(),Bt.P(),z=!1,o.onRuntimeInitialized?.(),te())}var Bt;return(async function(){function e(e){return e=Bt=e.exports,o._sqlite3_memory_used=e.R,o._sqlite3_free=e.S,o._sqlite3_value_text=e.T,o._sqlite3_prepare_v2=e.U,o._sqlite3_step=e.V,o._sqlite3_reset=e.W,o._sqlite3_exec=e.X,o._sqlite3_finalize=e.Y,o._sqlite3_column_name=e.Z,o._sqlite3_column_text=e._,o._sqlite3_column_type=e.$,o._sqlite3_errmsg=e.aa,o._sqlite3_backup_init=e.ba,o._sqlite3_backup_step=e.ca,o._sqlite3_backup_finish=e.da,o._sqlite3_clear_bindings=e.ea,o._sqlite3_value_blob=e.fa,o._sqlite3_value_bytes=e.ga,o._sqlite3_value_double=e.ha,o._sqlite3_value_int=e.ia,o._sqlite3_value_type=e.ja,o._sqlite3_result_blob=e.ka,o._sqlite3_result_double=e.la,o._sqlite3_result_error=e.ma,o._sqlite3_result_int=e.na,o._sqlite3_result_int64=e.oa,o._sqlite3_result_null=e.pa,o._sqlite3_result_text=e.qa,o._sqlite3_aggregate_context=e.ra,o._sqlite3_column_count=e.sa,o._sqlite3_data_count=e.ta,o._sqlite3_column_blob=e.ua,o._sqlite3_column_bytes=e.va,o._sqlite3_column_double=e.wa,o._sqlite3_bind_blob=e.xa,o._sqlite3_bind_double=e.ya,o._sqlite3_bind_int=e.za,o._sqlite3_bind_int64=e.Aa,o._sqlite3_bind_text=e.Ba,o._sqlite3_bind_parameter_index=e.Ca,o._sqlite3_sql=e.Da,o._sqlite3_normalized_sql=e.Ea,o._sqlite3_changes=e.Fa,o._sqlite3_close_v2=e.Ga,o._sqlite3_create_function_v2=e.Ha,o._sqlite3_update_hook=e.Ia,o._sqlite3_extended_errcode=e.Ja,o._sqlite3_open=e.Ka,jt=o._malloc=e.La,Q=o._free=e.Ma,o._RegisterExtensionFunctions=e.Na,Mt=e.Oa,Nt=e.Pa,$=e.Qa,Pt=e.Ra,Ft=e.Sa,It=e.O,Lt=e.Q,x(),Bt}var t={a:Rt},n=o.instantiateWasm;return n?new Promise(r=>{n(t,t=>r(e(t)))}):(C??=o.locateFile?o.locateFile(`sql-wasm-browser.wasm`,p):p+`sql-wasm-browser.wasm`,function(t){return e(t.instance)}(await ne(t)))})().then(()=>zt()),i}),r)};typeof e==`object`&&typeof t==`object`?(t.exports=i,t.exports.default=i):typeof n==`function`&&n.amd?n([],function(){return i}):typeof e==`object`&&(e.Module=i)}))()),le=new URL(`sql-wasm-Bu87Kycj.wasm`,import.meta.url).href,L={predict:`predict`,parsons:`parsons`,complete:`complete`,write:`write`,fix:`fix`,optimize:`optimize`,review:`review`,boss:`boss`,project:`project`},ue={respiro:`breather`,jefe:`boss`},de=/^```(\w*)\n([\s\S]*?)^```$/gm,fe=/\s*!!\s*(.+)$/,pe=e=>e.replace(/\\n/g,`
`).replace(/\\t/g,`	`),me=/\[\[(.+?)\]\]/g;function he(e){let t={};return{prose:e.replace(de,(e,n,r)=>(t[n||`code`]=r.replace(/\n$/,``),``)).trim(),code:t}}var ge=(e=``)=>e.split(`
`).filter(e=>e.trim()!==``);function _e(e,t){let n=e.startsWith(`? `),r=n?e.slice(2):e,i=r.startsWith(`>`),a=r.lastIndexOf(`=>`);if(a<0)throw Error(`Prueba sin "=>": ${e}`);let o=r.slice(+!!i,a).trim(),s=r.slice(a+2).trim();return{id:`t${t+1}`,kind:i?`io`:`call`,input:i?pe(o):o,expected:i?pe(s):s,hidden:n}}function ve(e,t){let[n,r,i,...a]=e.split(` | `).map(e=>e.trim()),o=a.join(` | `);if(!r||!i||!o)throw Error(`Error típico incompleto: ${e}`);let s={};for(let e of n.split(/ && (?=code~|err~|fail=)/))if(e.startsWith(`code~`))s.code=e.slice(5);else if(e.startsWith(`err~`))s.error=e.slice(4);else if(e.startsWith(`fail=`))s.failed=e.slice(5).split(`,`).map(Number);else if(e!==`*`)throw Error(`Condición desconocida: ${e}`);return{id:`m${t+1}`,when:s,title:r,why:i,fix:o}}function ye(e){let t=/^(forbid|require) (.+) :: (.+)$/.exec(e);if(!t)throw Error(`Regla inválida: ${e}`);return{forbid:t[1]===`forbid`,regex:t[2],message:t[3]}}function be(e,t,n){let r=e=>String(e).padStart(2,`0`),i=t===`python`?`py`:`cpp`,a=!1,o=e.replace(/\r\n/g,`
`).split(`
`).map(e=>(e.startsWith("```")&&(a=!a),a?e:e.replace(/^(#{1,2}) /,`\0$1 `))).join(`
`),s=[];for(let e of o.split(`\0`).slice(1)){let[a,...o]=e.split(`
`),{prose:c,code:l}=he(o.join(`
`));if(a.startsWith(`# `)){let[e,t]=a.slice(2).split(` | `);s.push({title:e,kind:ue[t]??`normal`,theory:c,example:l.example??``,exampleInput:l.stdin??``,exercises:[]});continue}let u=s.at(-1),[,d,f]=/^## (\w+) (.+)$/.exec(a)??[],p=L[d];if(!u||!p)throw Error(`Ejercicio mal formado: ${a}`);let m=l.solution??l.code??``,h=[],g=m.split(`
`).map((e,t)=>{let n=p===`review`?fe.exec(e):null;return n&&h.push({line:t+1,reason:n[1]}),n?e.replace(fe,``):e}).join(`
`);u.exercises.push({id:`${i}.w${r(n)}.l${r(s.length)}.e${u.exercises.length+1}`,language:t,world:n,level:s.length,type:p,title:f,prompt:c,starter:l.starter??``,solution:p===`complete`?g.replace(me,`$1`):g,stdin:l.stdin??``,timeoutMs:Number(l.timeout??2e3),tests:ge(l.tests).map(_e),rules:ge(l.rules).map(ye),hints:ge(l.hints).map(e=>e.replace(/^- /,``)),mistakes:ge(l.mistakes).map(ve),explanation:l.why??``,flaws:h,...p===`complete`?{starter:g}:{}})}return s}function xe(e,t){let n=0x811c9dc5;for(let e of t)n=Math.imul(n^e.charCodeAt(0),16777619);let r=[...e];for(let e=r.length-1;e>0;e--){n=Math.imul(n^n>>>15,0x85ebca6b)^e;let t=(n>>>0)%(e+1);[r[e],r[t]]=[r[t],r[e]]}return r.join(`
`)===e.join(`
`)?r.reverse():r}function Se(e,t=!1){return e.map((n,r)=>n.hasContent?n.stars>0?`done`:t||r===0||n.kind===`boss`||e[r-1].stars>0?`open`:`locked`:`soon`)}function R(e,t,n=!1){return n||e===1||t.has(e-1)}var Ce=e=>String(e).padStart(2,`0`);function z(e,t){return`w${Ce(e)}.l${Ce(t)}`}var we=`auth:register.auth:login.auth:restore.auth:logout.settings:update.profile:get.profile:setLanguage.profile:greeting.content:worlds.content:worldMap.level:start.code:run.exercise:submit.hints:buy.missions:get.missions:claim.review:due.review:answer.shop:freeze.profile:stats.content:grimoire.progress:export.progress:import.tutor:status.tutor:ask.system:toolchains`.split(`.`),B=class extends Error{},Te=/^(py|cpp)\.w(\d{2})\.l(\d{2})\.e(\d{1,2})$/,Ee=new Set([`predict`,`review`]),V=class{read;index;cache=new Map;constructor(e){this.read=e;let{worlds:t}=JSON.parse(e(`worlds.json`)??`{"worlds":[]}`);this.index=t}levels(e,t){let n=`${e}/w${Ce(t)}.md`,r=this.cache.get(n);if(!r){let i=this.read(n);r=i===null?[]:be(i,e,t),this.cache.set(n,r)}return r}worldTitle(e){return this.index.find(t=>t.world===e)?.title??``}beaten(e,t){return new Set(this.index.map(e=>e.world).filter(n=>(t.get(z(n,this.levels(e,n).length))??0)>0))}worlds(e,t,n){let r=this.beaten(e,t);return this.index.map(({world:i,title:a})=>{let o=this.levels(e,i);return{world:i,title:a,levelCount:o.length,unlocked:R(i,r,n),hasContent:o.length>0,done:o.filter((e,n)=>(t.get(z(i,n+1))??0)>0).length,bossBeaten:r.has(i)}})}worldMap(e,t,n,r){if(!this.index.some(e=>e.world===t))throw new B(`Ese mundo no existe.`);let i=this.levels(e,t),a=i.map((e,r)=>n.get(z(t,r+1))??0),o=Se(i.map((e,t)=>({kind:e.kind,hasContent:e.exercises.length>0,stars:a[t]})),r);return{language:e,world:t,title:this.worldTitle(t),levels:i.map((e,n)=>({id:z(t,n+1),index:n+1,title:e.title,kind:e.kind,stars:a[n],status:o[n],exerciseCount:e.exercises.length}))}}level(e,t,n){let r=this.levels(e,t)[n-1];if(!r)throw new B(`Ese nivel no existe.`);return r}exerciseFile(e){let t=Te.exec(e);if(!t)throw new B(`Identificador de ejercicio inválido.`);let n=t[1]===`py`?`python`:`cpp`,[r,i,a]=t.slice(2).map(Number),o=this.levels(n,r)[i-1]?.exercises[a-1];if(!o)throw new B(`Ese ejercicio todavía no existe.`);return o}toPublic(e,t){let n=e.tests.filter(e=>!e.hidden);return{id:e.id,language:e.language,world:e.world,level:e.level,type:e.type,title:e.title,prompt:e.prompt,starter:Ee.has(e.type)?e.solution:e.type===`complete`?e.starter.replace(/\[\[(.+?)\]\]/g,(e,t)=>`[[${t.length}]]`):e.starter,pieces:e.type===`parsons`?xe(e.solution.split(`
`).filter(e=>e.trim()!==``),e.id):[],stdin:e.stdin,tests:n.map(({id:e,kind:t,input:n,expected:r})=>({id:e,kind:t,input:n,expected:r})),hiddenTestCount:e.tests.length-n.length,hintCount:e.hints.length,unlockedHints:e.hints.slice(0,t),flawCount:e.flaws.length}}grimoire(e,t,n){return this.index.flatMap(({world:r,title:i})=>this.levels(e,r).flatMap((e,a)=>{let o=z(r,a+1);if(!e.theory||e.kind===`boss`||!n&&!t.get(o))return[];let{title:s,theory:c,example:l}=e;return[{levelId:o,world:r,worldTitle:i,title:s,theory:c,example:l}]}))}total(e){return this.index.reduce((t,n)=>t+this.levels(e,n.world).length,0)}},De=[`
  CREATE TABLE users (
    id INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE profiles (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    xp_total INTEGER NOT NULL DEFAULT 0,
    coins INTEGER NOT NULL DEFAULT 0,
    streak_days INTEGER NOT NULL DEFAULT 0,
    streak_last_day TEXT,
    streak_freezes INTEGER NOT NULL DEFAULT 0,
    active_language TEXT NOT NULL DEFAULT 'python' CHECK (active_language IN ('python', 'cpp'))
  );

  CREATE TABLE settings (
    user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    data TEXT NOT NULL
  );

  CREATE TABLE level_progress (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    language TEXT NOT NULL,
    level_id TEXT NOT NULL,
    stars INTEGER NOT NULL DEFAULT 0,
    completed_at TEXT,
    PRIMARY KEY (user_id, language, level_id)
  );

  CREATE TABLE attempts (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exercise_id TEXT NOT NULL,
    language TEXT NOT NULL,
    code TEXT NOT NULL,
    outcome TEXT NOT NULL,
    mistake_id TEXT,
    hints_used INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE missions (
    id TEXT NOT NULL,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    kind TEXT NOT NULL CHECK (kind IN ('daily', 'weekly')),
    template_id TEXT NOT NULL,
    goal INTEGER NOT NULL,
    progress INTEGER NOT NULL DEFAULT 0,
    reward_coins INTEGER NOT NULL,
    expires_at TEXT NOT NULL,
    claimed INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, id)
  );

  CREATE TABLE review_cards (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exercise_id TEXT NOT NULL,
    mistake_id TEXT NOT NULL,
    box INTEGER NOT NULL DEFAULT 1,
    due_date TEXT NOT NULL,
    UNIQUE (user_id, exercise_id, mistake_id)
  );

  CREATE TABLE hint_unlocks (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exercise_id TEXT NOT NULL,
    level INTEGER NOT NULL CHECK (level BETWEEN 1 AND 3),
    unlocked_at TEXT NOT NULL,
    PRIMARY KEY (user_id, exercise_id, level)
  );

  CREATE TABLE app_state (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  `,`
  CREATE INDEX attempts_by_user ON attempts (user_id, created_at);
  CREATE TABLE activity (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    day TEXT NOT NULL,
    solved INTEGER NOT NULL DEFAULT 0,
    reviewed INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (user_id, day)
  );
  `];function Oe(e){e.pragma(`journal_mode = WAL`),e.pragma(`foreign_keys = ON`);let t=e.pragma(`user_version`,{simple:!0});for(let n=t;n<De.length;n++)e.transaction(()=>{e.exec(De[n]),e.pragma(`user_version = ${n+1}`)})()}var ke=[10,20,40];function Ae(e,t,n,r){if(!Number.isInteger(e)||e<1||e>r)return{ok:!1,reason:`Esa pista no existe.`};if(e<=t)return{ok:!0,cost:0,alreadyOwned:!0};if(e!==t+1)return{ok:!1,reason:`Primero desbloquea la pista anterior.`};let i=ke[e-1];return n<i?{ok:!1,reason:`Te faltan ${i-n} monedas para esta pista.`}:{ok:!0,cost:i,alreadyOwned:!1}}var je=[{id:`dungeon`,name:`Mazmorra`},{id:`parchment`,name:`Pergamino`},{id:`neon`,name:`Neón`},{id:`contrast`,name:`Alto contraste`}],H={theme:`dungeon`,accent:`#8b6bff`,uiScale:100,editorFontSize:15,reducedMotion:!1,mascotEnabled:!0,mascotColor:`#4fd1a5`,freeMode:!1,sound:!0},Me=/^#[0-9a-f]{6}$/i,Ne=(e,t,n)=>Math.min(n,Math.max(t,Math.round(e)));function Pe(e,t){let n={...e};return t.theme!==void 0&&je.some(e=>e.id===t.theme)&&(n.theme=t.theme),t.accent!==void 0&&Me.test(t.accent)&&(n.accent=t.accent.toLowerCase()),t.mascotColor!==void 0&&Me.test(t.mascotColor)&&(n.mascotColor=t.mascotColor.toLowerCase()),typeof t.uiScale==`number`&&Number.isFinite(t.uiScale)&&(n.uiScale=Ne(t.uiScale,80,130)),typeof t.editorFontSize==`number`&&Number.isFinite(t.editorFontSize)&&(n.editorFontSize=Ne(t.editorFontSize,11,24)),typeof t.reducedMotion==`boolean`&&(n.reducedMotion=t.reducedMotion),typeof t.mascotEnabled==`boolean`&&(n.mascotEnabled=t.mascotEnabled),typeof t.freeMode==`boolean`&&(n.freeMode=t.freeMode),typeof t.sound==`boolean`&&(n.sound=t.sound),n}var Fe=[`level_progress`,`attempts`,`missions`,`review_cards`,`hint_unlocks`,`activity`],U=()=>new Date().toISOString(),Ie=class{db;constructor(e){this.db=e}createUser(e,t){let n=this.db.transaction(()=>{let{lastInsertRowid:n}=this.db.prepare(`INSERT INTO users (username, password_hash, created_at) VALUES (?, ?, ?)`).run(e,t,U()),r=Number(n);return this.db.prepare(`INSERT INTO profiles (user_id, coins) VALUES (?, ?)`).run(r,100),this.db.prepare(`INSERT INTO settings (user_id, data) VALUES (?, ?)`).run(r,JSON.stringify(H)),{id:r,username:e}});try{return n()}catch(e){throw e instanceof Error&&`code`in e&&e.code===`SQLITE_CONSTRAINT_UNIQUE`?new B(`Ese nombre de usuario ya existe en este equipo.`):e}}findUserByName(e){return this.db.prepare(`SELECT id, username, password_hash FROM users WHERE username = ?`).get(e)}getUser(e){return this.db.prepare(`SELECT id, username FROM users WHERE id = ?`).get(e)}getSettings(e){let t=this.db.prepare(`SELECT data FROM settings WHERE user_id = ?`).get(e);return Pe(H,t?JSON.parse(t.data):{})}updateSettings(e,t){let n=Pe(this.getSettings(e),t);return this.db.prepare(`UPDATE settings SET data = ? WHERE user_id = ?`).run(JSON.stringify(n),e),n}getProfile(e){let t=this.db.prepare(`SELECT xp_total, coins, streak_days, streak_last_day, streak_freezes, active_language
         FROM profiles WHERE user_id = ?`).get(e);return{xpTotal:t.xp_total,coins:t.coins,streak:{days:t.streak_days,lastDay:t.streak_last_day,freezes:t.streak_freezes},activeLanguage:t.active_language}}setLanguage(e,t){this.db.prepare(`UPDATE profiles SET active_language = ? WHERE user_id = ?`).run(t,e)}reward(e,t,n){this.db.prepare(`UPDATE profiles SET xp_total = xp_total + ?, coins = coins + ? WHERE user_id = ?`).run(t,n,e)}setStreak(e,t){this.db.prepare(`UPDATE profiles SET streak_days = ?, streak_last_day = ?, streak_freezes = ?
         WHERE user_id = ?`).run(t.days,t.lastDay,t.freezes,e)}saveStars(e,t,n,r){this.db.prepare(`INSERT INTO level_progress (user_id, language, level_id, stars, completed_at)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT DO UPDATE SET stars = MAX(stars, excluded.stars)`).run(e,t,n,r,U())}logAttempt(e,t){this.db.prepare(`INSERT INTO attempts
           (user_id, exercise_id, language, code, outcome, mistake_id, hints_used, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`).run(e,t.exerciseId,t.language,t.code,t.outcome,t.mistakeId,t.hints,U())}attemptStats(e){let t=t=>this.db.prepare(t).all(e),[n]=t(`SELECT COUNT(*) AS total, SUM(outcome = 'pass') AS passed FROM attempts WHERE user_id = ?`);return{total:n.total,passed:n.passed??0,perLanguage:t(`SELECT language, COUNT(*) AS n FROM attempts
         WHERE user_id = ? AND outcome = 'pass' GROUP BY language`),mistakes:t(`SELECT exercise_id, mistake_id, COUNT(*) AS n FROM attempts
         WHERE user_id = ? AND mistake_id IS NOT NULL
         GROUP BY exercise_id, mistake_id ORDER BY n DESC LIMIT 5`)}}addActivity(e,t,n){return this.db.prepare(`INSERT INTO activity (user_id, day, ${n}) VALUES (?, ?, 1)
         ON CONFLICT DO UPDATE SET ${n} = ${n} + 1`).run(e,t),this.db.prepare(`SELECT ${n} AS n FROM activity WHERE user_id = ? AND day = ?`).get(e,t).n}activitySince(e,t){return this.db.prepare(`SELECT day, solved + reviewed AS count FROM activity
         WHERE user_id = ? AND day >= ? ORDER BY day`).all(e,t)}missions(e,t){return this.db.prepare(`SELECT * FROM missions WHERE user_id = ? AND id LIKE ? ORDER BY id`).all(e,`${t}%`)}addMission(e,t){this.db.prepare(`INSERT INTO missions (user_id, id, kind, template_id, goal, reward_coins, expires_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`).run(e,t.id,t.kind,t.template_id,t.goal,t.reward_coins,t.expires_at)}progressMission(e,t,n){this.db.prepare(`UPDATE missions SET progress = MIN(goal, progress + ?) WHERE user_id = ? AND id = ?`).run(n,e,t)}claimMission(e,t){this.db.prepare(`UPDATE missions SET claimed = 1 WHERE user_id = ? AND id = ?`).run(e,t)}failCard(e,t,n,r){this.db.prepare(`INSERT INTO review_cards (user_id, exercise_id, mistake_id, box, due_date)
         VALUES (?, ?, ?, 1, ?)
         ON CONFLICT DO UPDATE SET box = 1, due_date = excluded.due_date`).run(e,t,n,r)}dueCards(e,t){return this.db.prepare(`SELECT * FROM review_cards WHERE user_id = ? AND due_date <= ? ORDER BY due_date, id`).all(e,t)}getCard(e,t){return this.db.prepare(`SELECT * FROM review_cards WHERE user_id = ? AND id = ?`).get(e,t)}moveCard(e,t,n){this.db.prepare(`UPDATE review_cards SET box = ?, due_date = ? WHERE id = ?`).run(t,n,e)}countCards(e,t){return this.db.prepare(`SELECT COUNT(*) AS n FROM review_cards WHERE user_id = ? AND box >= ?`).get(e,t).n}dump(e){let t=t=>this.db.prepare(`SELECT * FROM ${t} WHERE user_id = ?`).all(e);return Object.fromEntries([`profiles`,...Fe].map(e=>[e,t(e)]))}load(e,t){this.db.transaction(()=>{for(let n of[`profiles`,...Fe]){let r=this.db.prepare(`PRAGMA table_info(${n})`).all().map(e=>e.name).filter(e=>e!==`user_id`&&e!==`id`),i=n===`missions`?[`id`,...r]:r;this.db.prepare(`DELETE FROM ${n} WHERE user_id = ?`).run(e);let a=this.db.prepare(`INSERT INTO ${n} (user_id, ${i.join(`, `)})
           VALUES (?, ${i.map(()=>`?`).join(`, `)})`);for(let r of t[n]??[])a.run(e,...i.map(e=>r[e]??null))}if(!this.db.prepare(`SELECT 1 FROM profiles WHERE user_id = ?`).get(e))throw new B(`El respaldo no tiene un perfil.`)})()}getStars(e,t){let n=this.db.prepare(`SELECT level_id, stars FROM level_progress WHERE user_id = ? AND language = ?`).all(e,t);return new Map(n.map(e=>[e.level_id,e.stars]))}getUnlockedHintCount(e,t){return this.db.prepare(`SELECT COUNT(*) AS n FROM hint_unlocks WHERE user_id = ? AND exercise_id = ?`).get(e,t).n}buyHint(e,t,n,r){return this.db.transaction(()=>{let{coins:i}=this.getProfile(e),a=Ae(n,this.getUnlockedHintCount(e,t),i,r);if(!a.ok)throw new B(a.reason);return a.alreadyOwned?{coins:i}:(this.db.prepare(`UPDATE profiles SET coins = coins - ? WHERE user_id = ?`).run(a.cost,e),this.db.prepare(`INSERT INTO hint_unlocks (user_id, exercise_id, level, unlocked_at) VALUES (?, ?, ?, ?)`).run(e,t,n,U()),{coins:i-a.cost})})()}getState(e){return this.db.prepare(`SELECT value FROM app_state WHERE key = ?`).get(e)?.value}setState(e,t){t===null?this.db.prepare(`DELETE FROM app_state WHERE key = ?`).run(e):this.db.prepare(`INSERT INTO app_state (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value`).run(e,t)}},Le=e=>String(e).padStart(2,`0`),Re=e=>`${e.getFullYear()}-${Le(e.getMonth()+1)}-${Le(e.getDate())}`;function W(e,t){let[n,r,i]=e.split(`-`).map(Number);return Re(new Date(n,r-1,i+t,12))}function ze(e){let[t,n,r]=e.split(`-`).map(Number);return W(e,-((new Date(t,n-1,r,12).getDay()+6)%7))}var Be=e=>{let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r).toISOString()},Ve=[[/IndentationError: expected an indented block/,()=>"Falta sangría: la línea después de los dos puntos `:` debe empezar con 4 espacios."],[/IndentationError|TabError/,()=>`La sangría no cuadra. Usa siempre 4 espacios y no mezcles tabulaciones.`],[/SyntaxError: '(.)' was never closed/,e=>`Abriste \`${e[1]}\` y nunca lo cerraste.`],[/SyntaxError: unterminated string literal/,()=>`Un texto quedó abierto: falta la comilla de cierre.`],[/SyntaxError: expected ':'/,()=>"Faltan los dos puntos `:` al final de la línea."],[/SyntaxError: invalid syntax\. Maybe you meant '=='/,()=>"`=` guarda un valor; para comparar se usa `==`."],[/SyntaxError: invalid syntax\. Perhaps you forgot a comma/,()=>`Parece que falta una coma entre dos valores.`],[/SyntaxError/,()=>`Python no pudo leer esa línea. Revisa comillas, paréntesis y dos puntos.`],[/NameError: name '(\w+)' is not defined/,e=>`El nombre \`${e[1]}\` no existe todavía. Revisa si está mal escrito o si se usa antes de crearlo.`],[/UnboundLocalError: .*'(\w+)'/,e=>`\`${e[1]}\` se usa dentro de la función antes de tener valor.`],[/TypeError: can only concatenate str/,()=>"No se puede unir texto con un número usando `+`. Convierte con `str()` o usa un f-string."],[/TypeError: unsupported operand type\(s\) for (\S+): '(\w+)' and '(\w+)'/,e=>`\`${e[1]}\` no funciona entre \`${e[2]}\` y \`${e[3]}\`.${e[2]===`NoneType`||e[3]===`NoneType`?" Una función terminó sin `return`.":``}`],[/TypeError: (\w+)\(\) missing (\d+) required positional/,e=>`A \`${e[1]}\` le faltan ${e[2]} argumentos.`],[/TypeError: (\w+)\(\) takes (\d+) positional arguments? but (\d+)/,e=>`\`${e[1]}\` acepta ${e[2]} argumentos y recibió ${e[3]}.`],[/TypeError: '(\w+)' object is not callable/,e=>`Pusiste paréntesis después de algo que no es una función (es \`${e[1]}\`).`],[/TypeError: '(\w+)' object is not (?:iterable|subscriptable)/,e=>`Un \`${e[1]}\` no se puede recorrer ni leer con corchetes.`],[/TypeError/,()=>`Una operación recibió un tipo de dato que no acepta.`],[/ValueError: invalid literal for int\(\)[^:]*: (.+)/,e=>`\`int()\` no pudo convertir ${e[1]} en un número entero.`],[/ValueError: not enough values to unpack|ValueError: too many values to unpack/,()=>`La cantidad de variables no coincide con la cantidad de valores.`],[/ValueError/,()=>`El tipo es correcto, pero el valor no sirve para esa operación.`],[/IndexError/,()=>"Pediste una posición que no existe. La última es `len(lista) - 1`."],[/KeyError: (.+)/,e=>`La clave ${e[1]} no está en el diccionario.`],[/ZeroDivisionError/,()=>`Dividiste entre cero.`],[/AttributeError: '(\w+)' object has no attribute '(\w+)'/,e=>`Un \`${e[1]}\` no tiene \`${e[2]}\`.`],[/AttributeError/,()=>`Ese objeto no tiene lo que le pediste después del punto.`],[/RecursionError/,()=>`La función se llamó a sí misma sin parar: falta el caso base.`],[/EOFError/,()=>"El programa pidió más datos con `input()` de los que había."],[/ModuleNotFoundError: No module named '(\w+)'/,e=>`No existe el módulo \`${e[1]}\` en este equipo.`],[/AssertionError/,()=>"Un `assert` comprobó algo que no era cierto."],[/MemoryError/,()=>`El programa pidió más memoria de la que hay.`]],He=[[/error: expected '?;'?/,()=>"Falta un punto y coma `;` al final de la instrucción anterior."],[/error: '([^']+)' was not declared in this scope|error: use of undeclared identifier '([^']+)'/,e=>`\`${e[1]??e[2]}\` no existe aquí. Revisa si está mal escrito, si falta \`std::\` o un \`#include\`.`],[/error: '(\w+)' is not a member of 'std'|error: no member named '(\w+)' in namespace 'std'/,e=>`A \`std::${e[1]??e[2]}\` le falta su \`#include\`.`],[/error: expected '?\}'?/,()=>"Falta una llave de cierre `}`."],[/error: expected '?\)'?/,()=>"Falta un paréntesis de cierre `)`."],[/error: assignment of read-only|error: cannot assign to variable .* with const/,()=>"Intentas cambiar algo marcado como `const`."],[/error: use of deleted function|error: call to (?:deleted|implicitly-deleted)/,()=>"Ese objeto no se puede copiar. Un `unique_ptr`, por ejemplo, solo se mueve con `std::move`."],[/error: no matching function for call to '([^('<]+)|error: no matching function for call to/,()=>`Ninguna versión de la función acepta esos argumentos.`],[/error: invalid conversion from|error: cannot convert|error: no viable conversion|error: cannot initialize/,()=>`El valor no es del tipo que la variable o el parámetro espera.`],[/error: could not convert/,()=>`El valor devuelto no es del tipo que la función promete.`],[/error: redefinition of '([^']+)'|error: redeclaration of/,()=>`Declaraste dos veces el mismo nombre en el mismo bloque.`],[/error: '([^']+)' is private|error: '([^']+)' is a private member/,e=>`\`${e[1]??e[2]}\` es privado: solo se usa dentro de su clase.`],[/undefined (?:reference to|symbol:) [`']?([\w:]+)/,e=>`Se usa \`${e[1]}\`, pero nadie lo definió.`],[/error: /,()=>`El compilador no aceptó esa línea. Lee el mensaje original: dice qué esperaba.`],[/std::out_of_range/,()=>"`.at()` recibió una posición o clave que no existe."],[/terminate called after throwing an instance of '([^']+)'/,e=>`Una excepción \`${e[1]}\` salió del programa sin que nadie la atrapara.`],[/Segmentation fault|SIGSEGV|memory access out of bounds|unreachable/,()=>`El programa tocó memoria que no es suya: un índice fuera de rango o un puntero inválido.`]];function G(e,t){let n=t===`python`?[...e.matchAll(/File "[^"]*(?:solution\.py|<exec>)", line (\d+)/g)]:[...e.matchAll(/main\.cpp:(\d+):\d+: (?:fatal )?error/g)],r=t===`python`?n.at(-1):n[0];return r?Number(r[1]):null}function Ue(e,t){for(let[n,r]of t===`python`?Ve:He){let t=n.exec(e);if(t)return r(t)}return t===`python`?`El programa se detuvo con un error.`:`El programa se detuvo antes de terminar.`}var We=e=>e.replace(/\r\n/g,`
`).replace(/[ \t]+$/gm,``).replace(/\n+$/,``),Ge=``,Ke=`

if True:
    import sys as _bq
    _bq_value = eval(_bq.stdin.read())
    print("\\x1e" + repr(_bq_value), end="")
`,qe=`
#include <iostream>
#include <map>
#include <optional>
#include <set>
#include <string>
#include <string_view>
#include <type_traits>
#include <utility>
#include <vector>
namespace bq {
inline void show(bool v) { std::cout << (v ? "true" : "false"); }
inline void show(char v) { std::cout << "'" << v << "'"; }
inline void show(const char* v) { std::cout << '"' << v << '"'; }
inline void show(const std::string& v) { std::cout << '"' << v << '"'; }
inline void show(std::string_view v) { std::cout << '"' << v << '"'; }
template <class T> requires std::is_arithmetic_v<T> void show(T v) { std::cout << +v; }
template <class A, class B> void show(const std::pair<A, B>& p);
template <class T> void show(const std::optional<T>& o);
template <class T> requires requires(const T& t) { t.begin(); t.end(); }
void show(const T& items) {
  std::cout << '{';
  bool first = true;
  for (const auto& i : items) {
    if (!first) std::cout << ", ";
    first = false;
    using I = std::decay_t<decltype(i)>;
    if constexpr (std::is_same_v<I, bool>) show(static_cast<bool>(i)); else show(i);
  }
  std::cout << '}';
}
template <class A, class B> void show(const std::pair<A, B>& p) { show(p.first); std::cout << ": "; show(p.second); }
template <class T> void show(const std::optional<T>& o) { if (o) show(*o); else std::cout << "nullopt"; }
}
int main() {
  int bq_test = 0;
  std::cin >> bq_test;
  std::cin.ignore();
`;function Je(e,t,n){return n[0]?.kind===`call`?t===`python`?e+Ke:`${e}\n${qe}${n.map((e,t)=>`  if (bq_test == ${t}) { decltype(auto) v = (${e.input}); std::cout << '\\x1e'; bq::show(v); }\n`).join(``)}}\n`:e}var Ye=(e,t,n)=>e.kind===`io`?`${e.input}\n`:n===`python`?e.input:`${t}\n`;function Xe(e,t,n,r){return e.mistakes.find(({when:e})=>(!n||e.code||e.error)&&(!e.code||new RegExp(e.code,`m`).test(t))&&(!e.error||new RegExp(e.error,`m`).test(n))&&(!e.failed||e.failed.includes(r[0])&&e.failed.every(e=>r.includes(e))))}var Ze=`El programa no terminó a tiempo. Busca un bucle que nunca acaba o un trabajo que se repite de más.`;async function Qe(e,t,n){let r=(e,t={})=>({outcome:e,tests:[],...t}),i=e.rules.find(e=>new RegExp(e.regex,`m`).test(t)===e.forbid);if(i)return r(`rule_violation`,{message:i.message});let a=await n.run(e.language,Je(t,e.language,e.tests),e.tests.map((t,n)=>Ye(t,n,e.language)),e.timeoutMs);if(a.compileError!==void 0){let n=a.compileError;return r(`compile_error`,{message:Ue(n,e.language),line:G(n,e.language),raw:n,mistake:Xe(e,t,n,[])})}let o=[],s=a.runs.map((t,n)=>{let r=e.tests[n],i=t.stdout.lastIndexOf(Ge),a=We(r.kind===`call`?t.stdout.slice(i+1):t.stdout),s=!t.timedOut&&t.exitCode===0&&(r.kind===`io`||i>=0)&&a===We(r.expected);return s||o.push(n+1),{id:r.id,ok:s,hidden:r.hidden,input:r.hidden?``:r.input,expected:r.hidden?``:r.expected,actual:r.hidden||t.timedOut?``:a,printed:r.kind===`call`&&i>0?t.stdout.slice(0,i):``}});if(o.length===0)return r(`pass`,{tests:s});let c=a.runs.find(e=>e.timedOut||e.truncated||e.exitCode!==0),l=c?.stderr??``,u=/^(SyntaxError|IndentationError|TabError)/m.test(l);return r(c?c.timedOut?`timeout`:u?`compile_error`:`runtime_error`:`wrong_answer`,{tests:u?[]:s,message:c?c.timedOut?Ze:c.truncated?"El programa imprimió demasiado. ¿Hay un `print` dentro de un bucle que no termina?":Ue(l,e.language):void 0,line:c&&!c.timedOut?G(l,e.language):null,raw:l||void 0,mistake:Xe(e,t,l,o)})}async function $e(e,t,n){let r=e.stdin?`${e.stdin}\n`:``,[i,a]=await Promise.all([n.run(e.language,t,[r],e.timeoutMs),n.run(e.language,e.solution,[r],e.timeoutMs)]),o=We(a.runs[0]?.stdout??``),s=i.runs[0],c=i.compileError??(s&&s.exitCode!==0?s.stderr:``);if(c||s?.timedOut)return{outcome:s?.timedOut?`timeout`:i.compileError?`compile_error`:`runtime_error`,tests:[],message:s?.timedOut?Ze:Ue(c,e.language),line:G(c,e.language),raw:c};let l=We(s?.stdout??``),u=l===o,d=[{id:`t1`,ok:u,hidden:!1,input:e.stdin,expected:o,actual:l,printed:``}];return{outcome:u?`pass`:`wrong_answer`,tests:d}}async function et(e,t,n){if(e.type===`predict`){let r=We((await n.run(e.language,e.solution,[`${e.stdin}\n`],e.timeoutMs)).runs[0]?.stdout??``),i=We(t.trim()),a=i.replace(/\s+/g,` `)===r.trim().replace(/\s+/g,` `);return{outcome:a?`pass`:`wrong_answer`,tests:a?[{id:`t1`,ok:a,hidden:!1,input:``,expected:``,actual:i,printed:``,expected:r}]:[]}}if(e.type===`review`){let n=new Set(t.split(`,`).filter(Boolean).map(Number)),r=e.flaws.filter(e=>n.has(e.line)).length,i=n.size-r;if(r===e.flaws.length&&i===0)return{outcome:`pass`,tests:[]};let a=e.flaws.length-r;return{outcome:`wrong_answer`,tests:[],message:[a>0&&`Faltan ${a} por señalar.`,i>0&&`${i} de las líneas marcadas están bien.`].filter(Boolean).join(` `)}}return e.type===`complete`||e.type===`parsons`?$e(e,t,n):Qe(e,t,n)}function tt(e,t){let n=0;return e.replace(me,()=>t[n++]??``)}var nt=[1,2,4,8,16],rt=nt.length+1;function it(e,t,n){let r=t?Math.min(e+1,rt):1;return{box:r,due:r===rt?`9999-12-31`:W(n,nt[r-1])}}var K=`Byti`;function q(e,t,n){let r=n<12?`Buenos días`:n<19?`Buenas tardes`:`Buenas noches`;return t>=2?`${r}, ${e}. Llevas ${t} días seguidos, ¡no rompamos la racha!`:`${r}, ${e}. Elige un nivel y reparamos una máquina juntos.`}var J=(e,t,n)=>e===1?t:n,Y=[{id:`levels`,event:`level`,base:2,reward:30,scales:!0,text:e=>`Completa ${e} niveles`},{id:`clean`,event:`clean_exercise`,base:2,reward:20,scales:!0,text:e=>`Resuelve ${e} ejercicios sin pistas`},{id:`cards`,event:`card`,base:5,reward:25,scales:!1,text:e=>`Repasa ${e} tarjetas`},{id:`fix`,event:`fix`,base:1,reward:25,scales:!1,fromWorld:3,text:e=>`Arregla ${e} ${J(e,`bug`,`bugs`)}`},{id:`perfect`,event:`perfect_level`,base:1,reward:40,scales:!1,text:()=>`Consigue 3 estrellas en un nivel`},{id:`stars`,event:`star`,base:4,reward:30,scales:!0,text:e=>`Gana ${e} estrellas nuevas`}],at=[{id:`boss`,event:`boss`,base:1,reward:150,scales:!1,text:()=>`Vence a un jefe`},{id:`stars`,event:`star`,base:15,reward:120,scales:!0,text:e=>`Gana ${e} estrellas nuevas`},{id:`streak`,event:`streak_day`,base:5,reward:100,scales:!1,text:e=>`Juega ${e} días distintos`},{id:`other`,event:`other_language`,base:3,reward:120,scales:!1,text:e=>`Resuelve ${e} ejercicios en el lenguaje que menos usas`},{id:`cards`,event:`card`,base:30,reward:100,scales:!1,text:e=>`Repasa ${e} tarjetas`}],ot={daily:{id:`chest`,event:`claim`,reward:50},weekly:{id:`chest`,event:`claim`,reward:200}},st=(e,t)=>e.scales?e.base*(1+Math.floor(t/4)):e.base;function ct(e,t,n){let r=0x811c9dc5;for(let e of n)r=Math.imul(r^e.charCodeAt(0),16777619)>>>0;let i=Y.filter(n=>e>=(n.fromWorld??1)&&(n.event!==`card`||t)),a=[];for(;a.length<3;)r=Math.imul(r^r>>>15,0x85ebca6b)>>>0,a.push(...i.splice(r%i.length,1));return a}var lt={7:50,30:200,100:500,365:2e3};function ut(e,t){if(!e.lastDay||e.lastDay>=W(t,-1))return e;let{lastDay:n,freezes:r}=e;for(;r>0&&n<W(t,-1);)n=W(n,1),r--;return n>=W(t,-1)?{days:e.days,lastDay:n,freezes:r}:{days:0,lastDay:null,freezes:e.freezes}}function dt(e,t){let n=ut(e,t);if(n.lastDay===t)return{streak:n,coins:0};let r=n.days+1;return{streak:{...n,days:r,lastDay:t},coins:lt[r]??0}}var ft=/^[A-Za-z0-9_]{3,20}$/;function pt(e){return ft.test(e)?null:`El usuario debe tener 3 a 20 caracteres: letras, números o _.`}function mt(e){return e.length<8?`La contraseña necesita al menos 8 caracteres.`:e.length>128?`La contraseña no puede pasar de 128 caracteres.`:null}var ht={predict:.5,parsons:.5,complete:.8,write:1,fix:1,optimize:1.5,review:1.5,boss:5,project:10},gt=[0,1,1.25,1.5],_t=e=>Math.floor(100*1.1**(e-1)+1e-9);function vt(e,t,n){return Math.floor(20*1.12**(e-1)*ht[t]*gt[n]+1e-9)}function yt(e){let t=1,n=e;for(;n>=_t(t);)n-=_t(t++);return{level:t,into:n,needed:_t(t)}}function bt(e,t){return t===0?0:{normal:10,breather:20,boss:60}[e]+(t-1)*5}function xt(e){return 1+ +!e.hints+ +(!e.hints&&e.misses===0)}function St(e){let t=e+1;return t>=17?`architect`:t>=14?`senior`:t>=10?`mid`:t>=5?`junior`:`apprentice`}function Ct(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&`BYTES_PER_ELEMENT`in e&&e.BYTES_PER_ELEMENT===1}var X=e=>e?`"${e}" `:``,wt=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function Z(e,t=``){if(typeof e!=`number`)throw TypeError(X(t)+`expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(X(t)+`expected integer >= 0, got `+e);return e}function Tt(e,t=`outputLen`){if(Z(e,t),e>=2**29)throw RangeError(X(t)+`expected fewer than 2^29 bytes`);return e}function Et(e,t=``){if(typeof e!=`boolean`)throw TypeError(X(t)+`expected boolean, got type=`+typeof e);return e}function Dt(e,t,n=``){if(Ct(e)&&(t===void 0||e.length===t))return e;t!==void 0&&Z(t,`length`);let r=Ct(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=X(n)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)}function Ot(e){return Uint8Array.from(Dt(e))}function kt(e){if(typeof e!=`function`||typeof e.create!=`function`)throw TypeError(`expected hash wrapped by utils.createHasher`);if(Object.prototype.hasOwnProperty.call(e,`tupleMode`)&&e.tupleMode)throw TypeError(`expected a byte-stream hash`);if(Z(e.outputLen),Z(e.blockLen),e.outputLen<1||e.blockLen<1)throw Error(`hash blockLen / outputLen must be >= 1`)}var At=(e,t)=>{if(typeof e!=`object`||!e||Array.isArray(e)||Object.prototype.toString.call(e)!==`[object Object]`)throw TypeError(X(t===`object`?``:t)+`expected object, got type=`+typeof e)},jt=(e,t)=>{if(At(e,t),ArrayBuffer.isView(e))throw TypeError(`"${t}" expected object, got ArrayBuffer view`);if(wt(e,`__proto__`))throw TypeError(`"${t}.__proto__" is not allowed`)};function Q(e,t=!0){if(t!==!0&&t!==!1)throw TypeError(`"checkFinished" expected boolean, got type=`+typeof t);if(e.destroyed)throw Error(`hash was destroyed`);if(t&&e.finished)throw Error(`digest() was already called`)}function Mt(e,t){Dt(e,void 0,`output`);let n=t.outputLen;if(!(e.length>=n))throw RangeError(`"output" expected length >= `+n)}function Nt(e){return new Int32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4))}function $(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function Pt(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}var Ft=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function It(e){return e<<24&0xff000000|e<<8&0xff0000|e>>>8&65280|e>>>24&255}function Lt(e){for(let t=0;t<e.length;t++)e[t]=It(e[t]);return e}var Rt=Ft?e=>e:Lt;function zt(e){let t=globalThis;if(typeof t.scheduler?.yield==`function`){let n=t.scheduler.yield();return e&&n.catch(e),n}return new Promise(e=>t.setTimeout(e,0))}async function Bt(e,t,n,r){if(Z(e,`iters`),Z(t,`tick`),typeof n!=`function`)throw TypeError(`callback must be a function`);let i=Date.now();for(let a=0;a<e;a++){n(a);let e=Date.now()-i;e>=0&&e<t||(await zt(r),i=Date.now())}}function Vt(e){if(typeof e!=`string`)throw TypeError(`string expected`);let t=new TextEncoder().encode(e);try{return new Uint8Array(t)}finally{$(t)}}function Ht(e,t=``){return typeof e==`string`?Vt(e):Dt(e,void 0,t)}function Ut(e,t,n=`opts`,r=[]){jt(e,`defaults`),t!==void 0&&jt(t,n);let i=Object.assign(Object.create(null),e,t);if(t===void 0)return i;let a=Object.getPrototypeOf(t);if((a===Object.prototype||a===null)&&Object.getOwnPropertyNames(t).length===Object.keys(t).length)return i;for(let n of r.concat(Object.keys(e)))if(wt(t,n))Object.prototype.propertyIsEnumerable.call(t,n)||(i[n]=t[n]);else if(n in t){for(let e=a;e!==null;e=Object.getPrototypeOf(e))if(wt(e,n)){if(e===Object.prototype)break;throw TypeError(`"${n}" option must be an own property`)}}return i}function Wt(e,t){try{return Tt(e.outputLen),e.update(t).digest()}catch(t){throw e.destroy(),t}}function Gt(e){let t;try{return t=new Uint8Array(Tt(e.outputLen)),e.digestInto(t),t}catch(n){throw t&&$(t),e.destroy(),n}}function Kt(e,t,n){let r=t(void 0);return e.outputLen=r.outputLen,e.blockLen=r.blockLen,e.canXOF=r.canXOF,e.create=e=>t(e),n&&Object.assign(e,n),Object.freeze(e)}function qt(e,t){return Kt((t,n)=>{let r=e(n);try{return r.update(t).digest()}catch(e){throw r.destroy(),e}},e,t)}var Jt=class{oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(e,t){if(kt(e),Dt(t,void 0,`key`),this.iHash=e.create(),typeof this.iHash.update!=`function`)throw Error(`expected Hash instance`);this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),i,a;try{if(t.length>n){let n=e.create();try{i=new Uint8Array(Tt(n.outputLen)),n.update(t).digestInto(i)}finally{n.destroy()}}r.set(i??t);for(let e=0;e<r.length;e++)r[e]^=54;this.iHash.update(r),this.oHash=a=e.create();for(let e=0;e<r.length;e++)r[e]^=106;a.update(r)}catch(e){throw this.iHash.destroy(),a?.destroy(),e}finally{$(r),i&&$(i)}}update(e){return Q(this),this.iHash.update(e),this}digestInto(e){Q(this),Mt(e,this),this.finished=!0;let t=e.subarray(0,this.outputLen);this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){return Q(this),Gt(this)}_cloneInto(e){let t=e;e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:n,iHash:r,finished:i,destroyed:a,blockLen:o,outputLen:s,canXOF:c}=this;return e=e,e.finished=i,e.destroyed=a,e.blockLen=o,e.outputLen=s,e.canXOF=c,e.oHash=n._cloneInto(t?.oHash),e.iHash=r._cloneInto(t?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Yt=(()=>{let e=((e,t,n)=>Wt(new Jt(e,t),n));return e.create=(e,t)=>new Jt(e,t),e})(),Xt=e=>e/2**32|0,Zt=e=>e>>>0;function Qt(e,t,n,r){let i=Xt(n),a=Zt(n);e.setUint32(t,r?a:i,r),e.setUint32(t+4,r?i:a,r)}var $t=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,r){Z(e,`blockLen`),Z(t,`outputLen`),Z(n,`padOffset`),Et(r,`isLE`),this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(e),this.view=Pt(this.buffer)}update(e){Q(this),Dt(e);let{view:t,buffer:n,blockLen:r}=this,i=e.length,a=!1;for(let o=0;o<i;){let s=Math.min(r-this.pos,i-o);if(s===r){if(i-o<2*r&&e.byteLength-o>=r){n.set(i===r?e:e.subarray(o,o+r)),this.process(t,0),n.fill(0),o+=r,a=!0;continue}let s=Pt(e);for(;r<=i-o;o+=r)this.process(s,o);a=!0}else n.set(o===0&&s===i?e:e.subarray(o,o+s),this.pos),this.pos+=s,o+=s,this.pos===r&&(this.process(t,0),this.pos=0,a=!0)}return this.length+=e.length,a&&this.roundClean(),this}digestInto(e){Q(this),Mt(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:r,isLE:i}=this,{pos:a}=this;t[a++]=128,t.fill(0,a),this.padOffset>r-a&&(this.process(n,0),t.fill(0)),Qt(n,r-8,this.length*8,i),this.process(n,0),this.roundClean();let o=this.outputLen,s=o/4,c=this.get();if(o%4||s>c.length)throw Error(`invalid outputLen`);for(let t=0,n=0;t<s;t++,n+=4){let r=c[t];i?(e[n]=r,e[n+1]=r>>>8,e[n+2]=r>>>16,e[n+3]=r>>>24):(e[n]=r>>>24,e[n+1]=r>>>16,e[n+2]=r>>>8,e[n+3]=r)}}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:t,length:n,finished:r,destroyed:i,pos:a}=this;return e.destroyed=i,e.finished=r,e.length=n,e.pos=a,a&&e.buffer.set(t),e}clone(){return this._cloneInto()}};function en(e,t,n){let r=0;for(let n=2,i=0;i<e.length;n++){let a=2;for(;n%a;)a++;if(a===n){let a=t(n)%1*2**32|0;e[i++]=a,r=(r<<5)-r+a|0}}if(r!==n)throw Error(`invalid SHA2 constants`);return e}var tn=en(new Uint32Array(8),Math.sqrt,-0x5a65adff),nn=en(new Int32Array(64),Math.cbrt,-366505483),rn=new Int32Array(new ArrayBuffer(64));function an(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=0,d=0;for(let e=0;e<64;e+=2){let f=e&15,p=t[f];if(e>=16){let e=t[f+1&15],n=t[f+14&15];p=(p+((e>>>7|e<<25)^(e>>>18|e<<14)^e>>>3)|0)+(t[f+9&15]+((n>>>17|n<<15)^(n>>>19|n<<13)^n>>>10)|0)|0,t[f]=p}u=((l+nn[e]|0)+p|0)+(c^o&(s^c))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,d=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^i&(n^r))|0,l=c,c=s,s=o,o=a+u|0,a=i,i=r,r=n,n=u+d|0;let m=e+1&15,h=t[m];if(e>=16){let e=t[m+1&15],n=t[m+14&15];h=(h+((e>>>7|e<<25)^(e>>>18|e<<14)^e>>>3)|0)+(t[m+9&15]+((n>>>17|n<<15)^(n>>>19|n<<13)^n>>>10)|0)|0,t[m]=h}u=((l+nn[e+1]|0)+h|0)+(c^o&(s^c))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,d=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^i&(n^r))|0,l=c,c=s,s=o,o=a+u|0,a=i,i=r,r=n,n=u+d|0}e[0]=n+e[0]|0,e[1]=r+e[1]|0,e[2]=i+e[2]|0,e[3]=a+e[3]|0,e[4]=o+e[4]|0,e[5]=s+e[5]|0,e[6]=c+e[6]|0,e[7]=l+e[7]|0}var on=class extends $t{S;constructor(e,t){super(64,e,8,!1);let n=new Int32Array(8);n.set(t),this.S=n}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,t){for(let n=0;n<16;n++,t+=4)rn[n]=e.getInt32(t,!1);an(this.S,rn)}roundClean(){for(let e=0;e<16;e++)rn[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},sn=class extends on{constructor(){super(32,tn)}},cn=Rt,ln=qt(()=>new sn);function un(e,t,n,r){let i=Ht(e,`password`);try{let e=Ht(t,`salt`);try{let t=r??new Uint8Array(n),{iHash:a,oHash:o,outputLen:s}=Yt.create(ln,i),c=new Uint8Array(s),l=new Uint8Array(4),u=Pt(l),d=a._cloneInto().update(e),f=o._cloneInto();a._cloneInto,o._cloneInto;for(let e=1,r=0;r<n;e++,r+=s){let n=t.subarray(r,r+s);u.setInt32(0,e,!1),d._cloneInto(f).update(l).digestInto(c),o._cloneInto(f).update(c).digestInto(c),n.set(c.subarray(0,n.length))}return a.destroy(),o.destroy(),d.destroy(),f.destroy(),$(c),t}finally{typeof t==`string`&&$(e)}}finally{typeof e==`string`&&$(i)}}var dn=0x40000800;function fn(e,t,n,r,i){let a=r,o=r+16*i,s=t+(2*i-1)*16,c=e[s],l=e[s+1],u=e[s+2],d=e[s+3],f=e[s+4],p=e[s+5],m=e[s+6],h=e[s+7],g=e[s+8],_=e[s+9],v=e[s+10],y=e[s+11],b=e[s+12],x=e[s+13],ee=e[s+14],te=e[s+15];for(let r=0;r<2*i;r++){c^=e[t],l^=e[t+1],u^=e[t+2],d^=e[t+3],f^=e[t+4],p^=e[t+5],m^=e[t+6],h^=e[t+7],g^=e[t+8],_^=e[t+9],v^=e[t+10],y^=e[t+11],b^=e[t+12],x^=e[t+13],ee^=e[t+14],te^=e[t+15],t+=16;let i=c,s=l,S=u,C=d,w=f,T=p,ne=m,E=h,D=g,O=_,k=v,A=y,j=b,M=x,N=ee,P=te;for(let e=0;e<4;e++){{let e=i+j|0;w^=e<<7|e>>>25}{let e=w+i|0;D^=e<<9|e>>>23}{let e=D+w|0;j^=e<<13|e>>>19}{let e=j+D|0;i^=e<<18|e>>>14}{let e=T+s|0;O^=e<<7|e>>>25}{let e=O+T|0;M^=e<<9|e>>>23}{let e=M+O|0;s^=e<<13|e>>>19}{let e=s+M|0;T^=e<<18|e>>>14}{let e=k+ne|0;N^=e<<7|e>>>25}{let e=N+k|0;S^=e<<9|e>>>23}{let e=S+N|0;ne^=e<<13|e>>>19}{let e=ne+S|0;k^=e<<18|e>>>14}{let e=P+A|0;C^=e<<7|e>>>25}{let e=C+P|0;E^=e<<9|e>>>23}{let e=E+C|0;A^=e<<13|e>>>19}{let e=A+E|0;P^=e<<18|e>>>14}{let e=i+C|0;s^=e<<7|e>>>25}{let e=s+i|0;S^=e<<9|e>>>23}{let e=S+s|0;C^=e<<13|e>>>19}{let e=C+S|0;i^=e<<18|e>>>14}{let e=T+w|0;ne^=e<<7|e>>>25}{let e=ne+T|0;E^=e<<9|e>>>23}{let e=E+ne|0;w^=e<<13|e>>>19}{let e=w+E|0;T^=e<<18|e>>>14}{let e=k+O|0;A^=e<<7|e>>>25}{let e=A+k|0;D^=e<<9|e>>>23}{let e=D+A|0;O^=e<<13|e>>>19}{let e=O+D|0;k^=e<<18|e>>>14}{let e=P+N|0;j^=e<<7|e>>>25}{let e=j+P|0;M^=e<<9|e>>>23}{let e=M+j|0;N^=e<<13|e>>>19}{let e=N+M|0;P^=e<<18|e>>>14}}let F=r&1?o:a;c=c+i|0,n[F]=c,l=l+s|0,n[F+1]=l,u=u+S|0,n[F+2]=u,d=d+C|0,n[F+3]=d,f=f+w|0,n[F+4]=f,p=p+T|0,n[F+5]=p,m=m+ne|0,n[F+6]=m,h=h+E|0,n[F+7]=h,g=g+D|0,n[F+8]=g,_=_+O|0,n[F+9]=_,v=v+k|0,n[F+10]=v,y=y+A|0,n[F+11]=y,b=b+j|0,n[F+12]=b,x=x+M|0,n[F+13]=x,ee=ee+N|0,n[F+14]=ee,te=te+P|0,n[F+15]=te,r&1?o+=16:a+=16}}function pn(e,t,n){let{N:r,r:i,p:a,dkLen:o,asyncTick:s,maxmem:c,onProgress:l}=Ut({dkLen:32,asyncTick:10,maxmem:dn},n,`opts`,[`N`,`r`,`p`,`onProgress`]);if(Z(r,`N`),Z(i,`r`),Z(a,`p`),Z(o,`dkLen`),Z(s,`asyncTick`),Z(c,`maxmem`),l!==void 0&&typeof l!=`function`)throw TypeError(`"onProgress" must be a function`);if(i<1)throw Error(`"r" expected integer >= 1`);let u=128*i,d=u/4,f=2**32;if(r<=1||r&r-1||r>f)throw Error(`"N" expected a power of 2, and 2^1 <= N <= 2^32`);if(a<1||a>(f-1)*32/u)throw Error(`"p" expected integer 1..((2^32 - 1) * 32) / (128 * r)`);if(o<1||o>(f-1)*32)throw RangeError(`"dkLen" expected integer 1..(2^32 - 1) * 32`);Tt(o,`dkLen`);let p=u*(r+a+1);if(p>c)throw RangeError(`"maxmem" limit was hit: memUsed(128*r*(N+p+1))=`+p+`, maxmem=`+c);if(o>c)throw RangeError(`"maxmem" limit was hit: dkLen=`+o+`, maxmem=`+c);let m=Ht(e,`password`);typeof t!=`string`&&Dt(t,void 0,`salt`);let h=typeof e==`string`?m:Ot(m),g,_,v;try{let e=new Uint8Array(u*a);g=e,un(h,t,e.length,e),_=new Int32Array(d*r),v=new Int32Array(d)}catch(e){throw $(h),g&&$(g),e}let y=Nt(g),b;if(l){let e=2*r*a,t=Math.max(Math.floor(e/1e4),1),n=0;b=()=>{if(n++,l&&(!(n%t)||n===e))try{l(n/e)}catch(e){throw $(g,_,v,h),e}}}return{N:r,r:i,p:a,dkLen:o,blockSize32:d,V:_,B32:y,B:g,tmp:v,pwd:h,blockMixCb:b,asyncTick:s}}function mn(e,t,n,r,i){try{return un(e,n,t)}finally{$(n,r,i,e)}}async function hn(e,t,n){let{N:r,r:i,p:a,dkLen:o,blockSize32:s,V:c,B32:l,B:u,tmp:d,pwd:f,blockMixCb:p,asyncTick:m}=pn(e,t,n),h=()=>$(u,c,d,f);cn(l);let g=r-1;for(let e=0;e<a;e++){let t=s*e;for(let e=0;e<s;e++)c[e]=l[t+e];let n=0;await Bt(r-1,m,()=>{fn(c,n,c,n+=s,i),p&&p()},h),fn(c,(r-1)*s,l,t,i),p&&p();let a=l,o=t,u=d,f=0;await Bt(r,m,()=>{let e=((a[o+s-16]&g)>>>0)*s;for(let t=0;t<s;t+=8){let n=o+t,r=e+t;a[n]^=c[r],a[n+1]^=c[r+1],a[n+2]^=c[r+2],a[n+3]^=c[r+3],a[n+4]^=c[r+4],a[n+5]^=c[r+5],a[n+6]^=c[r+6],a[n+7]^=c[r+7]}fn(a,o,u,f,i);let t=a;a=u,u=t;let n=o;o=f,f=n,p&&p()},h)}return cn(l),mn(f,o,u,c,d)}var gn={N:16384,r:8,p:1},_n=64,vn=e=>btoa(String.fromCharCode(...e)),yn=e=>Uint8Array.from(atob(e),e=>e.charCodeAt(0));async function bn(e){let t=crypto.getRandomValues(new Uint8Array(16)),n=await hn(e,t,{...gn,dkLen:_n});return[`scrypt`,gn.N,gn.r,gn.p,vn(t),vn(n)].join(`$`)}async function xn(e,t){let[n,r,i,a,o,s]=t.split(`$`);if(n!==`scrypt`||!o||!s)return!1;let c=yn(s);return(await hn(e,yn(o),{N:Number(r),r:Number(i),p:Number(a),dkLen:c.length})).reduce((e,t,n)=>e|t^c[n],0)===0}var Sn=`remembered_user_id`,Cn=[`python`,`cpp`];function wn(e){if(e!==`python`&&e!==`cpp`)throw new B(`Lenguaje no soportado.`)}function Tn(e){let t=e;if(!t||typeof t.username!=`string`||typeof t.password!=`string`||typeof t.remember!=`boolean`)throw new B(`Datos de acceso incompletos.`)}var En=3,Dn=3,On=1e5,kn=2e7,An=`bytequest-backup-1`,jn=new Set([`write`,`fix`,`optimize`,`boss`,`project`]),Mn=e=>e.split(`.`).slice(1,3).join(`.`),Nn=(e,t=On)=>typeof e==`string`&&e.length<=t;function Pn({repo:e,content:t,runner:n,tutor:r,clock:i=()=>new Date,random:a=Math.random}){let o=null,s=null,c=null,l=()=>Re(i()),u=()=>{if(o===null)throw new B(`Tu sesión terminó. Vuelve a entrar.`);return o},d=(t,n)=>{o=t,s=null,e.setState(Sn,n?String(t):null);let r=e.getUser(t);if(!r)throw new B(`La cuenta ya no existe.`);return{user:r,settings:e.getSettings(t)}},f=t=>e.getSettings(t).freeMode,p=n=>Math.max(...Cn.map(r=>Math.max(0,...t.beaten(r,e.getStars(n,r))))),m=t=>{let n=e.getProfile(t),r=ut(n.streak,l());r!==n.streak&&e.setStreak(t,r);let{level:i,into:a,needed:o}=yt(n.xpTotal),{daily:s,weekly:c}=g(t);return{xpTotal:n.xpTotal,level:i,xpInLevel:a,xpForNext:o,rank:St(p(t)),coins:n.coins,streakDays:r.days,streakFreezes:r.freezes,activeLanguage:n.activeLanguage,dueCards:e.dueCards(t,l()).length,claimable:[...s,...c].filter(e=>!e.claimed&&e.progress>=e.goal).length}},h=t=>{let n=l(),r=ze(n),i=p(t)+1,a=(n,r)=>{let a=`${n}-${r}-`,o=e.missions(t,a);if(o.length>0)return o;let s=n===`daily`?ct(i,e.countCards(t,1)>=5,`${t}-${r}`):at,c=Be(W(r,n===`daily`?1:7)),l=(r,i,o,s)=>e.addMission(t,{id:`${a}${r}`,kind:n,template_id:i,goal:o,reward_coins:s,expires_at:c});return s.forEach((e,t)=>l(t+1,e.id,st(e,i),e.reward)),l(9,ot[n].id,s.length,ot[n].reward),e.missions(t,a)};return{daily:a(`daily`,n),weekly:a(`weekly`,r)}},g=e=>{let{daily:t,weekly:n}=h(e),r=e=>{let t=(e.kind===`daily`?Y:at).find(t=>t.id===e.template_id);return{id:e.id,kind:e.kind,text:t?.text(e.goal)??`Cobra todas las misiones`,goal:e.goal,progress:e.progress,reward:e.reward_coins,claimed:e.claimed===1,chest:e.template_id===`chest`}};return{daily:t.map(r),weekly:n.map(r),dailyEnds:t[0].expires_at,weeklyEnds:n[0].expires_at}},_=(t,n,r=1)=>{let{daily:i,weekly:a}=h(t);for(let o of[...i,...a])(o.kind===`daily`?Y:at).find(e=>e.id===o.template_id)?.event===n&&e.progressMission(t,o.id,r)},v=t=>{let{streak:n}=e.getProfile(t),r=dt(n,l());return r.streak.lastDay!==n.lastDay&&(e.setStreak(t,r.streak),r.coins>0&&e.reward(t,0,r.coins),_(t,`streak_day`)),r.streak.days},y=(n,r,i)=>{let a=t.level(r.language,r.world,r.level),o=z(r.world,r.level),s=e.getStars(n,r.language).get(o)??0,c=[...i.misses.values()].reduce((e,t)=>e+t,0),l=xt({hints:i.hints,misses:c}),u=Math.max(s,l),d=e=>e===0?0:a.exercises.reduce((t,n)=>t+vt(r.world,n.type,e),0),f=d(u)-d(s),p=bt(a.kind,u)-bt(a.kind,s),m=yt(e.getProfile(n).xpTotal).level;e.saveStars(n,r.language,o,l),e.reward(n,f,p),_(n,`level`),u>s&&_(n,`star`,u-s),l===3&&_(n,`perfect_level`),a.kind===`boss`&&_(n,`boss`);let h=v(n),g=yt(e.getProfile(n).xpTotal).level;return{stars:l,bestStars:u,xp:f,coins:p,leveledUpTo:g>m?g:null,streakDays:h,worldBeaten:a.kind===`boss`&&s===0}},b=(e,t)=>({key:e,passed:new Set,misses:new Map,hints:!1,lives:t?En:null}),x=(n,r,i,a)=>{let o=`${r}.${z(i,a)}`;if(s?.key===o)return s;let c=e.getStars(n,r),l=f(n),u=t.worlds(r,c,l).find(e=>e.world===i)?.unlocked,d=t.worldMap(r,i,c,l).levels[a-1]?.status;if(!u||!d||d===`locked`||d===`soon`)throw new B(`Ese nivel sigue cerrado.`);return s=b(o,t.level(r,i,a).kind===`boss`),s},ee=e=>{let n;try{n=t.exerciseFile(e.exercise_id)}catch{return null}let r={id:e.id,exerciseId:n.id,language:n.language,where:`${t.worldTitle(n.world)}, nivel ${n.level}`,box:e.box},i=n.mistakes.find(t=>t.id===e.mistake_id);if(i)return{...r,title:i.title,code:``,question:`${n.prompt}\n**¿Por qué falla y cómo se arregla?**`,answer:i.why,fix:i.fix,solution:``};let a={predict:`¿Qué imprime este código?`,review:`¿Qué líneas tienen un problema y por qué?`};return{...r,title:n.title,code:a[n.type]?n.solution:``,question:a[n.type]??`${n.prompt}\n**¿Cómo lo resolverías?**`,answer:n.type===`review`?n.flaws.map(e=>`Línea ${e.line}: ${e.reason}`).join(`
`):n.explanation,fix:``,solution:a[n.type]?``:n.solution}};return{"auth:register":async t=>{Tn(t);let n=t.username.trim(),r=pt(n)??mt(t.password);if(r)throw new B(r);let i=e.createUser(n,await bn(t.password));return d(i.id,t.remember)},"auth:login":async t=>{Tn(t);let n=e.findUserByName(t.username.trim());c??=bn(`timing-equalizer`);let r=await xn(t.password,n?.password_hash??await c);if(!n||!r)throw new B(`Usuario o contraseña incorrectos.`);return d(n.id,t.remember)},"auth:restore":()=>{let t=Number(e.getState(Sn));return!Number.isInteger(t)||t<=0||!e.getUser(t)?null:d(t,!0)},"auth:logout":()=>{o=null,s=null,e.setState(Sn,null)},"settings:update":t=>{if(typeof t!=`object`||!t)throw new B(`Ajustes inválidos.`);return e.updateSettings(u(),t)},"profile:get":()=>m(u()),"profile:setLanguage":t=>{wn(t);let n=u();return e.setLanguage(n,t),m(n)},"profile:greeting":()=>{let t=u(),{streak:n}=e.getProfile(t);return q(e.getUser(t)?.username??``,ut(n,l()).days,i().getHours())},"content:worlds":n=>{wn(n);let r=u();return t.worlds(n,e.getStars(r,n),f(r))},"content:worldMap":(n,r)=>{if(wn(n),!Number.isInteger(r))throw new B(`Mundo inválido.`);let i=u();return t.worldMap(n,r,e.getStars(i,n),f(i))},"level:start":(n,r,i)=>{if(wn(n),!Number.isInteger(r)||!Number.isInteger(i))throw new B(`Nivel inválido.`);let a=u();s=null;let{lives:o}=x(a,n,r,i),c=t.level(n,r,i);return{id:z(r,i),index:i,world:r,language:n,title:c.title,kind:c.kind,theory:c.theory,example:c.example,exampleInput:c.exampleInput,exercises:c.exercises.map(n=>t.toPublic(n,e.getUnlockedHintCount(a,n.id))),lives:o}},"code:run":async(e,t,r)=>{if(wn(e),u(),!Nn(t)||!Nn(r))throw new B(`Ese código es demasiado largo.`);let{compileError:i,runs:a}=await n.run(e,t,[r],5e3),o=a[0],s=i??(o.exitCode!==0&&!o.timedOut?o.stderr:null);return{stdout:o?.stdout??``,error:o?.timedOut?`El programa no terminó en 5 segundos.`:o?.truncated?`El programa imprimió demasiado y lo detuve.`:s===null?null:Ue(s,e),raw:s,line:s===null?null:G(s,e)}},"exercise:submit":async(r,i)=>{let a=u();if(!Nn(r,40))throw new B(`Ejercicio inválido.`);if(!Nn(i))throw new B(`Esa respuesta es demasiado larga.`);let o=t.exerciseFile(r),c=x(a,o.language,o.world,o.level),d=await et(o,i,n),f=d.outcome===`pass`,p=f?null:d.mistake?.id??(jn.has(o.type)?null:`answer`);e.logAttempt(a,{exerciseId:r,language:o.language,code:i,outcome:d.outcome,mistakeId:p,hints:e.getUnlockedHintCount(a,r)}),p&&e.failCard(a,r,p,W(l(),1));let m=(c.misses.get(r)??0)+ +!f,h=f||m>=Dn,g={...d,solutionIn:Math.max(0,Dn-m),lives:c.lives,restarted:!1,...h&&{solution:o.solution,explanation:o.type===`review`?o.flaws.map(e=>`Línea ${e.line}: ${e.reason}`).join(`
`):o.explanation}};if(!f)return c.misses.set(r,m),c.lives!==null&&--c.lives===0?(s=b(c.key,!0),{...g,lives:En,restarted:!0}):{...g,lives:c.lives};if(!c.passed.has(r)){c.passed.add(r),e.addActivity(a,l(),`solved`),o.type===`fix`&&_(a,`fix`),c.hints||_(a,`clean_exercise`);let t=e.attemptStats(a).perLanguage,n=e=>t.find(t=>t.language===e)?.n??0,i=o.language===`python`?`cpp`:`python`;n(o.language)<=n(i)&&_(a,`other_language`)}return t.level(o.language,o.world,o.level).exercises.every(e=>c.passed.has(e.id))&&(g.reward=y(a,o,c),s=null),g},"hints:buy":(n,r)=>{let i=u();if(!Nn(n,40))throw new B(`Ejercicio inválido.`);let{hints:a}=t.exerciseFile(n),{coins:o}=e.buyHint(i,n,r,a.length);return s?.key.endsWith(Mn(n))&&(s.hints=!0),{level:r,text:a[r-1],coins:o}},"missions:get":()=>g(u()),"missions:claim":t=>{let n=u(),r=h(n),i=[...r.daily,...r.weekly].find(e=>e.id===t);if(!i||i.claimed||i.progress<i.goal)throw new B(`Esa misión todavía no se puede cobrar.`);if(e.claimMission(n,i.id),e.reward(n,0,i.reward_coins),i.template_id!==`chest`){let t=r[i.kind].find(e=>e.template_id===`chest`);t&&e.progressMission(n,t.id,1)}else if(i.kind===`weekly`||a()<.1){let{streak:t}=e.getProfile(n);e.setStreak(n,{...t,freezes:Math.min(2,t.freezes+1)})}return e.getProfile(n).coins},"review:due":()=>e.dueCards(u(),l()).map(ee).filter(e=>e!==null),"review:answer":(t,n)=>{let r=u(),i=e.getCard(r,t);if(!i||i.due_date>l())throw new B(`Esa tarjeta ya no toca hoy.`);let{box:a,due:o}=it(i.box,n===!0,l());e.moveCard(i.id,a,o),_(r,`card`),e.addActivity(r,l(),`reviewed`)===5&&v(r)},"shop:freeze":()=>{let t=u(),{coins:n,streak:r}=e.getProfile(t);if(r.freezes>=2)throw new B(`Ya tienes 2 congeladores, el máximo.`);if(n<100)throw new B(`Te faltan ${100-n} monedas para un congelador.`);return e.reward(t,0,-100),e.setStreak(t,{...r,freezes:r.freezes+1}),m(t)},"profile:stats":()=>{let n=u(),{total:r,passed:i,mistakes:a}=e.attemptStats(n);return{days:e.activitySince(n,W(l(),-83)),languages:Cn.map(r=>{let i=[...e.getStars(n,r).values()];return{language:r,levels:i.length,total:t.total(r),stars:i.reduce((e,t)=>e+t,0)}}),accuracy:r>0?i/r:null,attempts:r,mastered:e.countCards(n,rt),mistakes:a.flatMap(e=>{let t=ee({id:0,box:1,...e});return t?[{title:t.title,times:e.n}]:[]})}},"content:grimoire":n=>{wn(n);let r=u();return t.grimoire(n,e.getStars(r,n),f(r))},"progress:export":()=>JSON.stringify({format:An,day:l(),data:e.dump(u())}),"progress:import":t=>{let n=u(),r=null;try{r=Nn(t,kn)?JSON.parse(t):null}catch{}if(r?.format!==An||!r.data)throw new B(`Ese archivo no es un respaldo de ByteQuest.`);return s=null,e.load(n,r.data),m(n)},"tutor:status":()=>r.status(),"tutor:ask":(e,n,i)=>{if(u(),!Nn(e,40)||!Nn(n)||!Nn(i))throw new B(`Pregunta inválida.`);return r.ask(t.exerciseFile(e),n,i)},"system:toolchains":()=>n.toolchains()}}function Fn(e){return new Worker(new URL(`clang.worker-5AdL2deO.js`,import.meta.url).href,{type:`module`,name:e?.name})}function In(e){return new Worker(new URL(`program.worker-D_RepxmM.js`,import.meta.url).href,{type:`module`,name:e?.name})}function Ln(e){return new Worker(new URL(`python.worker-BGNYpJJ2.js`,import.meta.url).href,{type:`module`,name:e?.name})}var Rn={stdout:``,stderr:``,exitCode:1,timedOut:!0,truncated:!1},zn=`No pude descargar el intérprete. Revisa la conexión y prueba otra vez.`,Bn=`Este programa usa hilos, y una página web no puede crearlos. Hazlo en la app de Windows, o activa el modo libre en Ajustes para seguir con otro nivel.`,Vn=class{make;notice;onNotice;worker=null;ready=Promise.resolve();constructor(e,t,n){this.make=e,this.notice=t,this.onNotice=n}reply(e){return new Promise((t,n)=>{e.onmessage=({data:e})=>t(e),e.onerror=e=>n(Error(e.message))})}start(){if(this.worker)return this.ready;let e=new this.make({name:new URL(`./`,document.baseURI).href});return this.worker=e,this.notice&&this.onNotice(this.notice),this.ready=this.reply(e).then(({failed:e})=>{if(e)throw Error(e)}).catch(e=>{throw console.error(e),this.stop(),new B(zn)}).finally(()=>this.onNotice(null)),this.ready}stop(){this.worker?.terminate(),this.worker=null}async ask(e,t){await this.start();let n=this.worker,r,i=new Promise(e=>{r=setTimeout(()=>e(null),t)}),a=this.reply(n);n.postMessage(e);try{let e=await Promise.race([a,i]);return e===null&&this.stop(),e}finally{clearTimeout(r)}}},Hn=class{python;clang;programs=new Map;queue=Promise.resolve();constructor(e){this.python=new Vn(Ln,`Preparando Python (14 MB la primera vez)…`,e),this.clang=new Vn(Fn,`Descargando el compilador de C++ (25 MB la primera vez)…`,e)}async toolchains(){return[{language:`python`,ready:!0,detail:`Dentro de esta página`},{language:`cpp`,ready:!0,detail:`Dentro de esta página. Los programas con hilos necesitan la app de Windows.`}]}run(e,t,n,r){let i=this.queue.then(()=>e===`python`?this.runPython(t,n,r):this.runCpp(t,n,r));return this.queue=i.catch(()=>{}),i}async runPython(e,t,n){let r=[];for(let i of t){let t=await this.python.ask({source:e,stdin:i},n);if(t?.run?.stderr.includes(`can't start new thread`))throw new B(Bn);r.push(t?.run?{...t.run,timedOut:!1}:Rn)}return{runs:r}}async runCpp(e,t,n){let r=this.programs.get(e);if(!r){let t=await this.clang.ask(e,6e4);if(t?.threads)throw new B(Bn);if(!t?.program)return{compileError:t?.compileError??`error: el compilador no respondió`,runs:[]};r=t.program,this.programs.set(e,r),this.programs.size>12&&this.programs.delete([...this.programs.keys()][0])}let i=[];for(let e of t){let t=new In;i.push(await new Promise(i=>{let a=setTimeout(()=>i(Rn),n);t.onmessage=({data:e})=>{clearTimeout(a),i(e.run?{...e.run,timedOut:!1}:Rn)},t.postMessage({program:r,stdin:e})})),t.terminate()}return{runs:i}}};function Un(e){e.run(`PRAGMA foreign_keys = ON`);let t=e=>{try{return e()}catch(e){throw e instanceof Error&&e.message.startsWith(`UNIQUE constraint`)&&Object.assign(e,{code:`SQLITE_CONSTRAINT_UNIQUE`}),e}},n=(n,r)=>t(()=>{let t=e.prepare(n);try{t.bind(r);let e=[];for(;t.step();)e.push(t.getAsObject());return e}finally{t.free()}});return{prepare:t=>({all:(...e)=>n(t,e),get:(...e)=>n(t,e)[0],run:(...r)=>(n(t,r),{changes:e.getRowsModified(),lastInsertRowid:n(`SELECT last_insert_rowid() AS id`,[])[0].id})}),exec:t=>e.run(t),pragma:(e,t)=>{let r=n(`PRAGMA ${e}`,[]);return t?.simple?Object.values(r[0]??{})[0]:r},transaction:t=>(...n)=>{e.run(`BEGIN`);try{let r=t(...n);return e.run(`COMMIT`),r}catch(t){throw e.run(`ROLLBACK`),t}}}}var Wn=`bytequest`;function Gn(e){return new Promise((t,n)=>{let r=indexedDB.open(Wn,1);r.onupgradeneeded=()=>r.result.createObjectStore(`files`),r.onsuccess=()=>t(r.result.transaction(`files`,e).objectStore(`files`)),r.onerror=()=>n(r.error)})}var Kn=e=>new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error)}),qn=async()=>Kn((await Gn(`readonly`)).get(`db`)),Jn=async e=>{await Kn((await Gn(`readwrite`)).put(e,`db`))},Yn=`modulepreload`,Xn=function(e,t){return new URL(e,t).href},Zn={},Qn={},$n=function(e){return e.pathname.endsWith(`.css`)},er=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},tr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Xn(t,n);let r=s(t),i=$n(r);return er(Zn,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Qn[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Yn,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Qn[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Qn[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},nr=400,rr=Object.assign({"../../content/cpp/w01.md":u,"../../content/cpp/w02.md":d,"../../content/cpp/w03.md":f,"../../content/cpp/w04.md":p,"../../content/cpp/w05.md":m,"../../content/cpp/w06.md":h,"../../content/cpp/w07.md":g,"../../content/cpp/w08.md":_,"../../content/cpp/w09.md":v,"../../content/cpp/w10.md":y,"../../content/cpp/w11.md":b,"../../content/cpp/w12.md":x,"../../content/cpp/w13.md":ee,"../../content/cpp/w14.md":te,"../../content/cpp/w15.md":S,"../../content/cpp/w16.md":C,"../../content/cpp/w17.md":w,"../../content/python/w01.md":T,"../../content/python/w02.md":ne,"../../content/python/w03.md":E,"../../content/python/w04.md":D,"../../content/python/w05.md":O,"../../content/python/w06.md":k,"../../content/python/w07.md":A,"../../content/python/w08.md":j,"../../content/python/w09.md":M,"../../content/python/w10.md":N,"../../content/python/w11.md":P,"../../content/python/w12.md":F,"../../content/python/w13.md":re,"../../content/python/w14.md":ie,"../../content/python/w15.md":ae,"../../content/python/w16.md":oe,"../../content/python/w17.md":se,"../../content/worlds.json":I});function ir(e,t=`notice`){let n=document.getElementById(t);if(!e)return n?.remove();n??=document.body.appendChild(Object.assign(document.createElement(`div`),{id:t})),n.setAttribute(`role`,`status`),n.textContent=e}function ar(){return navigator.locks?new Promise(e=>{navigator.locks.request(`bytequest`,{ifAvailable:!0},t=>(e(t!==null),t?new Promise(()=>{}):void 0))}):Promise.resolve(!0)}async function or(){if(!await ar()){ir(`ByteQuest ya está abierto en otra pestaña. Sigue allí, o ciérrala y recarga esta.`,`alone`);return}let[e,t]=await Promise.all([(0,ce.default)({locateFile:()=>le}),qn().catch(()=>void 0)]),n=new e.Database(t),r=Un(n);Oe(r);let i,a=()=>{clearTimeout(i),i=void 0;let e=n.export();n.run(`PRAGMA foreign_keys = ON`),Jn(e).catch(()=>ir(`Este navegador no deja guardar el progreso. Al cerrar la página se perderá.`))};document.addEventListener(`visibilitychange`,()=>document.hidden&&i&&a());let o=Pn({repo:new Ie(r),content:new V(e=>rr[`../../content/${e}`]??null),runner:new Hn(ir),tutor:{status:async()=>null,ask:async()=>{throw new B(`El tutor solo está en la app de Windows.`)}}});window.api=Object.fromEntries(we.map(e=>[e,async(...t)=>{try{return structuredClone(await o[e](...t))}catch(t){throw t instanceof B?t:(console.error(e,t),Error(`Algo se rompió en la máquina. Recarga la página.`,{cause:t}))}finally{e!==`code:run`&&(i??=setTimeout(a,nr))}}])),await tr(()=>import(`./main-NMITp0Zd.js`).then(e=>e.t),__vite__mapDeps([0,1]),import.meta.url)}or();export{W as a,H as c,o as d,s as f,tt as i,je as l,K as n,Re as o,l as p,nt as r,ze as s,tr as t,ke as u};