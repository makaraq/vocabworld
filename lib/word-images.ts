// Flashcard illustrations, keyed by vocabulary id. The art is language-neutral,
// so one image serves a word in every language. Files live in
// public/word-images/<id>.webp (transparent, trimmed, long side 640px). Listing
// ids here, rather than probing the URL, means a word without art never fires
// a 404.
const WORD_IMAGE_IDS = new Set<number>([
  // Greetings (topic 1): every word. "catch you later" (2712) and "see you
  // soon" (2715) had no art and were unlinked from the topic (topic_id null).
  2682, // hello
  2683, // good morning
  2684, // good evening
  2685, // good night
  2686, // my name is Alex
  2687, // what is your name?
  2688, // nice to meet you
  2689, // how are you?
  2690, // I'm fine, thank you
  2692, // please
  2693, // thank you
  2694, // yes
  2695, // no
  2696, // okay
  2697, // sure
  2698, // you're welcome
  2699, // excuse me
  2700, // sorry
  2701, // no problem
  2702, // welcome
  2703, // come in
  2704, // how do you do?
  2705, // pleasure to meet you
  2708, // what's up?
  2709, // long time no see
  2710, // how's it going?
  2711, // glad to see you
  2713, // bye
  2714, // goodbye
  2716, // talk to you later
  2717, // have a good evening

  // Numbers (topic 2): every word. Cardinals 1-20 show the numeral over that
  // many dots; ordinals mark their place in a row of ten. All share one crop
  // frame so the numerals stay the same size from card to card.
  2718, 2719, 2720, 2721, 2722, 2723, 2724, 2725, 2726, 2727, // zero – nine
  2728, 2729, 2730, 2731, 2732, 2733, 2734, 2735, 2736, 2737, // ten – nineteen
  2738, 2739, 2740, 2741, 2742, 2743, 2744, 2745, // twenty – ninety
  2746, // one hundred
  2747, // number
  2748, 2749, 2750, // many, few, several
  2751, 2752, // all, none
  2753, 2754, // more, less
  2755, 2756, 2757, 2758, 2759, 2760, 2761, 2762, 2763, 2764, // first – tenth

  // Time (topic 3): every word. Weekdays mark their place in a Monday-first
  // week; months show their number. Winter's snowflake and the morning and
  // evening clouds were recoloured from navy, which vanished on dark cards.
  2765, 2766, 2767, 2768, // hour, minute, second, o'clock
  2769, 2770, 2771, 2772, // morning, afternoon, evening, night
  2773, 2774, 2775, // today, tomorrow, yesterday
  2776, 2777, 2778, 2779, // now, later, early, late
  2780, 2781, 2782, 2783, 2784, 2785, 2786, // Monday – Sunday
  2787, 2788, 2789, 2790, 2791, 2792, 2793, 2794, 2795, 2796, 2797, 2798, // January – December
  2799, 2800, 2801, 2802, // day, week, month, year
  2803, 2804, 2805, 2806, // spring, summer, autumn, winter
  2807, 2808, 2809, 2810, // birthday, holiday, weekend, weekday

  // Emergency (topic 7): every word. The second copies of emergency, help,
  // safe and earthquake (466, 450, 459, 445) were unlinked from the topic
  // (topic_id null); they keep their art in case they come back.
  399, 400, 401, 402, 403, 404, 405, 406, 407, // basic safety words: danger – caution
  408, 409, 410, 411, 412, 413, 414, 415, 416, // people involved: police – victim
  417, 418, 419, 420, 421, 422, 423, 424, 425, // places & locations: hospital – street
  426, 427, 428, 429, 430, 431, 432, 433, 434, 435, // common emergency objects & equipment: first aid kit – life jacket
  436, 437, 438, 439, 440, 441, 442, 443, 444, 445, 446, 447, // natural disaster & danger words: fire – explosion
  448, 449, 450, 451, 452, 453, 454, 455, 456, 457, // actions & verbs: call – protect
  458, 459, 460, 461, 462, 463, 464, 465, 466, // safety qualities & conditions: dangerous – emergency
  467, 468, 469, 470, 471, 472, 473, 474, 475, // useful phrases: Call the police! – Is everyone okay?

  // Directions (topic 4): every word. The 20 diagrams share one crop frame so
  // near/far keep their distances; "turn" is the left and right turn arrows on
  // one stem (it shipped identical to "turn right"), and the navy roads in
  // crossroads, at the corner, follow the road and across from are slate.
  2811, 2812, 2813, 2814, 2815, 2816, // basic direction words: left, right, straight, turn, stop, go
  2817, 2818, 2819, 2820, 2821, 2822, 2823, 2824, 2825, 2826, // asking and giving directions: go straight ahead – follow the road
  2827, 2828, 2829, 2830, 2831, // asking and giving directions: crossroads – how do I get to downtown?
  2832, 2833, 2834, 2835, 2836, 2837, 2838, 2839, 2840, // places for transportation: bus stop – terminal
  2841, 2842, 2843, 2844, 2845, 2846, 2847, 2848, 2849, 2850, // common transport types: bus – ferry
  2851, // common transport types: boat
  2852, 2853, 2854, 2855, 2856, 2857, 2858, 2859, 2860, 2861, // travel-related words: ticket – route
  2862, 2863, // travel-related words: stopover, destination
  2864, 2865, 2866, 2867, 2868, 2869, 2870, // helpful phrases for transport: how much is the fare? – how long does it take?

  // Travel (topic 18): every word. ticket, luggage, map and schedule reuse the
  // Directions art for the same words (separate ids, same drawing).
  1064, 1065, 1066, 1067, 1068, 1069, 1070, 1071, 1072, 1073, // transportation & travel essentials: ticket – schedule
  1074, 1075, 1076, 1077, 1078, 1079, 1080, 1081, 1082, 1083, // accommodations: hotel – reservation
  1084, 1085, 1086, 1087, 1088, 1089, 1090, 1091, 1092, 1093, // tourist attractions & locations: beach – square
  1094, 1095, 1096, 1097, 1098, 1099, 1100, 1101, 1102, 1103, // travel activities: sightseeing – cycling
  1104, 1105, 1106, 1107, 1108, // common phrases: Where is the hotel? – What time does the tour start?

  // Shopping (topic 5): every word; market reuses the Travel art.
  2871, 2872, 2873, 2874, 2875, 2876, 2877, 2878, 2879, 2880, // basic shopping words: shop – buy
  2881, // basic shopping words: sell
  2882, 2883, 2884, 2885, 2886, 2887, 2888, 2889, 2890, 2891, // items and transactions: product – wallet
  2892, // items and transactions: bag
  2893, 2894, 2895, 2896, 2897, 2898, 2899, 2900, // types of shops: supermarket – department store
  2901, 2902, 2903, 2904, 2905, 2906, 2907, 2908, 2909, 2910, // money-related vocabulary: currency – cost
  2911, // money-related vocabulary: value
  2912, 2913, 2914, 2915, 2916, 2917, 2918, 2919, 2920, 2921, // useful & advanced phrases: how much is this? – I don't have change
  2922, 2923, 2924, 2925, 2926, 2927, 2928, // useful & advanced phrases: can you lower the price? – is this on sale?

  // Food (topic 6): every word. Its kitchen and table words are reused by Home.
  251, 252, 253, 254, 255, 256, 257, 258, 259, 260, // basic food & drink words: food – tea
  261, 262, 263, 264, // basic food & drink words: coffee, soda, milkshake, smoothie
  265, 266, 267, 268, 269, 270, 271, 272, 273, 274, // grains & starches: bread – quinoa
  275, 276, 277, 278, 279, 280, 281, 282, 283, 284, // meats & protein: chicken – tofu
  285, 286, 287, // meats & protein: beans, lentils, nuts
  288, 289, 290, 291, 292, 293, 294, 295, 296, 297, // fruits: apple – pineapple
  298, 299, 300, 301, 302, // fruits: mango, peach, cherry, pear, kiwi
  303, 305, 306, 307, 308, 309, 310, 311, 312, 313, // vegetables: tomato – garlic
  314, 315, 316, 317, // vegetables: mushroom, zucchini, cabbage, peas
  318, 319, 320, 321, 322, 323, 324, 325, 326, 327, // spices & condiments: salt – vinegar
  328, 329, 330, 331, // spices & condiments: mustard, ketchup, mayonnaise, soy sauce
  336, 338, 339, 340, 341, 342, // drinks & beverages: milk, wine, beer, cocktail, lemonade, hot chocolate
  343, 344, 345, 346, 347, 348, 349, 350, 351, 352, // desserts & sweets: cake – tart
  353, 354, 355, 356, 357, 358, 359, 360, 361, 362, // restaurant & kitchen items: restaurant – bowl
  363, 364, 365, 366, 367, 368, 369, 370, 371, 372, // restaurant & kitchen items: napkin – oven
  373, 374, 375, // restaurant & kitchen items: refrigerator, pan, pot
  376, 377, 378, 379, 380, 381, 382, 383, 384, 385, // food qualities & types: fresh – raw
  386, 387, 388, 389, // food qualities & types: healthy, tasty, delicious, burnt
  390, 391, 392, 393, 394, 395, 396, 397, 398, // useful phrases: I'm hungry – Is service included?

  // Home (topic 9): every word. room and bed reuse the Travel art; kitchen,
  // chair, table, the appliances and the tableware reuse Food's.
  563, 564, 565, 566, 567, 568, 569, 570, 571, 572, // rooms & areas: house – garden
  573, 574, 575, 576, // rooms & areas: balcony, garage, attic, basement
  577, 578, 579, 580, 581, 582, 583, 584, 585, 586, // furniture: bed – cupboard
  587, 588, 589, 590, 591, // furniture: shelf, dresser, stool, bench, cabinet
  592, 593, 594, 595, 596, 597, 598, 599, 600, 601, // household appliances & electronics: refrigerator – iron
  602, 603, 604, 605, 606, // household appliances & electronics: fan, heater, air conditioner, lamp, light
  607, 608, 609, 610, 611, 612, 613, 614, 615, 616, // kitchen items & utensils: plate – kettle
  617, 618, 619, 620, 621, // kitchen items & utensils: blender, cutting board, ladle, spatula, mug
  622, 623, 624, 625, 626, 627, 628, 629, 630, 631, // cleaning & maintenance: broom – garbage bag
  632, 633, 634, // cleaning & maintenance: recycling, dust, cloth
  635, 636, 637, 638, 639, 640, 641, 642, 643, 644, // other household items: door – clock
  645, 646, 647, // other household items: picture, book, plant
  648, 649, 650, 651, 652, 653, 654, // useful phrases: Where is the bathroom? – Please bring me a blanket

  // Health & Body Parts (topic 8): every word. The two "cough" rows are the
  // illness and the action, with a picture each; doctor, nurse, hospital,
  // clinic, "Call an ambulance" and "I am injured" reuse the Emergency art.
  476, 477, 478, 479, 480, 481, 482, 483, 484, 485, // basic body parts: head – teeth
  486, 487, 488, 489, 490, 491, 492, 493, 494, 495, // basic body parts: tongue – chest
  496, 497, 498, 499, 500, 501, 502, 503, // basic body parts: back, stomach, waist, hip, leg, knee, foot, toe
  504, 505, 506, 507, 508, 510, 511, 512, 513, // internal organs: brain – spleen
  514, 515, 516, 517, 518, 519, 520, 521, 522, 523, // health & medical vocabulary: doctor – appointment
  524, 525, 526, 527, 528, 529, 530, 531, 532, 533, // health & medical vocabulary: checkup – allergy
  534, 535, 536, 537, 538, 539, 540, 541, 542, 543, // actions & conditions: breathe – break
  544, 545, // actions & conditions: stretch, exercise
  546, 547, 548, 549, 550, 551, 552, 553, 554, // adjectives for health: healthy – contagious
  555, 556, 557, 558, 559, 560, 561, 562, // useful phrases: I feel sick – I am injured

  // Personal Style (topic 10): every word. wallet and "Do you have this in
  // another color?" reuse the Shopping art, backpack the Travel art.
  655, 656, 657, 658, 659, 660, 661, 662, 663, 664, // basic clothing: shirt – skirt
  665, 666, 667, 668, 669, 670, 671, 672, 673, 674, // basic clothing: jeans – gloves
  675, 676, 677, 678, 679, 680, 681, 682, // basic clothing: hat – heels
  683, 684, 685, 686, 687, 688, 689, 690, 691, 692, // accessories: watch – sunglasses
  693, 694, 695, 696, 697, 698, 699, 700, 701, // materials & features: cotton – fabric
  702, 703, 704, 705, 706, 707, 708, 709, 710, 711, // styles & descriptions: fashion – colorful
  712, 713, 714, 715, // styles & descriptions: plain – patterned
  716, 717, 718, 719, 720, // useful phrases: What size is this? – This is too loose.

  // Weather & Nature (topic 11): every word. river and lake reuse the Places
  // Around Town art, mountain the Travel art, storm and lightning the
  // Emergency art, and the seasons the Time art, with "fall" (752) as autumn.
  721, 722, 723, 724, 725, 726, 727, 728, 729, 730, // basic weather terms: weather – fog
  731, 732, 733, 734, // basic weather terms: sun – thunder
  735, 736, 737, 738, 739, 740, 741, 742, 743, 744, // types of weather: hot – stormy
  745, 746, 747, 748, // types of weather: foggy – wet
  749, 750, 751, 752, 753, 754, // seasons: spring – season
  755, 756, 757, 758, 759, 760, 761, 762, 763, 764, // weather changes: clear – breeze
  765, // weather changes: gust
  766, 767, 768, 769, 770, // useful phrases: What's the weather like today? – The temperature is dropping.
  1152, 1153, 1154, 1155, 1156, 1157, 1158, 1159, 1160, 1161, // landforms & landscapes: mountain – island
  1162, 1163, 1164, 1165, 1166, 1167, 1168, 1169, 1170, 1171, // water & bodies of water: river – coast
  1172, 1173, 1174, 1175, 1176, 1177, 1178, 1179, 1180, 1181, // plants & vegetation: tree – moss
  1192, 1193, 1194, 1195, 1196, // useful phrases: The mountain is tall. – Look at that beautiful tree.

  // Places Around Town (topic 17): every word. Half the topic reuses art from
  // earlier topics: the hospital, clinic, police and fire stations from
  // Emergency, the shops from Shopping, café and restaurant from Food, garden
  // from Home, and the stations, streets and sights from Directions and Travel.
  1009, 1010, 1011, 1012, 1013, 1014, 1015, 1016, 1017, 1018, // public buildings: school – art gallery
  1019, 1020, 1021, 1022, 1023, 1024, 1025, 1026, 1027, 1028, // shops & markets: supermarket – hardware store
  1029, 1030, 1031, 1032, 1033, 1034, 1035, 1036, 1037, 1038, // parks & recreation: park – sports center
  1039, 1040, 1041, 1042, 1043, 1044, 1045, 1046, 1047, 1048, // transportation & streets: bus stop – crossing
  1049, 1050, 1051, 1052, 1053, 1054, 1055, 1057, 1058, // other places: church – fountain
  1059, 1060, 1061, 1062, 1063, // useful phrases: Where is the library? – Can you show me the way to the train station?
  // Family (topic 12): every word.
  771, 772, 773, 774, 775, 776, 777, 778, 779, 780, 781, // immediate family: family – siblings
  782, 783, 784, 785, 786, 787, 788, 789, 790, 791, 792, // extended family: grandmother – relative
  793, 794, 795, 796, 797, 798, 799, 800, 801, 802, 803, 804, 805, 806, 807, // partners & marriage: husband – ex-wife
  808, 809, 810, 811, 812, 813, 814, 815, 816, 817, 818, // other relationships: friend – host
  819, 820, 821, 822, 823, // useful phrases: This is my family. – He is my cousin.
  // Professions (topic 25): every word. Doctors, shops and stations reuse earlier art.
  1585, 1586, 1587, 1588, 1589, 1590, 1591, 1592, 1593, 1594, 1595, 1596,
  1597, 1598, 1599, 1600, 1601, 1602, 1603, 1604, 1605, 1606, 1607, 1608,
  1609, 1610, 1611, 1612, 1613, 1614, 1615, 1616, 1617, 1618, 1619, 1620,
  1621, 1622, 1623, 1624, 1625, 1626, 1627, 1628, 1629, 1630, 1631, 1632,
  1633, 1634, 1635, 1636, 1637, 1638, 1639, 1640, 1641, 1642, 1643, 1644,
  1645, 1646, 1647, 1648, 1649, 1650, 1651, 1652, 1653, 1654, 1655, 1656,
  1657, 1658, 1659, 1660, 1661, 1662, 1663, 1664, 1665, 1666, 1667, 1668,
  1669, 1670, 1671,
  // Education (topic 26): every word. Books, the desk and the people reuse earlier art.
  1672, 1673, 1674, 1675, 1676, 1677, 1678, 1679, 1680, 1681, 1682, 1683,
  1684, 1685, 1686, 1687, 1688, 1689, 1690, 1691, 1692, 1693, 1694, 1695,
  1696, 1697, 1698, 1699, 1700, 1701, 1702, 1703, 1704, 1705, 1706, 1707,
  1708, 1709, 1710, 1711, 1712, 1713, 1714, 1715, 1716, 1717, 1718, 1719,
  1720, 1721, 1722, 1723, 1724, 1725, 1726, 1727, 1728, 1729, 1730, 1731,
  1732, 1733, 1734, 1735, 1736, 1737, 1738, 1739, 1740, 1741, 1742, 1743,
  1744, 1745, 1746, 1747, 1748, 1749, 1750, 1751, 1752, 1753, 1754, 1755,
  1756,
  // History & Culture (topic 34): every word. Reuses the Education subjects, the theatre from Places.
  2211, 2212, 2213, 2214, 2215, 2216, 2217, 2218, 2219, 2220, 2221, 2222,
  2223, 2224, 2225, 2226, 2227, 2228, 2229, 2230, 2231, 2232, 2233, 2234,
  2235, 2236, 2237, 2238, 2239, 2240, 2241, 2242, 2243, 2244, 2245, 2246,
  2247, 2248, 2249, 2250, 2251, 2252, 2253, 2254, 2255, 2256, 2257, 2258,
  2259, 2260, 2261, 2262, 2263, 2264, 2265, 2266, 2267, 2268,
  // Science (topic 32): every word.
  2066, 2067, 2068, 2069, 2070, 2071, 2072, 2073, 2074, 2075, 2076, 2077,
  2078, 2079, 2080, 2081, 2082, 2083, 2084, 2085, 2086, 2087, 2088, 2089,
  2090, 2091, 2092, 2093, 2094, 2095, 2096, 2097, 2098, 2099, 2100, 2101,
  2102, 2103, 2104, 2105, 2106, 2107, 2108, 2109, 2110, 2111, 2112, 2113,
  2114, 2115, 2116, 2117, 2118, 2119, 2120, 2121, 2122, 2123, 2124, 2125,
  2126, 2127, 2128, 2129, 2130, 2131, 2132, 2133, 2134,
  // Technology & Gadgets (topic 24): every word.
  1498, 1499, 1500, 1501, 1502, 1503, 1504, 1505, 1506, 1507, 1508, 1509,
  1510, 1511, 1512, 1513, 1514, 1515, 1516, 1517, 1518, 1519, 1520, 1521,
  1522, 1523, 1524, 1525, 1526, 1527, 1528, 1529, 1530, 1531, 1532, 1533,
  1534, 1535, 1536, 1537, 1538, 1539, 1540, 1541, 1542, 1543, 1544, 1545,
  1546, 1547, 1548, 1549, 1550, 1551, 1552, 1553, 1554, 1555, 1556, 1557,
  1558, 1559, 1560, 1561, 1562, 1563, 1564, 1565, 1566, 1567, 1568, 1569,
  1570, 1571, 1572, 1573, 1574, 1575, 1576, 1577, 1578, 1579, 1580, 1581,
  1582, 1583, 1584,
  // Arts & Entertainment (topic 23): every word.
  1399, 1400, 1401, 1402, 1403, 1404, 1405, 1406, 1407, 1408, 1409, 1410,
  1411, 1412, 1413, 1414, 1415, 1416, 1417, 1418, 1419, 1420, 1421, 1422,
  1423, 1424, 1425, 1426, 1427, 1428, 1429, 1430, 1431, 1432, 1433, 1434,
  1435, 1436, 1437, 1438, 1439, 1440, 1441, 1442, 1443, 1444, 1445, 1446,
  1447, 1448, 1449, 1450, 1451, 1452, 1453, 1454, 1455, 1456, 1457, 1458,
  1459, 1460, 1461, 1462, 1463, 1464, 1465, 1466, 1467, 1468, 1469, 1470,
  1471, 1472, 1473, 1474, 1475, 1476, 1477, 1478, 1479, 1480, 1481, 1482,
  1483, 1484, 1485, 1486, 1487, 1488, 1489, 1490, 1491, 1492, 1493, 1494,
  1495, 1496, 1497,
  // Mathematics & Geometry (topic 33): every word. The digits reuse Numbers; square and cube each have a number and a shape picture.
  2135, 2136, 2137, 2138, 2139, 2140, 2141, 2142, 2143, 2144, 2145, 2146,
  2147, 2148, 2149, 2150, 2151, 2152, 2153, 2154, 2155, 2156, 2157, 2158,
  2159, 2160, 2161, 2162, 2163, 2164, 2165, 2166, 2167, 2168, 2169, 2170,
  2171, 2172, 2173, 2174, 2175, 2176, 2177, 2178, 2179, 2180, 2181, 2182,
  2183, 2184, 2185, 2186, 2187, 2188, 2189, 2190, 2191, 2192, 2193, 2194,
  2195, 2196, 2197, 2198, 2199, 2200, 2201, 2202, 2203, 2204, 2205, 2206,
  2207, 2208, 2209, 2210,
  // Colors & Shapes (topic 19): every word. square is the Mathematics shape, plain the Personal Style fabric.
  1109, 1110, 1111, 1112, 1113, 1114, 1115, 1116, 1117, 1118, 1119, 1120,
  1121, 1122, 1123, 1124, 1125, 1126, 1127, 1128, 1129, 1130, 1131, 1132,
  1133, 1134, 1135, 1136, 1137, 1138, 1139, 1140, 1141, 1142, 1143, 1144,
  1145, 1146, 1147, 1148, 1149, 1150, 1151,
  // Emotions & Feelings (topic 13): every word.
  824, 825, 826, 827, 828, 829, 830, 831, 832, 833, 834, 835,
  836, 837, 838, 839, 840, 841, 842, 843, 844, 845, 846, 847,
  848, 849, 850, 851, 852, 853, 854, 855, 856, 857, 858, 859,
  860, 861, 862, 863, 864, 865, 866, 867, 868, 869, 870,
  // Personality & Character (topic 14): every word. Feelings already in Emotions reuse its art.
  871, 872, 873, 874, 875, 876, 877, 878, 879, 880, 881, 882,
  883, 884, 885, 886, 887, 888, 889, 890, 891, 892, 893, 894,
  895, 896, 897, 898, 899, 900, 901, 902, 903, 904, 905, 906,
  907, 908, 909, 910, 911, 912, 913, 914,
  // Actions (topic 21): every word. write, read, study, work, answer, teach, learn and solve reuse Work & School; fall is the Health fall.
  1197, 1198, 1199, 1200, 1201, 1202, 1203, 1204, 1205, 1206, 1207, 1208,
  1209, 1210, 1211, 1212, 1213, 1214, 1215, 1216, 1217, 1218, 1219, 1220,
  1221, 1222, 1223, 1224, 1225, 1226, 1227, 1228, 1229, 1230, 1231, 1232,
  1233, 1234, 1235, 1236, 1237, 1238, 1239, 1240, 1241, 1242, 1243, 1244,
  1245, 1246, 1247, 1248, 1249, 1250, 1251, 1252, 1253, 1254, 1255, 1256,
  1257, 1258, 1259, 1260, 1261, 1262, 1263, 1264, 1265, 1266, 1267, 1268,
  // Hobbies (topic 15): every word.
  915, 916, 917, 918, 919, 920, 921, 922, 923, 924, 925, 926,
  927, 928, 929, 930, 931, 932, 933, 934, 935, 936, 937, 938,
  939, 940, 941, 942, 943, 944, 945, 946, 947, 948, 949, 950,
  951, 952, 953, 954, 955, 956, 957, 958, 959, 960, 961,
  // Sports & Fitness (topic 16): every word. The sports shared with Hobbies reuse its art.
  962, 963, 964, 965, 966, 967, 968, 969, 970, 971, 972, 973,
  974, 975, 976, 977, 978, 979, 980, 981, 982, 983, 984, 985,
  986, 987, 988, 989, 990, 991, 992, 993, 994, 995, 996, 997,
  998, 999, 1000, 1001, 1002, 1003, 1004, 1005, 1006, 1007, 1008,
  // Adjectives (topic 22): every word. Most feelings and traits reuse Emotions and Personality; right and wrong are drawn tick and cross; old has a person and a thing.
  1269, 1270, 1271, 1272, 1273, 1274, 1275, 1276, 1277, 1278, 1279, 1280,
  1281, 1282, 1283, 1284, 1285, 1286, 1287, 1288, 1289, 1290, 1291, 1292,
  1293, 1294, 1295, 1296, 1297, 1298, 1299, 1300, 1301, 1302, 1303, 1304,
  1305, 1306, 1307, 1308, 1309, 1310, 1311, 1312, 1313, 1314, 1315, 1316,
  1317, 1318, 1319, 1320, 1321, 1322, 1323, 1324, 1325, 1326, 1327, 1328,
  1329, 1330, 1331, 1332, 1333, 1334, 1335, 1336, 1337, 1338, 1339, 1340,
  1341, 1342, 1343, 1344, 1345, 1346, 1347, 1348, 1349, 1350, 1351, 1352,
  1353, 1354, 1355, 1356, 1357, 1358, 1359, 1360, 1361, 1362, 1363, 1364,
  1365, 1366, 1367, 1368, 1369, 1370, 1371, 1372, 1373, 1374, 1375, 1376,
  1377, 1378, 1379, 1380, 1381, 1382, 1383, 1384, 1385, 1386, 1387, 1388,
  1389, 1390, 1391, 1392, 1393, 1394, 1395, 1396, 1397, 1398,
  // Common Collocations (topic 30): every word. best friend and classmate are the Family art.
  1983, 1984, 1985, 1986, 1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994,
  1995, 1996, 1997, 1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006,
  2007, 2008, 2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018,
  2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030,
  2031, 2032, 2033, 2034, 2035, 2036, 2037,
  // Modern Expressions (topic 31): every word. Greetings and slang for the same thing share one picture (hey, yo, hi, sup; awesome, dope, nice…).
  2038, 2039, 2040, 2041, 2042, 2043, 2044, 2045, 2046, 2047, 2048, 2049,
  2050, 2051, 2052, 2053, 2054, 2055, 2056, 2057, 2058, 2059, 2060, 2061,
  2062, 2063, 2064, 2065,
  // Example Sentences (topic 45): every phrase. The shop, food and direction phrases reuse those topics' art; I agree., I don't agree., I think so., I don't think so. and Take care. are further down.
  6078, 6079, 6082, 6084, 6086, 6093, 6099, 6100, 6101, 6105, 6106, 6109,
  6110, 6112, 6114, 6115, 6116, 6117, 6118, 6119, 6124, 6125, 6127, 6130,
  6131, 6132, 6134, 6149, 6152, 6153, 6156, 6167, 6172, 6174, 6178, 6179,
  6181, 6185, 6189, 6190, 6195, 6198, 6208, 6209, 6213, 6215, 6220, 6222,
  6225, 6228, 6229, 6232, 6237, 6241, 6244, 6245, 6246, 6247, 6248, 6255,
  6257, 6262, 6263, 6264, 6269, 6270, 6271, 6278, 6281, 6287, 6294, 6297,
  6303, 6310, 6311, 6320, 6321, 6322, 6325, 6329, 6336, 6337,
  // Verbs (topic 41): the verbs drawn in Actions and Work & School, and twelve drawn for their verb meaning (train, store, season, land, park, track, monitor, stream, tie, value, change, document). Verbs whose earlier art is the noun (report, rain, iron…) got their own art further down.
  2929, 2930, 2931, 2934, 2935, 2938, 2939, 2940, 2941, 2943, 2944, 2948,
  2949, 2950, 2951, 2954, 2967, 2984, 2988, 2992, 2994, 2995, 2997, 2999,
  3000, 3001, 3002, 3003, 3004, 3007, 3009, 3019, 3024, 3029, 3030, 3036,
  3037, 3038, 3040, 3042, 3043, 3045, 3052, 3053, 3058, 3062, 3063, 3067,
  3082, 3084, 3101, 3103, 3104, 3107, 3112, 3113, 3120, 3121, 3125, 3160,
  3163, 3164, 3165, 3173, 3177, 3178, 3179, 3183, 3184, 3185, 3186, 3188,
  3189, 3190, 3195, 3196, 3201, 3202, 3209, 3211, 3212, 3214, 3215, 3216,
  3219, 3230, 3231, 3239, 3240, 3246, 3260, 3261, 3262, 3270, 3277, 3282,
  3283, 3284, 3298, 3318, 3327, 3330, 3331, 3333, 3334, 3335, 3339, 3340,
  3341, 3343, 3355, 3357, 3359, 3360, 3373,
  // Daily Language (topic 42): first the phrases already drawn elsewhere (thank you, feel happy, go shopping…).
  4220, 4267, 4268, 4269, 4536, 4603, 4686, 4687, 4688, 4694, 4729, 4735,
  4739, 4743, 4745, 4853, 4905, 4909, 4930, 4949, 4950,
  // Essential Words (topic 43): first the counting words drawn in Numbers (one, many, all…) and no. "may" is the verb here, not the month; it is drawn further down with the other grammar words.
  5749, 5752, 5758, 5762, 5764, 5766, 5770, 6061,
  // Mythology & Fantasy (topic 37): every word but staff, forest and cave. tradition, ritual and ancient are the History art, temple the Places art, mountain the Travel art.
  2383, 2384, 2385, 2386, 2387, 2388, 2389, 2390, 2391, 2392, 2393, 2394,
  2395, 2396, 2397, 2398, 2399, 2400, 2401, 2402, 2403, 2404, 2405, 2406,
  2407, 2408, 2409, 2410, 2411, 2412, 2413, 2414, 2415, 2416, 2417, 2418,
  2419, 2420, 2421, 2422, 2423, 2424, 2425, 2426, 2427, 2428, 2429, 2430,
  2431, 2432, 2433, 2434, 2435, 2436, 2437, 2438, 2440, 2441, 2442, 2443,
  2444, 2445, 2446, 2448, 2450, 2451, 2452, 2453, 2454, 2455, 2456, 2457,
  2458, 2459, 2460, 2461, 2462, 2463, 2464, 2465, 2466, 2467, 2468, 2469,
  2470, 2471, 2472, 2473, 2474, 2475, 2476,
  // Cultural Integration (topic 40): the closing phrases, respect, cultural exchange and communication style so far.
  2621, 2656, 2660, 2674, 2675, 2676, 2677, 2678, 2679, 2680, 2681,
  // Verbs (topic 41): more verbs, from the "last 300" batch.
  2932, 2933, 2936, 2937, 2942, 2945, 2946, 2947, 2952, 2953, 2955, 2956,
  2957, 2958, 2959, 2960, 2961, 2962, 2963, 2964, 2965, 2966, 2968, 2969,
  2970, 2971, 2972, 2973, 2974, 2976, 2977, 2978, 2979, 2980, 2982, 2983,
  2985, 2986, 2987, 2989, 2990, 2991, 2993, 2996, 2998, 3005, 3010, 3012,
  3013, 3020, 3022, 3026, 3028, 3031, 3032, 3033, 3034, 3035, 3039, 3041,
  3044, 3048, 3049, 3050, 3051, 3057, 3061, 3064, 3066, 3071, 3077, 3078,
  3080, 3081, 3086, 3090, 3091, 3092, 3099, 3100, 3105, 3108, 3109, 3111,
  3115, 3117, 3118, 3122, 3124, 3126, 3127, 3128, 3129, 3130, 3131, 3133,
  3135, 3137, 3139, 3141, 3149, 3162, 3167, 3168, 3169, 3170, 3171, 3172,
  3174, 3181, 3182, 3199, 3205, 3206, 3224, 3233, 3237, 3241, 3243, 3245,
  3247, 3248, 3250, 3251, 3253, 3254, 3274, 3285, 3294, 3295, 3296, 3297,
  3299, 3300, 3304, 3336, 3337, 3342, 3344, 3347, 3348, 3353, 3356, 3363,
  3370,
  // Daily Language (topic 42): come back, wake up, lie down and keep trying, from the "last 300" batch.
  4173, 4174, 4178, 4773,
  // Politics & Law (topic 35): every word. cabinet, bill and sentence are drawn in their government and court meanings; lawyer and civil rights reuse earlier art.
  2269, 2270, 2271, 2272, 2273, 2274, 2275, 2276, 2277, 2278, 2279, 2280,
  2281, 2282, 2283, 2284, 2285, 2286, 2287, 2288, 2289, 2290, 2291, 2292,
  2293, 2294, 2295, 2296, 2297, 2298, 2299, 2300, 2301, 2302, 2303, 2304,
  2305, 2306, 2307, 2308, 2309, 2310, 2311, 2312, 2313, 2314, 2315, 2316,
  2317, 2318, 2319, 2320, 2321, 2322, 2323, 2324, 2325, 2326, 2327, 2328,
  2329, 2330, 2331, 2332,
  // Religion & Philosophy (topic 36): every word. belief, ritual and ceremony are the History art, justice and freedom the Politics art.
  2333, 2334, 2335, 2336, 2337, 2338, 2339, 2340, 2341, 2342, 2343, 2344,
  2345, 2346, 2347, 2348, 2349, 2350, 2351, 2352, 2353, 2354, 2355, 2356,
  2357, 2358, 2359, 2360, 2361, 2362, 2363, 2364, 2365, 2366, 2367, 2368,
  2369, 2370, 2371, 2372, 2373, 2374, 2375, 2376, 2377, 2378, 2379, 2380,
  2381, 2382,
  // Environment (topic 28): every word but land and climate change. Nature and weather words reuse Weather & Nature; cold is the weather cold.
  1829, 1831, 1832, 1833, 1834, 1835, 1836, 1837, 1838, 1839, 1840, 1841,
  1842, 1843, 1844, 1845, 1846, 1847, 1848, 1849, 1850, 1851, 1852, 1853,
  1854, 1855, 1856, 1857, 1858, 1859, 1860, 1861, 1862, 1863, 1864, 1865,
  1866, 1867, 1868, 1869, 1870, 1871, 1872, 1873, 1874, 1875, 1876, 1877,
  1878, 1879, 1880, 1881, 1882, 1883, 1884, 1886, 1887, 1888, 1889, 1890,
  1891, 1892, 1893, 1894, 1895, 1896, 1897, 1898, 1899, 1900, 1901, 1902,
  1903, 1904, 1905, 1906, 1907,
  // Media (topic 27): every word. message, chat, broadcast, publisher and the phrases share pictures as ChatGPT mapped them; devices and verbs reuse Technology, Actions and Work art.
  1757, 1758, 1759, 1760, 1761, 1762, 1763, 1764, 1765, 1766, 1767, 1768,
  1769, 1770, 1771, 1772, 1773, 1774, 1775, 1776, 1777, 1778, 1779, 1780,
  1781, 1782, 1783, 1784, 1785, 1786, 1787, 1788, 1789, 1790, 1791, 1792,
  1793, 1794, 1795, 1796, 1797, 1798, 1799, 1800, 1801, 1802, 1803, 1804,
  1805, 1806, 1807, 1808, 1809, 1810, 1811, 1812, 1813, 1814, 1815, 1816,
  1817, 1818, 1819, 1820, 1821, 1822, 1823, 1824, 1825, 1826, 1827, 1828,
  // Celebrations & Holidays (topic 38): every word. present is the gift picture, speaker the speech one.
  2477, 2478, 2479, 2480, 2481, 2482, 2483, 2484, 2485, 2486, 2487, 2488,
  2489, 2490, 2491, 2492, 2493, 2494, 2495, 2496, 2497, 2498, 2499, 2500,
  2501, 2502, 2503, 2504, 2505, 2506, 2507, 2508, 2509, 2510, 2511, 2512,
  2513, 2514, 2515, 2516, 2517, 2518, 2519, 2520, 2521, 2522, 2523, 2524,
  2525, 2526, 2527, 2528, 2529, 2530, 2531, 2532, 2533, 2534, 2535, 2536,
  2537, 2538, 2539, 2540, 2541, 2542, 2543, 2544, 2545, 2546, 2547, 2548,
  2549, 2550, 2551,
  // Mythology & Fantasy (topic 37): forest and cave, from the Environment art.
  2447, 2449,
  // Business & Economics (topic 29): first the words already drawn elsewhere (jobs from Professions and Family, money from Shopping, office tools from Technology); the business concepts are further down.
  1916, 1924, 1925, 1926, 1927, 1930, 1931, 1936, 1937, 1938, 1942, 1945,
  1952, 1953, 1960, 1964, 1965, 1967, 1968, 1972, 1973, 1974,
  // Cultural Integration (topic 40): heritage, equality, justice, human rights and responsibility, from History and Politics.
  2625, 2633, 2634, 2635, 2665,
  // Verbs (topic 41): respect, chat, debate, inform, share, edit and record, from Cultural Integration and Media.
  3085, 3106, 3119, 3132, 3147, 3166, 3193, 3374,
  // Daily Language (topic 42): get up, the Verbs art.
  4172,
  // Business & Economics (topic 29): the rest of the business words, drawn for this topic (staff here is the employees, not the wizard's staff).
  1908, 1913, 1914, 1915, 1917, 1921, 1922, 1923, 1928, 1929, 1934, 1935,
  1939, 1943, 1944, 1946, 1948, 1955, 1956, 1958, 1959, 1961, 1962, 1963,
  1966, 1969, 1970, 1971, 1975, 1976, 1977, 1978, 1979, 1980, 1981, 1982,
  // Cultural Integration (topic 40): the rest of the topic, drawn for it.
  2613, 2614, 2615, 2618, 2619, 2620, 2622, 2623, 2624, 2628, 2632, 2637,
  2640, 2641, 2643, 2644, 2645, 2649, 2651, 2652, 2655, 2657, 2658, 2663,
  2664, 2668, 2670, 2671,
  // Verbs (topic 41): the remaining verbs, each drawn for its verb meaning (rain, iron, report, scroll…); budget and trust use the Business and Cultural Integration art.
  3006, 3008, 3011, 3014, 3015, 3016, 3017, 3018, 3021, 3023, 3025, 3046,
  3054, 3055, 3065, 3070, 3073, 3075, 3089, 3110, 3114, 3116, 3138, 3140,
  3142, 3143, 3144, 3145, 3148, 3150, 3151, 3152, 3155, 3156, 3157, 3158,
  3176, 3180, 3187, 3191, 3192, 3194, 3198, 3203, 3204, 3207, 3208, 3210,
  3213, 3217, 3218, 3220, 3221, 3223, 3226, 3227, 3228, 3229, 3232, 3234,
  3235, 3236, 3238, 3244, 3249, 3252, 3255, 3256, 3257, 3258, 3259, 3264,
  3265, 3266, 3267, 3268, 3271, 3272, 3273, 3275, 3278, 3279, 3280, 3281,
  3286, 3287, 3288, 3289, 3290, 3291, 3292, 3293, 3301, 3302, 3303, 3306,
  3307, 3308, 3310, 3311, 3312, 3313, 3314, 3315, 3316, 3317, 3319, 3321,
  3322, 3323, 3324, 3325, 3326, 3328, 3329, 3332, 3346, 3349, 3350, 3351,
  3352, 3358, 3361, 3362, 3364, 3365, 3368, 3369, 3371, 3372, 3375,
  // Daily Language (topic 42): the everyday phrases worth a picture; I agree., I think so., Take care., log in and log out share their art with Example Sentences and Verbs.
  4175, 4176, 4177, 4179, 4180, 4182, 4183, 4186, 4187, 4188, 4189, 4190,
  4191, 4192, 4193, 4194, 4195, 4196, 4197, 4198, 4199, 4200, 4201, 4202,
  4203, 4204, 4208, 4209, 4210, 4212, 4215, 4216, 4217, 4218, 4221, 4222,
  4224, 4226, 4232, 4233, 4234, 4235, 4236, 4238, 4239, 4240, 4241, 4243,
  4250, 4251, 4252, 4253, 4254, 4260, 4261, 4264, 4266, 4270, 4286, 4288,
  4289, 4300, 4301, 4304, 4346, 4349, 4459, 4469, 4494, 4517, 4519, 4520,
  4524, 4526, 4527, 4528, 4541, 4550, 4552, 4553, 4564, 4569, 4578, 4582,
  4583, 4593, 4620, 4622, 4624, 4625, 4626, 4627, 4628, 4629, 4631, 4635,
  4639, 4644, 4656, 4657, 4660, 4669, 4698, 4707, 4709, 4719, 4720, 4724,
  4725, 4727, 4732, 4740, 4744, 4754, 4766, 4768, 4775, 4793, 4795, 4796,
  4797, 4800, 4802, 4805, 4811, 4812, 4815, 4816, 4824, 4826, 4832, 4833,
  4834, 4835, 4837, 4841, 4842, 4843, 4844, 4845, 4846, 4850, 4852, 4855,
  4856, 4858, 4864, 4865, 4866, 4867, 4868, 4872, 4873, 4874, 4876, 4877,
  4878, 4879, 4880, 4886, 4887, 4888, 4891, 4892, 4893, 4895, 4897, 4901,
  4902, 4903, 4904, 4907, 4910, 4911, 4913, 4916, 4917, 4919, 4920, 4921,
  4923, 4925, 4927, 4932, 4934, 4935, 4936, 4937, 4938, 4940, 4943, 4944,
  4945, 4948, 4959, 4963, 4964,
  // Example Sentences (topic 45): I agree., I don't agree., I think so., I don't think so. and Take care.
  6144, 6164, 6226, 6314, 6317,
  // Environment (topic 28): land, drawn as a plot of land (not a plane landing).
  1830,
  // Mythology & Fantasy (topic 37): staff, a wizard's staff.
  2439,
  // Formal Language (topic 39): globalization, the Cultural Integration art.
  2602,
  // Business & Economics (topic 29): the business concepts (enterprise, economy, revenue, liability…), drawn for this topic; business is the Common Collocations art.
  1909, 1910, 1911, 1912, 1918, 1919, 1920, 1932, 1933, 1940, 1941, 1947,
  1949, 1950, 1951, 1954, 1957,
  // Cultural Integration (topic 40): the ideas (identity, diversity, integrity, transparency…), drawn for this topic; honesty and loyalty use the Personality art, renewable energy the Environment art.
  2616, 2617, 2626, 2627, 2629, 2630, 2631, 2636, 2638, 2639, 2642, 2646,
  2647, 2648, 2650, 2653, 2654, 2659, 2661, 2662, 2666, 2667, 2669, 2672,
  2673,
  // Environment (topic 28): climate change, the Cultural Integration art.
  1885,
  // Verbs (topic 41): the feeling and thinking verbs (expect, prefer, regret, suspect…), drawn for this topic; love, hope, confuse and the other feelings use the Emotions art, invest the Business art.
  2981, 3027, 3047, 3056, 3059, 3060, 3068, 3069, 3072, 3074, 3076, 3079,
  3083, 3087, 3088, 3093, 3094, 3095, 3096, 3097, 3098, 3102, 3134, 3136,
  3153, 3154, 3159, 3161, 3175, 3197, 3200, 3222, 3225, 3242, 3263, 3269,
  3276, 3305, 3309, 3320, 3338, 3345, 3354, 3366, 3367, 3376, 3377,
  // Formal Language (topic 39): the formal adjectives, the -ization nouns and the speech openers ("I would like to clarify"…), each drawn for its meaning. Linking words such as furthermore and whereby stay text-only.
  2553, 2557, 2563, 2564, 2565, 2579, 2580, 2581, 2582, 2583, 2584, 2585,
  2586, 2587, 2588, 2589, 2590, 2591, 2592, 2593, 2594, 2595, 2596, 2597,
  2598, 2600, 2601, 2603, 2605, 2606, 2607, 2608, 2609, 2611, 2612,
  // Essential Words (topic 43): the small grammar words, each family drawn one fixed way: the cast with one person in colour for I/you/he/she, a pointing hand and apples for this/that/these/those, the orange ball and green box for in/on/by. The be forms (is, was, been…) and "her" as a possessive (5706) stay text-only.
  5689, 5690, 5691, 5692, 5693, 5694, 5695, 5696, 5697, 5698, 5699, 5700,
  5701, 5702, 5703, 5704, 5705, 5707, 5708, 5709, 5712, 5716, 5719, 5721,
  5722, 5724, 5725, 5726, 5727, 5728, 5730, 5731, 5732, 5733, 5737, 5739,
  5740, 5745, 5747, 5748, 5750, 5753, 5754, 5755, 5756, 5757, 5759, 5761,
  5763, 5765, 5767, 5768, 5772, 5773, 5774, 5775, 5776, 5785, 5788, 5791,
  5793, 5794, 5796, 5797, 5798, 5799, 6062, 6063, 6064, 6065, 6066, 6067,
  6069, 6070, 6071, 6072, 6073, 6074, 6075, 6076,
  // Daily Language (topic 42): the rest of the phrases worth a picture; "feel …" uses the Emotions art, and phrases that mean an earlier word (hungry, hotel room, take a bus…) use that word's art. Fillers and phrases that repeat one already drawn stay text-only.
  4181, 4184, 4185, 4205, 4206, 4207, 4211, 4213, 4214, 4219, 4225, 4227,
  4228, 4229, 4230, 4244, 4245, 4246, 4248, 4255, 4257, 4258, 4262, 4265,
  4273, 4274, 4277, 4282, 4285, 4292, 4294, 4296, 4299, 4305, 4306, 4307,
  4318, 4319, 4321, 4324, 4325, 4328, 4336, 4338, 4340, 4353, 4362, 4373,
  4379, 4384, 4401, 4402, 4407, 4408, 4409, 4410, 4412, 4413, 4422, 4423,
  4439, 4440, 4443, 4471, 4472, 4474, 4484, 4489, 4497, 4502, 4505, 4512,
  4513, 4522, 4523, 4529, 4534, 4535, 4538, 4539, 4540, 4542, 4543, 4548,
  4549, 4551, 4568, 4571, 4579, 4581, 4586, 4595, 4598, 4602, 4604, 4605,
  4606, 4608, 4617, 4618, 4621, 4630, 4632, 4633, 4636, 4643, 4652, 4653,
  4655, 4663, 4664, 4673, 4674, 4679, 4681, 4685, 4689, 4690, 4691, 4692,
  4693, 4695, 4696, 4697, 4699, 4701, 4702, 4703, 4704, 4705, 4706, 4708,
  4710, 4711, 4712, 4713, 4714, 4715, 4716, 4717, 4718, 4721, 4722, 4723,
  4726, 4734, 4742, 4749, 4755, 4759, 4760, 4767, 4778, 4779, 4792, 4794,
  4799, 4807, 4808, 4809, 4810, 4817, 4822, 4823, 4825, 4828, 4831, 4840,
  4847, 4848, 4851, 4859, 4860, 4861, 4870, 4871, 4875, 4881, 4883, 4885,
  4889, 4890, 4898, 4899, 4900, 4906, 4908, 4912, 4914, 4915, 4918, 4922,
  4924, 4928, 4929, 4931, 4933, 4941, 4946, 4947, 4951, 4955, 4960, 4965,
])

// The art is not bundled into the native apps (it would grow the install with
// every topic), so the bundled app loads it from the live site, the same way
// its /api/ calls are rerouted in app/layout.tsx. lib/offline/word-image-cache.ts
// keeps a copy of each image so it shows offline too.
function imageOrigin(): string {
  if (typeof window === 'undefined') return ''
  const cap = (window as any).Capacitor
  const bundled = cap?.isNativePlatform?.() && window.location.hostname === 'localhost' && !window.location.port
  return bundled ? 'https://www.sprind.uk' : ''
}

export function hasWordImage(vocabularyId: unknown): boolean {
  return WORD_IMAGE_IDS.has(Number(vocabularyId))
}

export function getWordImageUrl(vocabularyId: unknown): string | null {
  const id = Number(vocabularyId)
  return WORD_IMAGE_IDS.has(id) ? `${imageOrigin()}/word-images/${id}.webp` : null
}
